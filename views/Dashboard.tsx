import React from 'react';
import { ViewState } from '../types';
import { Play, TrendingUp, Wind, HeartPulse } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis } from 'recharts';
import { useLanguage } from '../LanguageContext';

interface DashboardProps {
  onChangeView: (view: ViewState) => void;
}

const data = [
  { name: 'Mon', hrv: 65 },
  { name: 'Tue', hrv: 68 },
  { name: 'Wed', hrv: 72 },
  { name: 'Thu', hrv: 70 },
  { name: 'Fri', hrv: 75 },
  { name: 'Sat', hrv: 82 },
  { name: 'Sun', hrv: 85 },
];

export const Dashboard: React.FC<DashboardProps> = ({ onChangeView }) => {
  const { t } = useLanguage();

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">{t('welcome')}</h1>
          <p className="text-slate-400">{t('vagalTrend')}</p>
        </div>
        <button 
          onClick={() => onChangeView(ViewState.TRAINING_HUB)}
          className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-6 py-2.5 rounded-lg flex items-center gap-2 transition-colors shadow-lg shadow-cyan-500/20"
        >
          <Play size={18} fill="currentColor" />
          {t('resumeTraining')}
        </button>
      </header>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#0f172a] border border-slate-800 p-6 rounded-2xl">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400">
              <HeartPulse size={24} />
            </div>
            <div>
              <p className="text-slate-400 text-sm font-medium">{t('hrvBaseline')}</p>
              <h3 className="text-2xl font-bold text-white">85 ms</h3>
            </div>
          </div>
          <div className="h-24 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorHrv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="hrv" stroke="#22d3ee" strokeWidth={2} fillOpacity={1} fill="url(#colorHrv)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#0f172a] border border-slate-800 p-6 rounded-2xl">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400">
              <Wind size={24} />
            </div>
            <div>
              <p className="text-slate-400 text-sm font-medium">{t('sessionMinutes')}</p>
              <h3 className="text-2xl font-bold text-white">124 {t('min')}</h3>
            </div>
          </div>
          <p className="text-sm text-slate-500 mt-2">{t('topExercise')} <span className="text-slate-300">Box Breathing</span></p>
          <div className="mt-6 w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div className="h-full bg-purple-500 w-[70%]" />
          </div>
          <p className="text-xs text-right text-slate-500 mt-1">{t('weeklyGoal')}: 70%</p>
        </div>

        <div className="bg-[#0f172a] border border-slate-800 p-6 rounded-2xl">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-slate-400 text-sm font-medium">{t('breathEfficiency')}</p>
              <h3 className="text-2xl font-bold text-white">{t('high')}</h3>
            </div>
          </div>
          <p className="text-sm text-slate-400 mt-4 leading-relaxed">
            {t('efficiencyText')}
          </p>
        </div>
      </div>

      {/* Recent Modules */}
      <div>
        <h2 className="text-xl font-bold text-white mb-4">{t('recommended')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           <div 
             onClick={() => onChangeView(ViewState.TRAINING_HUB)}
             className="group cursor-pointer bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-cyan-500/50 transition-all"
            >
              <div className="h-32 rounded-lg bg-slate-800 mb-4 overflow-hidden relative">
                 <img src="https://picsum.photos/400/200?grayscale" alt="Relaxation" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500" />
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                 <span className="absolute bottom-2 left-2 bg-cyan-900/80 text-cyan-200 text-xs px-2 py-1 rounded">{t('stage')} 3</span>
              </div>
              <h3 className="font-semibold text-white group-hover:text-cyan-400 transition-colors">4-7-8 Deep Calm</h3>
              <p className="text-sm text-slate-400 mt-1">Restore parasympathetic balance.</p>
           </div>
           
           <div 
             onClick={() => onChangeView(ViewState.TRAINING_HUB)}
             className="group cursor-pointer bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-cyan-500/50 transition-all"
            >
              <div className="h-32 rounded-lg bg-slate-800 mb-4 overflow-hidden relative">
                 <img src="https://picsum.photos/400/201?grayscale" alt="Athletic" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500" />
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                 <span className="absolute bottom-2 left-2 bg-emerald-900/80 text-emerald-200 text-xs px-2 py-1 rounded">{t('stage')} 4</span>
              </div>
              <h3 className="font-semibold text-white group-hover:text-emerald-400 transition-colors">Athletic Integration</h3>
              <p className="text-sm text-slate-400 mt-1">Core bracing and power breathing.</p>
           </div>

           <div 
             onClick={() => onChangeView(ViewState.PHYSIOLOGY)}
             className="group cursor-pointer bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-purple-500/50 transition-all"
            >
              <div className="h-32 rounded-lg bg-slate-800 mb-4 overflow-hidden relative">
                 <img src="https://picsum.photos/400/202?grayscale" alt="Anatomy" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500" />
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                 <span className="absolute bottom-2 left-2 bg-purple-900/80 text-purple-200 text-xs px-2 py-1 rounded">Education</span>
              </div>
              <h3 className="font-semibold text-white group-hover:text-purple-400 transition-colors">Vagus Nerve Mastery</h3>
              <p className="text-sm text-slate-400 mt-1">Understand the mechanics of calm.</p>
           </div>
        </div>
      </div>
    </div>
  );
};