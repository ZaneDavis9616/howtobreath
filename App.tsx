import React, { useState } from 'react';
import { ViewState } from './types';
import { Layout } from './components/Layout';
import { Dashboard } from './views/Dashboard';
import { Encyclopedia } from './views/Encyclopedia';
import { TrainingHub } from './views/Training';
import { Physiology } from './views/Physiology';
import { LanguageProvider } from './LanguageContext';

const AppContent: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);

  const renderView = () => {
    switch (currentView) {
      case ViewState.DASHBOARD:
        return <Dashboard onChangeView={setCurrentView} />;
      case ViewState.ENCYCLOPEDIA:
        return <Encyclopedia />;
      case ViewState.TRAINING_HUB:
        return <TrainingHub />;
      case ViewState.PHYSIOLOGY:
        return <Physiology />;
      case ViewState.PROFILE:
        return (
          <div className="flex items-center justify-center h-full text-slate-500">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-slate-300 mb-2">User Profile</h2>
              <p>Coming in Pro Version</p>
            </div>
          </div>
        );
      default:
        return <Dashboard onChangeView={setCurrentView} />;
    }
  };

  return (
    <Layout currentView={currentView} onChangeView={setCurrentView}>
      {renderView()}
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;