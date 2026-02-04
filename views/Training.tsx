import React, { useState, useEffect, useRef } from 'react';
import { TRAINING_MODULES } from '../constants';
import { TrainingModule, BreathingPhase } from '../types';
import { Play, Pause, RotateCcw, ArrowLeft, CheckCircle, Volume2, VolumeX } from 'lucide-react';
import clsx from 'clsx';
import { useLanguage } from '../LanguageContext';
import { audioService } from '../services/audioService';

interface TrainingProps {
  onBack: () => void;
}

// Sub-component: The Active Session
const Session: React.FC<{ module: TrainingModule; onComplete: () => void; onBack: () => void }> = ({ module, onComplete, onBack }) => {
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(module.durationMin * 60);
  const [phase, setPhase] = useState<BreathingPhase>(BreathingPhase.IDLE);
  const [phaseTimeLeft, setPhaseTimeLeft] = useState(0);
  const [cycleCount, setCycleCount] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const { t } = useLanguage();
  
  const pattern = module.pattern || { inhale: 4, hold1: 4, exhale: 4, hold2: 4 };

  // Handle Audio Start/Stop based on Active State
  useEffect(() => {
    if (isActive && soundEnabled) {
      audioService.start();
    } else {
      audioService.stop();
    }
    return () => audioService.stop();
  }, [isActive, soundEnabled]);

  useEffect(() => {
    let interval: any;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
        setPhaseTimeLeft((prev) => {
             if (prev > 0) return prev - 0.1; 
             return 0;
        });
      }, 1000); 
    } else if (timeLeft === 0) {
      setIsActive(false);
      onComplete();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, onComplete]);

  // Phase Logic
  useEffect(() => {
      let phaseTimer: any;
      if (!isActive) {
          setPhase(BreathingPhase.IDLE);
          return;
      }

      // Trigger Audio Modulation
      const getDuration = (p: BreathingPhase) => {
        switch(p) {
            case BreathingPhase.INHALE: return pattern.inhale;
            case BreathingPhase.HOLD_FULL: return pattern.hold1;
            case BreathingPhase.EXHALE: return pattern.exhale;
            case BreathingPhase.HOLD_EMPTY: return pattern.hold2;
            default: return 0;
        }
      };
      
      const currentDuration = getDuration(phase);
      if (soundEnabled) {
         audioService.modulate(phase, currentDuration);
      }

      const runPhase = (duration: number, nextPhase: BreathingPhase) => {
          setPhaseTimeLeft(duration);
          phaseTimer = setTimeout(() => {
              setPhase(nextPhase);
          }, duration * 1000);
      };

      // Simple State Machine
      switch (phase) {
          case BreathingPhase.IDLE:
              setPhase(BreathingPhase.INHALE);
              break;
          case BreathingPhase.INHALE:
              runPhase(pattern.inhale, pattern.hold1 > 0 ? BreathingPhase.HOLD_FULL : BreathingPhase.EXHALE);
              break;
          case BreathingPhase.HOLD_FULL:
              runPhase(pattern.hold1, BreathingPhase.EXHALE);
              break;
          case BreathingPhase.EXHALE:
              runPhase(pattern.exhale, pattern.hold2 > 0 ? BreathingPhase.HOLD_EMPTY : BreathingPhase.INHALE);
              break;
          case BreathingPhase.HOLD_EMPTY:
              runPhase(pattern.hold2, BreathingPhase.INHALE);
              setCycleCount(c => c + 1);
              break;
      }
      
      // Special case for loop back to inhale if no hold2
      if (phase === BreathingPhase.EXHALE && pattern.hold2 === 0) {
          const timeout = setTimeout(() => {
             setCycleCount(c => c + 1);
          }, pattern.exhale * 1000);
          return () => clearTimeout(timeout);
      }

      return () => clearTimeout(phaseTimer);
  }, [isActive, phase, pattern, soundEnabled]);


  // Text & Scale
  let phaseText = t('ready');
  let scale = 1;
  let color = "bg-slate-500";
  
  if (phase === BreathingPhase.INHALE) {
      phaseText = t('inhale');
      scale = 1.5;
      color = "bg-cyan-500";
  } else if (phase === BreathingPhase.HOLD_FULL) {
      phaseText = t('hold');
      scale = 1.5;
      color = "bg-cyan-600";
  } else if (phase === BreathingPhase.EXHALE) {
      phaseText = t('exhale');
      scale = 1;
      color = "bg-blue-500";
  } else if (phase === BreathingPhase.HOLD_EMPTY) {
      phaseText = t('hold');
      scale = 1;
      color = "bg-slate-600";
  }

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec < 10 ? '0' : ''}${sec}`;
  };

  return (
    <div className="h-full flex flex-col items-center justify-center relative">
        <div className="absolute top-0 left-0 right-0 flex justify-between items-start">
            <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
                <ArrowLeft size={20}/> {t('exitSession')}
            </button>
            
            <button 
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={clsx(
                    "flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border",
                    soundEnabled ? "bg-cyan-900/40 text-cyan-300 border-cyan-700" : "bg-slate-800 text-slate-500 border-slate-700"
                )}
            >
                {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
                {soundEnabled ? t('soundOn') : t('soundOff')}
            </button>
        </div>

        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-2">{module.title}</h2>
            <p className="text-slate-400 text-lg">{module.technique}</p>
        </div>

        {/* Visualizer */}
        <div className="relative w-80 h-80 flex items-center justify-center mb-12">
            {/* Outer Ring */}
            <div className="absolute inset-0 border-2 border-slate-700 rounded-full opacity-30"></div>
            {/* Animate Circle */}
            <div 
                className={clsx("rounded-full blur-xl absolute transition-all duration-1000 ease-in-out opacity-40", color)}
                style={{ width: '100%', height: '100%', transform: `scale(${scale})` }}
            />
             <div 
                className={clsx("rounded-full transition-all duration-1000 ease-in-out shadow-2xl z-10 flex items-center justify-center border-4 border-white/10", color)}
                style={{ width: '200px', height: '200px', transform: `scale(${scale})` }}
            >
                <span className="text-2xl font-bold text-white drop-shadow-md">{isActive ? phaseText : t('start')}</span>
            </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col items-center gap-6">
            <div className="text-4xl font-mono text-slate-200 font-light">
                {formatTime(timeLeft)}
            </div>
            
            <div className="flex items-center gap-4">
                <button 
                    onClick={() => {
                        setIsActive(!isActive);
                        if (!isActive && phase === BreathingPhase.IDLE) setPhase(BreathingPhase.INHALE);
                    }}
                    className="w-16 h-16 rounded-full bg-cyan-500 hover:bg-cyan-400 flex items-center justify-center text-slate-900 transition-all shadow-[0_0_20px_rgba(34,211,238,0.3)]"
                >
                    {isActive ? <Pause fill="currentColor" /> : <Play fill="currentColor" className="ml-1"/>}
                </button>
                <button 
                    onClick={() => {
                        setIsActive(false);
                        setTimeLeft(module.durationMin * 60);
                        setPhase(BreathingPhase.IDLE);
                    }}
                    className="w-12 h-12 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-400"
                >
                    <RotateCcw size={20} />
                </button>
            </div>
            <p className="text-sm text-slate-500">{t('cycles')} {cycleCount}</p>
        </div>
    </div>
  );
};


// Main Training View
export const TrainingHub: React.FC = () => {
    const [selectedModule, setSelectedModule] = useState<TrainingModule | null>(null);
    const { t, language } = useLanguage();

    if (selectedModule) {
        return <Session module={selectedModule} onComplete={() => alert("Session Complete!")} onBack={() => setSelectedModule(null)} />;
    }

    const modules = TRAINING_MODULES[language];

    return (
        <div className="animate-fade-in">
             <header className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">{t('trainingTitle')}</h1>
                <p className="text-slate-400">{t('trainingSubtitle')}</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map(stage => (
                    <div key={stage} className="space-y-4">
                        <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider">{t('stage')} {stage}</h3>
                        {modules.filter(m => m.stage === stage).map(module => (
                            <div 
                                key={module.id} 
                                onClick={() => setSelectedModule(module)}
                                className="bg-[#0f172a] border border-slate-800 p-5 rounded-xl hover:border-cyan-500/30 hover:bg-[#131c33] cursor-pointer transition-all group"
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <h4 className="text-lg font-semibold text-slate-200 group-hover:text-cyan-300 transition-colors">{module.title}</h4>
                                    <span className="text-xs bg-slate-800 text-slate-400 px-2 py-1 rounded border border-slate-700">{module.durationMin} {t('min')}</span>
                                </div>
                                <p className="text-sm text-slate-400 mb-4">{module.description}</p>
                                <div className="flex items-center gap-2 text-xs text-slate-500">
                                    <span className="bg-slate-900 px-2 py-0.5 rounded text-cyan-500/80 font-mono">
                                        {module.pattern ? `${module.pattern.inhale}-${module.pattern.hold1}-${module.pattern.exhale}-${module.pattern.hold2}` : 'Flow'}
                                    </span>
                                    <span>•</span>
                                    <span>{module.benefit}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};