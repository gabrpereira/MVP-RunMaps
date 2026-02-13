
import React, { useState } from 'react';
import { 
  Menu, 
  X, 
  Home, 
  Users, 
  LogOut, 
  ChevronRight, 
  User as UserIcon, 
  Instagram, 
  MessageCircle, 
  ShieldCheck, 
  Heart, 
  Globe, 
  Map as MapIcon,
  Zap,
  CreditCard
} from 'lucide-react';
import { User, AppScreen, Gender } from '../types';
import { getThemeByGender, DEFAULT_AVATAR_IMAGE } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  onLogout: () => void;
  setScreen: (screen: AppScreen) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout, setScreen }) => {
  const [isOpen, setIsOpen] = useState(false);
  const theme = getThemeByGender(user.gender);

  const menuItems = [
    { label: 'Rotas', icon: <Home size={20} />, action: () => setScreen('dashboard') },
    { label: 'Perfil', icon: <UserIcon size={20} />, action: () => setScreen('profile') },
    { label: 'Planos Premium', icon: <CreditCard size={20} />, action: () => setScreen('pricing') },
    { label: 'Comunidade', icon: <Users size={20} />, action: () => window.open('https://chat.whatsapp.com/mock', '_blank') },
  ];

  return (
    <div className={`min-h-screen ${theme.bgLight} flex flex-col transition-colors duration-500`}>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 h-16 flex items-center justify-between">
        <button 
          onClick={() => setIsOpen(true)}
          className={`p-2 rounded-lg hover:bg-gray-100 transition-colors ${theme.secondary}`}
        >
          <Menu size={24} />
        </button>
        
        <div className="flex items-center gap-2" onClick={() => setScreen('dashboard')} style={{ cursor: 'pointer' }}>
          <div className={`w-8 h-8 rounded-full ${theme.primary} flex items-center justify-center text-white shadow-lg`}>
            <Zap size={16} fill="currentColor" />
          </div>
          <h1 className={`text-xl font-extrabold tracking-tight ${theme.textPrimary}`}>RunMaps</h1>
        </div>

        {/* Novo Botão Premium substituindo o Perfil no Header */}
        <button 
          onClick={() => setScreen('pricing')}
          className={`${theme.primary} text-white px-4 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 shadow-lg hover:scale-105 active:scale-95 transition-all`}
        >
          <CreditCard size={14} />
          <span className="hidden sm:inline">Ver Planos</span>
          <span className="sm:hidden">Planos</span>
        </button>
      </header>

      {/* Sidebar Dropdown Menu */}
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsOpen(false)}
      >
        <div 
          className={`absolute top-0 left-0 bottom-0 w-80 bg-white shadow-2xl transition-transform duration-300 ease-out transform ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl ${theme.primary} flex items-center justify-center text-white shadow-lg`}>
                  <Home size={24} />
                </div>
                <div>
                  <h2 className="font-bold text-gray-800">Menu Principal</h2>
                  <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Navegação</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <nav className="flex-1 space-y-2">
              {menuItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => {
                    item.action();
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all hover:bg-gray-50 group text-gray-700`}
                >
                  <div className={`p-2 rounded-lg transition-colors ${theme.bgLight} ${theme.secondary}`}>
                    {item.icon}
                  </div>
                  <span className="font-medium flex-1 text-left">{item.label}</span>
                  <ChevronRight size={18} className="text-gray-300 group-hover:text-gray-400" />
                </button>
              ))}
            </nav>

            {/* Bottom Sidebar Section */}
            <div className="mt-auto space-y-3">
              <button
                onClick={() => {
                  setScreen('profile');
                  setIsOpen(false);
                }}
                className={`w-full text-left p-5 rounded-[1.5rem] ${theme.bgLight} hover:brightness-95 transition-all border ${theme.accent} border-opacity-30 active:scale-[0.98] group/profile-card`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white border border-gray-100 overflow-hidden shadow-sm">
                       <img 
                          src={`https://picsum.photos/seed/${user.name}/100/100`} 
                          alt="Profile" 
                          onError={(e) => { (e.target as HTMLImageElement).src = DEFAULT_AVATAR_IMAGE; }}
                          className="w-full h-full object-cover"
                        />
                    </div>
                    <div>
                      <p className={`text-sm font-black mb-0.5 ${theme.secondary}`}>Olá, {user.name}!</p>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">Ver Perfil</p>
                    </div>
                  </div>
                  {user.isPremium && (
                    <div className="bg-yellow-400 text-yellow-900 text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter">
                      Premium
                    </div>
                  )}
                </div>
              </button>
              
              <button
                onClick={() => {
                  onLogout();
                  setIsOpen(false);
                }}
                className="w-full flex items-center gap-4 p-4 rounded-xl transition-all bg-red-50 hover:bg-red-100 text-red-600 group"
              >
                <div className="p-2 rounded-lg bg-white text-red-500 shadow-sm transition-colors group-hover:bg-red-500 group-hover:text-white">
                  <LogOut size={20} />
                </div>
                <span className="font-bold flex-1 text-left">Sair da Conta</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 pt-20 pb-8 px-4 md:px-8 max-w-7xl mx-auto w-full">
        {children}
      </main>

      {/* Footer Area */}
      <footer className="bg-white border-t border-gray-100 mt-12 pt-16 pb-8 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Branding Section */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl ${theme.primary} flex items-center justify-center text-white shadow-lg`}>
                  <Zap size={20} fill="currentColor" />
                </div>
                <h3 className={`text-2xl font-black tracking-tight ${theme.textPrimary}`}>RunMaps</h3>
              </div>
              <p className="text-gray-500 leading-relaxed font-medium">
                Conectando corredores a rotas verificadas e seguras em todo o Brasil. Porque correr deve ser prazeroso e seguro.
              </p>
              <div className="flex items-center gap-2 text-green-600 bg-green-50 px-4 py-2 rounded-full w-fit">
                <ShieldCheck size={18} />
                <span className="text-xs font-black uppercase tracking-widest">Verificado pela Comunidade</span>
              </div>
            </div>

            {/* Navigation Section */}
            <div className="space-y-6">
              <h4 className="text-gray-800 font-black uppercase tracking-widest text-xs">Explorar</h4>
              <ul className="space-y-4">
                <li>
                  <button onClick={() => setScreen('dashboard')} className="text-gray-500 hover:text-gray-800 transition-colors font-bold flex items-center gap-2">
                    <MapIcon size={16} className={theme.secondary} />
                    Rotas Populares
                  </button>
                </li>
                <li>
                  <button onClick={() => setScreen('profile')} className="text-gray-500 hover:text-gray-800 transition-colors font-bold flex items-center gap-2">
                    <UserIcon size={16} className={theme.secondary} />
                    Meu Perfil
                  </button>
                </li>
                <li>
                  <button onClick={() => setScreen('pricing')} className="text-gray-500 hover:text-gray-800 transition-colors font-bold flex items-center gap-2">
                    <CreditCard size={16} className={theme.secondary} />
                    Planos Premium
                  </button>
                </li>
              </ul>
            </div>

            {/* Support Section */}
            <div className="space-y-6">
              <h4 className="text-gray-800 font-black uppercase tracking-widest text-xs">Suporte</h4>
              <ul className="space-y-4">
                <li><button className="text-gray-500 hover:text-gray-800 transition-colors font-bold">Central de Ajuda</button></li>
                <li><button className="text-gray-500 hover:text-gray-800 transition-colors font-bold">Dicas de Segurança</button></li>
                <li><button className="text-gray-500 hover:text-gray-800 transition-colors font-bold">Privacidade & Termos</button></li>
              </ul>
            </div>

            {/* Social Section */}
            <div className="space-y-6">
              <h4 className="text-gray-800 font-black uppercase tracking-widest text-xs">Comunidade</h4>
              <div className="flex gap-4">
                <button className={`w-12 h-12 rounded-2xl ${theme.bgLight} ${theme.secondary} flex items-center justify-center hover:scale-110 transition-transform shadow-sm`}>
                  <Instagram size={24} />
                </button>
                <button className={`w-12 h-12 rounded-2xl ${theme.bgLight} ${theme.secondary} flex items-center justify-center hover:scale-110 transition-transform shadow-sm`}>
                  <MessageCircle size={24} />
                </button>
                <button className={`w-12 h-12 rounded-2xl ${theme.bgLight} ${theme.secondary} flex items-center justify-center hover:scale-110 transition-transform shadow-sm`}>
                  <Globe size={24} />
                </button>
              </div>
              <div className="pt-4">
                <p className="text-xs text-gray-400 font-medium">Cadastre-se para nossa newsletter de rotas semanais.</p>
                <div className="flex gap-2 mt-3">
                  <input 
                    type="email" 
                    placeholder="Seu e-mail" 
                    className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-xs text-black font-medium flex-1 focus:outline-none focus:ring-2 focus:ring-opacity-20 transition-all"
                    style={{'--tw-ring-color': theme.secondary} as any}
                  />
                  <button className={`${theme.primary} text-white p-2 rounded-xl shadow-md`}>
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm text-gray-400 font-bold">
              © 2024 RunMaps. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-gray-400 text-xs font-black uppercase">
                <Heart size={14} className="text-red-500" fill="currentColor" />
                <span>Feito por Corredores</span>
              </div>
              <div className="h-4 w-px bg-gray-200"></div>
              <p className="text-xs text-gray-400 font-medium italic">Versão 1.2.0-Alpha</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
