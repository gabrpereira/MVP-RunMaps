
import React, { useState, useEffect } from 'react';
import { User, AppScreen, RunningRoute } from './types';
import Auth from './components/Auth';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import RouteDetail from './components/RouteDetail';
import Profile from './components/Profile';
import Pricing from './components/Pricing';
import { getThemeByGender } from './constants';

const App: React.FC = () => {
  const [screen, setScreen] = useState<AppScreen>('login');
  const [authType, setAuthType] = useState<'login' | 'register'>('login');
  const [user, setUser] = useState<User | null>(null);
  const [selectedRoute, setSelectedRoute] = useState<RunningRoute | null>(null);

  // Persistence (mock)
  useEffect(() => {
    const savedUser = localStorage.getItem('runmaps_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setScreen('dashboard');
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('runmaps_user', JSON.stringify(userData));
    setScreen('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('runmaps_user');
    setScreen('login');
    setSelectedRoute(null);
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('runmaps_user', JSON.stringify(updatedUser));
  };

  const handleSubscribe = () => {
    if (user) {
      const updatedUser = { ...user, isPremium: true };
      handleUpdateUser(updatedUser);
      setScreen('dashboard');
    }
  };

  const handleSelectRoute = (route: RunningRoute) => {
    setSelectedRoute(route);
    setScreen('route-detail');
  };

  const theme = user ? getThemeByGender(user.gender) : getThemeByGender('feminino');

  if (!user) {
    return <Auth onLogin={handleLogin} type={authType} setType={setAuthType} />;
  }

  return (
    <>
      <Layout user={user} onLogout={handleLogout} setScreen={setScreen}>
        {screen === 'dashboard' && (
          <Dashboard 
            onSelectRoute={handleSelectRoute} 
            theme={theme} 
            gender={user.gender} 
          />
        )}
        {screen === 'route-detail' && selectedRoute && (
          <RouteDetail 
            route={selectedRoute} 
            onBack={() => setScreen('dashboard')} 
            theme={theme}
          />
        )}
        {screen === 'profile' && (
          <Profile 
            user={user} 
            onUpdate={handleUpdateUser} 
            onBack={() => setScreen('dashboard')}
            theme={theme}
          />
        )}
        {screen === 'pricing' && (
           <div className="flex items-center justify-center h-64">
              <p className="text-gray-400 font-bold animate-pulse">Carregando Planos Premium...</p>
           </div>
        )}
      </Layout>

      {screen === 'pricing' && (
        <Pricing 
          user={user}
          theme={theme}
          onBack={() => setScreen('dashboard')}
          onSubscribe={handleSubscribe}
        />
      )}
    </>
  );
};

export default App;
