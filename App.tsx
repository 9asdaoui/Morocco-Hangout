import React, { useState } from 'react';
import { useAuth } from './contexts/AuthContext';
import { AppView } from './types';
import { Login } from './components/Login';
import { Layout } from './components/Layout';
import { Chat } from './components/Chat';
import { Profile } from './components/Profile';
import { Home } from './components/Home';
import { Notifications } from './components/Notifications';

const App: React.FC = () => {
  const { user, isLoading } = useAuth();
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-500 border-t-transparent"></div>
      </div>
    );
  }

  // Auth Routing
  if (!user) {
    return <Login onNavigate={(view) => setCurrentView(view)} />;
  }

  // Main Router
  const renderContent = () => {
    switch (currentView) {
      case AppView.HOME:
        return <Home />;
      case AppView.NOTIFICATIONS:
        return <Notifications />;
      case AppView.CHAT:
        return <Chat />;
      case AppView.PROFILE:
        return <Profile />;
      case AppView.MATCHING:
        return (
          <div className="text-center py-20 animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Matching Coming Soon!</h2>
            <p className="text-gray-500 mt-2">Find your next hangout buddy.</p>
          </div>
        );
      default:
        return <Home />;
    }
  };

  return (
    <Layout currentView={currentView} onNavigate={setCurrentView}>
      {renderContent()}
    </Layout>
  );
};

export default App;