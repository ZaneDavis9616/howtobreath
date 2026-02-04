import React from 'react';
import { ViewState, Language } from '../types';
import { useLanguage } from '../LanguageContext';
import { BookOpen, Activity, LayoutDashboard, BrainCircuit, UserCircle, Menu, X, Globe } from 'lucide-react';
import clsx from 'clsx';

interface LayoutProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  children: React.ReactNode;
}

const NavItem = ({ 
  view, 
  current, 
  label, 
  icon: Icon, 
  onClick 
}: { 
  view: ViewState; 
  current: ViewState; 
  label: string; 
  icon: any; 
  onClick: (v: ViewState) => void 
}) => {
  const isActive = current === view;
  return (
    <button
      onClick={() => onClick(view)}
      className={clsx(
        "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 w-full text-left mb-1",
        isActive 
          ? "bg-cyan-900/30 text-cyan-400 border-r-2 border-cyan-400 font-medium" 
          : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
      )}
    >
      <Icon size={20} className={isActive ? "text-cyan-400" : "text-slate-500"} />
      <span>{label}</span>
    </button>
  );
};

export const Layout: React.FC<LayoutProps> = ({ currentView, onChangeView, children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 flex flex-col md:flex-row font-sans overflow-hidden">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-slate-800 bg-[#0f172a]">
        <div className="flex items-center gap-2">
          <Activity className="text-cyan-400" />
          <span className="font-bold text-lg tracking-tight">Diaphragm Power</span>
        </div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-300">
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={clsx(
        "fixed md:relative z-20 w-64 h-screen bg-[#0f172a] border-r border-slate-800 flex flex-col transition-transform duration-300",
        mobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}>
        <div className="p-6 flex items-center gap-3 border-b border-slate-800/50">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-900/20">
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" stroke="currentColor" strokeWidth="2">
              <path d="M9.5 13a3.5 3.5 0 0 1-3.5 3.5A3.5 3.5 0 0 1 2.5 13a3.5 3.5 0 0 1 3.5-3.5c1.24 0 2.32.65 2.95 1.63L12 15l2.05-3.87C14.68 10.15 15.76 9.5 17 9.5A3.5 3.5 0 0 1 20.5 13a3.5 3.5 0 0 1-3.5 3.5 3.5 3.5 0 0 1-3.5-3.5" />
            </svg>
          </div>
          <span className="font-bold text-lg tracking-tight text-white">Diaphragm Power</span>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">
          <div className="mb-6">
            <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">{t('platform')}</p>
            <NavItem view={ViewState.DASHBOARD} current={currentView} label={t('dashboard')} icon={LayoutDashboard} onClick={onChangeView} />
            <NavItem view={ViewState.PHYSIOLOGY} current={currentView} label={t('physiology')} icon={Activity} onClick={onChangeView} />
            <NavItem view={ViewState.ENCYCLOPEDIA} current={currentView} label={t('encyclopedia')} icon={BookOpen} onClick={onChangeView} />
            <NavItem view={ViewState.TRAINING_HUB} current={currentView} label={t('training')} icon={BrainCircuit} onClick={onChangeView} />
          </div>
          
          <div>
            <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">{t('user')}</p>
            <NavItem view={ViewState.PROFILE} current={currentView} label={t('profile')} icon={UserCircle} onClick={onChangeView} />
          </div>

          <div className="mt-6 px-4">
             <div className="flex bg-slate-800 rounded-lg p-1">
                {(['en', 'ja', 'zh'] as Language[]).map((lang) => (
                    <button
                        key={lang}
                        onClick={() => setLanguage(lang)}
                        className={clsx(
                            "flex-1 py-1 text-xs font-bold rounded uppercase transition-colors",
                            language === lang ? "bg-cyan-600 text-white" : "text-slate-400 hover:text-white"
                        )}
                    >
                        {lang}
                    </button>
                ))}
             </div>
          </div>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-800/50 rounded-xl p-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-cyan-900 text-cyan-200 flex items-center justify-center text-xs font-bold">
              JD
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium text-slate-200 truncate">John Doe</p>
              <p className="text-xs text-slate-400 truncate">{t('proMember')}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 h-screen overflow-y-auto bg-[#020617] relative">
        {/* Background gradient effects */}
        <div className="absolute top-0 left-0 w-full h-96 bg-cyan-900/5 blur-[120px] pointer-events-none" />
        
        <div className="relative z-10 max-w-7xl mx-auto p-4 md:p-8">
            {children}
        </div>
      </main>
    </div>
  );
};