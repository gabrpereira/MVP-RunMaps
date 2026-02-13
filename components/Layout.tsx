
import React, { useState } from 'react';
import { 
  Home, 
  Users, 
  LogOut, 
  User as UserIcon, 
  Zap,
  CreditCard,
  Settings,
  HelpCircle,
  MessageSquare
} from 'lucide-react';
import { User, AppScreen } from '../types';
import { getThemeByGender, DEFAULT_AVATAR_IMAGE } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  onLogout: () => void;
  setScreen: (screen: AppScreen) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout, setScreen }) => {
  const [isHovered, setIsHovered] = useState(false);
  const theme = getThemeByGender(user.gender);

  const menuItems = [
    { id: 'dashboard', label: 'Início / Rotas', icon: <Home size={24} />, action: () => setScreen('dashboard') },
    { id: 'profile', label: 'Meu Perfil', icon: <UserIcon size={24} />, action: () => setScreen('profile') },
    { id: 'pricing', label: 'Planos Premium', icon: <CreditCard size={24} />, action: () => setScreen('pricing') },
    { id: 'community', label: 'Comunidade', icon: <Users size={24} />, action: () => window.open('https://chat.whatsapp.com/mock', '_blank') },
  ];

  const bottomItems = [
    { id: 'support', label: 'Suporte', icon: <HelpCircle size={24} />, action: () => {} },
    { id: 'logout', label: 'Sair da Conta', icon: <LogOut size={24} />, action: onLogout, danger: true },
  ];

  return (
    <div className={`min-h-screen ${theme.bgLight} flex transition-colors duration-500`}>
      {/* Sidebar Desktop (Estilo Instagram) */}
      <aside 
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`fixed left-0 top-0 bottom-0 z-50 bg-white border-r border-gray-100 transition-all duration-300 ease-in-out hidden md:flex flex-col
          ${isHovered ? 'w-72 shadow-2xl' : 'w-20'}
        `}
      >
        {/* Logo Section */}
        <div className="h-20 flex items-center px-6 mb-8 overflow-hidden">
          <div 
            onClick={() => setScreen('dashboard')}
            className="flex items-center gap-4 cursor-pointer min-w-max"
          >
            <div className={`w-10 h-10 rounded-xl ${theme.primary} flex items-center justify-center text-white shadow-lg shrink-0 transition-transform hover:scale-110 active:scale-95`}>
              <Zap size={20} fill="currentColor" />
            </div>
            <h1 className={`text-2xl font-black tracking-tighter italic uppercase transition-all duration-300 origin-left ${theme.textPrimary} ${isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-50 pointer-events-none'}`}>
              RunMaps
            </h1>
          </div>
        </div>

        {/* Main Nav */}
        <nav className="flex-1 px-3 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={item.action}
              className={`w-full group flex items-center rounded-2xl transition-all duration-200 p-4 relative
                ${isHovered ? 'gap-4 hover:bg-gray-50' : 'justify-center hover:bg-gray-50'}
              `}
            >
              <div className={`transition-colors duration-200 ${theme.secondary} group-hover:scale-110`}>
                {item.icon}
              </div>
              <span className={`font-black text-sm tracking-tight text-gray-700 whitespace-nowrap transition-all duration-300 overflow-hidden
                ${isHovered ? 'opacity-100 w-auto translate-x-0' : 'opacity-0 w-0 -translate-x-4 pointer-events-none'}
              `}>
                {item.label}
              </span>
              
              {/* Tooltip quando colapsado */}
              {!isHovered && (
                <div className="absolute left-full ml-4 px-3 py-2 bg-gray-900 text-white text-[10px] font-black uppercase tracking-widest rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity shadow-xl z-[60]">
                  {item.label}
                </div>
              )}
            </button>
          ))}
        </nav>

        {/* Bottom Nav */}
        <div className="px-3 pb-8 space-y-2">
          {bottomItems.map((item) => (
            <button
              key={item.id}
              onClick={item.action}
              className={`w-full group flex items-center rounded-2xl transition-all duration-200 p-4 relative
                ${item.danger ? 'text-red-500 hover:bg-red-50' : 'text-gray-400 hover:bg-gray-50'}
                ${isHovered ? 'gap-4' : 'justify-center'}
              `}
            >
              <div className="group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <span className={`font-black text-sm tracking-tight whitespace-nowrap transition-all duration-300 overflow-hidden
                ${isHovered ? 'opacity-100 w-auto translate-x-0' : 'opacity-0 w-0 -translate-x-4 pointer-events-none'}
              `}>
                {item.label}
              </span>
            </button>
          ))}

          {/* User Profile Summary */}
          <button
            onClick={() => setScreen('profile')}
            className={`w-full mt-4 flex items-center rounded-[2rem] transition-all p-2 relative hover:bg-gray-50
              ${isHovered ? 'gap-4' : 'justify-center'}
            `}
          >
            <div className={`w-10 h-10 rounded-full border-2 p-0.5 overflow-hidden shadow-sm shrink-0 ${theme.accent}`}>
               <img 
                  src={`https://picsum.photos/seed/${user.name}/100/100`} 
                  alt="Profile" 
                  className="w-full h-full object-cover rounded-full bg-gray-100"
                />
            </div>
            <div className={`transition-all duration-300 flex-1 text-left ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none hidden'}`}>
               <p className="text-xs font-black text-gray-800 line-clamp-1">{user.name}</p>
               <p className={`text-[10px] font-bold uppercase tracking-tighter ${user.isPremium ? 'text-yellow-500' : 'text-gray-400'}`}>
                 {user.isPremium ? 'Premium Plan' : 'Free Member'}
               </p>
            </div>
          </button>
        </div>
      </aside>

      {/* Mobile Top Header (Fixed only on Mobile) */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2" onClick={() => setScreen('dashboard')}>
          <div className={`w-8 h-8 rounded-full ${theme.primary} flex items-center justify-center text-white`}>
            <Zap size={16} fill="currentColor" />
          </div>
          <h1 className={`text-lg font-black tracking-tighter italic uppercase ${theme.textPrimary}`}>RunMaps</h1>
        </div>
        <button onClick={() => setScreen('profile')} className="w-8 h-8 rounded-full overflow-hidden border border-gray-100">
          <img src={`https://picsum.photos/seed/${user.name}/50/50`} alt="Profile" className="w-full h-full object-cover" />
        </button>
      </header>

      {/* Main Content Area */}
      <main className={`flex-1 min-w-0 transition-all duration-300 md:ml-20 ${isHovered ? 'md:ml-72' : 'md:ml-20'} pt-20 md:pt-8 pb-8 px-4 md:px-12 max-w-full`}>
        <div className="max-w-7xl mx-auto">
          {children}
        </div>

        {/* Footer Minimalista integrado ao fluxo */}
        <footer className="mt-20 py-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">
            © 2024 RunMaps — Sua segurança é nossa missão.
          </p>
          <div className="flex items-center gap-6 text-gray-400 font-black text-[10px] uppercase tracking-tighter">
             <button onClick={() => setScreen('pricing')} className="hover:text-gray-900 transition-colors">Planos</button>
             <button className="hover:text-gray-900 transition-colors">Privacidade</button>
             <button className="hover:text-gray-900 transition-colors">Termos</button>
          </div>
        </footer>
      </main>

      {/* Mobile Bottom Navigation (Instagram Style) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 h-16 flex items-center justify-around px-6 z-50">
         {menuItems.map((item) => (
           <button 
             key={item.id} 
             onClick={item.action}
             className={`${theme.secondary} transition-transform active:scale-90`}
           >
             {item.icon}
           </button>
         ))}
         <button onClick={onLogout} className="text-gray-400">
           <LogOut size={24} />
         </button>
      </nav>
    </div>
  );
};

export default Layout;
