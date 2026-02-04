import { BreathingPhase } from '../types';

class AudioService {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private noiseNode: AudioBufferSourceNode | null = null;
  private noiseFilter: BiquadFilterNode | null = null;
  private noiseGain: GainNode | null = null;
  private isRunning: boolean = false;

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0; // Start silent
      this.masterGain.connect(this.ctx.destination);
    }
  }

  start() {
    this.init();
    if (!this.ctx || !this.masterGain || this.isRunning) return;
    
    this.ctx.resume();
    this.isRunning = true;
    this.masterGain.gain.setTargetAtTime(0.4, this.ctx.currentTime, 1);

    // Create a chord drone (C Major 7ish ambient pad)
    // Frequencies: C3 (130.81), G3 (196.00), B3 (246.94), E4 (329.63)
    const freqs = [130.81, 196.00, 246.94, 329.63]; 
    
    freqs.forEach(f => {
      const osc = this.ctx!.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = f;
      
      const oscGain = this.ctx!.createGain();
      oscGain.gain.value = 0.15; // Low mix per oscillator
      
      const panner = this.ctx!.createStereoPanner();
      panner.pan.value = (Math.random() * 2) - 1; // Random spread

      osc.connect(oscGain);
      oscGain.connect(panner);
      panner.connect(this.masterGain!);
      
      osc.start();
      this.oscillators.push(osc);
    });

    // Pink Noise Generator for "Breath" texture
    const bufferSize = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = data[i];
        data[i] *= 3.5; 
    }

    this.noiseNode = this.ctx.createBufferSource();
    this.noiseNode.buffer = buffer;
    this.noiseNode.loop = true;

    this.noiseFilter = this.ctx.createBiquadFilter();
    this.noiseFilter.type = 'lowpass';
    this.noiseFilter.Q.value = 1;
    this.noiseFilter.frequency.value = 200; 

    this.noiseGain = this.ctx.createGain();
    this.noiseGain.gain.value = 0.05;

    this.noiseNode.connect(this.noiseFilter);
    this.noiseFilter.connect(this.noiseGain);
    this.noiseGain.connect(this.masterGain);
    this.noiseNode.start();
  }

  stop() {
    if (!this.ctx || !this.masterGain) return;
    
    // Fade out
    this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.5);
    
    setTimeout(() => {
        this.oscillators.forEach(o => o.stop());
        this.oscillators = [];
        if (this.noiseNode) {
            this.noiseNode.stop();
            this.noiseNode = null;
        }
        this.isRunning = false;
        if (this.ctx && this.ctx.state !== 'closed') {
           this.ctx.suspend();
        }
    }, 600);
  }

  modulate(phase: BreathingPhase, duration: number) {
    if (!this.ctx || !this.isRunning || !this.noiseFilter || !this.masterGain) return;

    const now = this.ctx.currentTime;
    // Ensure duration is positive to avoid audio glitches
    const rampTime = Math.max(duration, 0.1); 

    if (phase === BreathingPhase.INHALE) {
        // Swell up
        this.noiseFilter.frequency.linearRampToValueAtTime(800, now + rampTime);
        this.masterGain.gain.setTargetAtTime(0.6, now, rampTime / 3); 
    } else if (phase === BreathingPhase.EXHALE) {
        // Calm down
        this.noiseFilter.frequency.linearRampToValueAtTime(200, now + rampTime);
        this.masterGain.gain.setTargetAtTime(0.4, now, rampTime / 3);
    } else {
        // Hold states - maintain current but stabilize
        // No drastic changes
    }
  }
}

export const audioService = new AudioService();
