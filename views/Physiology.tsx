import React, { useState } from 'react';
import { Activity, Zap, Heart, RefreshCw } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis } from 'recharts';
import clsx from 'clsx';
import { useLanguage } from '../LanguageContext';

const mockResonanceData = Array.from({ length: 60 }, (_, i) => ({
    time: i,
    val: Math.sin(i / 5) * 30 + 70 + (Math.random() * 5)
}));

export const Physiology: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'vagus' | 'mechanics'>('vagus');
  const { t } = useLanguage();

  return (
    <div className="h-full flex flex-col gap-6 animate-fade-in">
        <header className="flex justify-between items-center">
            <div>
                <h1 className="text-3xl font-bold text-white">{t('mechanismTitle')}</h1>
                <p className="text-slate-400">{t('mechanismSubtitle')}</p>
            </div>
            <div className="flex bg-slate-800 rounded-lg p-1">
                <button 
                    onClick={() => setActiveTab('vagus')}
                    className={clsx("px-4 py-2 rounded-md text-sm font-medium transition-all", activeTab === 'vagus' ? "bg-cyan-500 text-slate-900" : "text-slate-400 hover:text-white")}
                >
                    {t('vagusNerve')}
                </button>
                <button 
                     onClick={() => setActiveTab('mechanics')}
                     className={clsx("px-4 py-2 rounded-md text-sm font-medium transition-all", activeTab === 'mechanics' ? "bg-cyan-500 text-slate-900" : "text-slate-400 hover:text-white")}
                >
                    {t('diaphragmMechanics')}
                </button>
            </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
            {/* Visual Panel */}
            <div className="lg:col-span-2 bg-[#0f172a] rounded-2xl border border-slate-800 relative overflow-hidden flex items-center justify-center group">
                 {/* This would be a 3D model in a real app, using an image as placeholder per prompt instruction */}
                 <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-900/20" />
                 
                 {activeTab === 'vagus' ? (
                     <div className="relative z-10 w-full h-full flex items-center justify-center p-8">
                        <img 
                            src="https://picsum.photos/800/600?grayscale&blur=2" 
                            alt="Nervous System" 
                            className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay" 
                        />
                        {/* Interactive Points Overlay */}
                        <div className="relative w-64 h-[400px] border border-cyan-500/30 rounded-full bg-slate-900/50 backdrop-blur-sm animate-pulse">
                             <div className="absolute top-10 left-1/2 -translate-x-1/2 w-4 h-4 bg-cyan-400 rounded-full shadow-[0_0_15px_#22d3ee]">
                                <span className="absolute left-6 top-0 w-32 text-xs text-cyan-200">{t('brainStem')}</span>
                             </div>
                             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-4 h-4 bg-purple-400 rounded-full shadow-[0_0_15px_#c084fc]">
                                <span className="absolute left-6 top-0 w-32 text-xs text-purple-200">{t('heartNode')}</span>
                             </div>
                             <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 w-4 h-4 bg-emerald-400 rounded-full shadow-[0_0_15px_#34d399]">
                                <span className="absolute left-6 top-0 w-32 text-xs text-emerald-200">{t('diaphragm')}</span>
                             </div>
                             
                             {/* Connecting Lines SVG */}
                             <svg className="absolute inset-0 w-full h-full pointer-events-none">
                                <path d="M128 50 L128 200 L128 280" stroke="#22d3ee" strokeWidth="2" strokeDasharray="4 4" className="opacity-50" />
                             </svg>
                        </div>
                     </div>
                 ) : (
                    <div className="relative z-10 p-8 text-center">
                        <h2 className="text-2xl font-bold text-white mb-4">{t('diaphragmMechanics')}</h2>
                        <div className="grid grid-cols-2 gap-8 text-left">
                            <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                                <h3 className="text-cyan-400 font-semibold mb-2">{t('mechInhaleTitle')}</h3>
                                <p className="text-sm text-slate-300">{t('mechInhaleText')}</p>
                            </div>
                            <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                                <h3 className="text-blue-400 font-semibold mb-2">{t('mechExhaleTitle')}</h3>
                                <p className="text-sm text-slate-300">{t('mechExhaleText')}</p>
                            </div>
                        </div>
                    </div>
                 )}

                 <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center pointer-events-none">
                    <div className="bg-slate-900/80 backdrop-blur px-3 py-1 rounded text-xs text-slate-400 border border-slate-700">
                        {t('anatomyView')}
                    </div>
                    <button className="bg-slate-800/80 p-2 rounded-full hover:bg-cyan-500/20 text-cyan-400 pointer-events-auto transition-colors">
                        <RefreshCw size={16} />
                    </button>
                 </div>
            </div>

            {/* Metrics & Info */}
            <div className="flex flex-col gap-6">
                <div className="bg-[#0f172a] rounded-2xl border border-slate-800 p-6 flex-1 flex flex-col">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-semibold text-white">{t('liveSimulation')}</h3>
                        <span className="text-emerald-400 text-xs font-mono bg-emerald-900/30 px-2 py-1 rounded">{t('highCoherence')}</span>
                    </div>
                    
                    <div className="text-right mb-2">
                        <span className="text-4xl font-bold text-white">94</span>
                        <span className="text-slate-500 text-sm ml-1">ms HRV</span>
                    </div>

                    <div className="flex-1 w-full min-h-[150px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={mockResonanceData}>
                                <Line 
                                    type="monotone" 
                                    dataKey="val" 
                                    stroke="#22d3ee" 
                                    strokeWidth={3} 
                                    dot={false}
                                    isAnimationActive={true}
                                />
                                <XAxis hide />
                                <YAxis hide domain={['dataMin - 10', 'dataMax + 10']} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex justify-between text-xs text-slate-500 mt-2 font-mono">
                        <span>0s</span>
                        <span>30s</span>
                        <span>60s</span>
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center gap-4">
                        <div className="bg-blue-500/10 p-2 rounded-lg text-blue-400">
                            <Heart size={20} />
                        </div>
                        <div className="flex-1">
                            <p className="text-xs text-slate-400 uppercase font-bold">{t('vagalTone')}</p>
                            <p className="text-white font-medium">{t('parasymDom')}</p>
                        </div>
                        <span className="text-white font-bold">{t('high')}</span>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center gap-4">
                        <div className="bg-purple-500/10 p-2 rounded-lg text-purple-400">
                            <Zap size={20} />
                        </div>
                        <div className="flex-1">
                            <p className="text-xs text-slate-400 uppercase font-bold">{t('resFreq')}</p>
                            <p className="text-white font-medium">{t('heartBreathSync')}</p>
                        </div>
                        <span className="text-white font-bold">0.1 Hz</span>
                    </div>
                </div>
                
                <div className="bg-cyan-900/20 border border-cyan-500/20 p-5 rounded-xl">
                    <h4 className="text-cyan-400 font-bold mb-2 text-sm flex items-center gap-2">
                        <Activity size={16} /> {t('expertRec')}
                    </h4>
                    <div className="text-slate-300 text-sm mb-4">
                        <div dangerouslySetInnerHTML={{ __html: t('recText').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                    </div>
                    <button className="w-full bg-white text-slate-900 font-semibold py-2 rounded-lg hover:bg-slate-200 transition-colors">
                        {t('goToTraining')}
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
};