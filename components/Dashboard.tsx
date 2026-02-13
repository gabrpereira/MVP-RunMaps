
import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { RunningRoute, ThemeColors, Gender } from '../types';
import { MOCK_ROUTES, DEFAULT_ROUTE_IMAGE } from '../constants';
import { MapPin, Shield, Clock, Star, ArrowRight, Navigation, Loader2, Search, ChevronDown, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface DashboardProps {
  onSelectRoute: (route: RunningRoute) => void;
  theme: ThemeColors;
  gender: Gender;
}

const GENDER_CAROUSEL_DATA = {
  feminino: [
    {
      id: 1,
      title: "Sua segurança em 1º lugar.",
      description: "Descubra rotas verificadas por mulheres e corra com tranquilidade em qualquer lugar.",
      cta: "Explorar Rotas",
      image: "https://images.unsplash.com/photo-1594882645126-14020914d58d?auto=format&fit=crop&q=80&w=1600",
    },
    {
      id: 2,
      title: "Liberdade para ir além.",
      description: "Encontre os melhores horários e locais com policiamento ativo para seu treino matinal.",
      cta: "Ver Melhores Locais",
      image: "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?auto=format&fit=crop&q=80&w=1600",
    },
    {
      id: 3,
      title: "Corra com a brisa do mar.",
      description: "Confira as rotas litorâneas mais seguras com visual de tirar o fôlego.",
      cta: "Descobrir Litoral",
      image: "https://images.unsplash.com/photo-1502904550040-7534597429ae?auto=format&fit=crop&q=80&w=1600",
    }
  ],
  masculino: [
    {
      id: 1,
      title: "Seu próximo recorde começa aqui.",
      description: "Descubra rotas de performance com infraestrutura completa e máxima segurança.",
      cta: "Ver Trajetos de Treino",
      image: "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?auto=format&fit=crop&q=80&w=1600",
    },
    {
      id: 2,
      title: "Domine as ruas da cidade.",
      description: "As melhores rotas urbanas mapeadas com informações de iluminação e tráfego.",
      cta: "Explorar Cidade",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1600",
    },
    {
      id: 3,
      title: "Aventuras em segurança.",
      description: "Encontre trilhas e parques com vigilância ativa para suas corridas de fim de semana.",
      cta: "Descobrir Parques",
      image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&q=80&w=1600",
    }
  ],
  outro: [
    {
      id: 1,
      title: "Corrida para todes.",
      description: "Um espaço inclusivo para encontrar locais onde o respeito e a segurança são prioridade.",
      cta: "Conhecer Rotas",
      image: "https://images.unsplash.com/photo-1532444458054-01a7dd3e9fca?auto=format&fit=crop&q=80&w=1600",
    },
    {
      id: 2,
      title: "Comunidade em movimento.",
      description: "Conecte-se com grupos de corrida e descubra locais vibrantes e acolhedores.",
      cta: "Ver Comunidade",
      image: "https://images.unsplash.com/photo-1530541930197-ff16ac917b0e?auto=format&fit=crop&q=80&w=1600",
    },
    {
      id: 3,
      title: "Natureza e Conexão.",
      description: "As rotas mais tranquilas e seguras para quem busca equilíbrio e ar puro.",
      cta: "Explorar Natureza",
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1600",
    }
  ]
};

const SLIDE_DURATION = 8000;

const Dashboard: React.FC<DashboardProps> = ({ onSelectRoute, theme, gender }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState<string>('');
  const [selectedCity, setSelectedCity] = useState<string>('');
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [isNearMeMode, setIsNearMeMode] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const carouselItems = useMemo(() => GENDER_CAROUSEL_DATA[gender] || GENDER_CAROUSEL_DATA.feminino, [gender]);

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      if (!isPaused) {
        setCurrentSlide((prev) => (prev + 1) % carouselItems.length);
      }
    }, SLIDE_DURATION);
  }, [isPaused, carouselItems.length]);

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startTimer]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselItems.length);
    startTimer();
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselItems.length) % carouselItems.length);
    startTimer();
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    startTimer();
  };

  const states = useMemo(() => Array.from(new Set(MOCK_ROUTES.map(r => r.state))), []);
  const citiesForState = useMemo(() => {
    if (!selectedState) return [];
    return Array.from(new Set(MOCK_ROUTES.filter(r => r.state === selectedState).map(r => r.city)));
  }, [selectedState]);

  const filteredRoutes = useMemo(() => {
    let routes = [...MOCK_ROUTES];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      routes = routes.filter(r => r.name.toLowerCase().includes(q) || r.description.toLowerCase().includes(q));
    }
    if (selectedState) routes = routes.filter(r => r.state === selectedState);
    if (selectedCity) routes = routes.filter(r => r.city === selectedCity);
    return routes;
  }, [searchQuery, selectedState, selectedCity]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <section 
        className="relative overflow-hidden rounded-[2.5rem] bg-gray-900 h-[450px] shadow-2xl group"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {carouselItems.map((item, index) => (
          <div 
            key={item.id}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12 pointer-events-none'
            }`}
          >
            <img 
              src={item.image} 
              alt={item.title} 
              className="absolute inset-0 w-full h-full object-cover opacity-60 bg-gray-800"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
            <div className="relative z-10 h-full flex flex-col justify-center px-10 md:px-16 max-w-2xl">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 w-fit mb-4">
                <Shield size={14} className="text-green-400" />
                <span className="text-[10px] font-black uppercase tracking-widest text-white">Plataforma Segura</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">{item.title}</h2>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed font-medium">{item.description}</p>
              <button className={`${theme.primary} text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-sm w-fit shadow-xl hover:scale-105 transition-transform flex items-center gap-2 group/btn`}>
                {item.cta}
                <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        ))}

        <div className="absolute bottom-10 left-10 md:left-16 z-20 flex gap-3">
          {carouselItems.map((_, i) => (
            <button 
              key={i} 
              onClick={() => goToSlide(i)}
              className="group relative h-1.5 bg-white/20 rounded-full transition-all overflow-hidden"
              style={{ width: i === currentSlide ? '4rem' : '1.5rem' }}
            >
              {i === currentSlide && (
                <div 
                  className={`absolute left-0 top-0 bottom-0 ${theme.primary} transition-all ease-linear`}
                  style={{ 
                    width: '100%', 
                    animation: isPaused ? 'none' : `progress ${SLIDE_DURATION}ms linear forwards`
                  }}
                />
              )}
              <div className="absolute inset-0 bg-white/40 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
        </div>

        <div className="absolute bottom-10 right-10 z-20 flex items-center gap-4">
          <button onClick={prevSlide} className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all"><ChevronLeft size={24} /></button>
          <button onClick={nextSlide} className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all"><ChevronRight size={24} /></button>
        </div>
        <style>{`@keyframes progress { from { width: 0%; } to { width: 100%; } }`}</style>
      </section>

      {/* Advanced Filter Section */}
      <section className="bg-white p-6 md:p-8 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-6">
        <div className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 w-full space-y-2">
            <label className="text-sm font-bold text-gray-700 ml-1 flex items-center gap-2">
              <Search size={14} className={theme.secondary} />
              O que você procura?
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Ex: Parque das Dunas, trilha..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-50 border-gray-100 border rounded-2xl py-3 pl-4 pr-10 text-black font-medium focus:outline-none focus:ring-2 focus:ring-opacity-20 transition-all"
                style={{ '--tw-ring-color': theme.secondary } as any}
              />
            </div>
          </div>

          <div className="w-full md:w-48 space-y-2">
            <label className="text-sm font-bold text-gray-700 ml-1 flex items-center gap-2">
              <MapPin size={14} className={theme.secondary} />
              Estado
            </label>
            <div className="relative">
              <select
                value={selectedState}
                onChange={(e) => { setSelectedState(e.target.value); setSelectedCity(''); }}
                className="w-full bg-gray-50 border-gray-100 border rounded-2xl py-3 pl-4 pr-10 appearance-none text-black font-medium focus:outline-none focus:ring-2 focus:ring-opacity-20 transition-all"
              >
                <option value="">Todos</option>
                {states.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
            </div>
          </div>

          <div className="w-full md:w-56 space-y-2">
            <label className="text-sm font-bold text-gray-700 ml-1 flex items-center gap-2">
              <Navigation size={14} className={theme.secondary} />
              Cidade
            </label>
            <div className="relative">
              <select
                value={selectedCity}
                disabled={!selectedState}
                onChange={(e) => setSelectedCity(e.target.value)}
                className={`w-full bg-gray-50 border-gray-100 border rounded-2xl py-3 pl-4 pr-10 appearance-none text-black font-medium focus:outline-none focus:ring-2 focus:ring-opacity-20 transition-all ${!selectedState ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <option value="">Todas as cidades</option>
                {citiesForState.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
            </div>
          </div>
        </div>
      </section>

      {/* Routes List */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className={`text-2xl font-black ${theme.textPrimary}`}>Rotas Encontradas</h3>
          <span className="text-sm text-gray-400 font-bold bg-gray-100 px-3 py-1 rounded-full">{filteredRoutes.length} resultados</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredRoutes.map((route) => (
            <div 
              key={route.id}
              onClick={() => onSelectRoute(route)}
              className="group cursor-pointer bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full"
            >
              <div className="relative h-56">
                <img src={route.image} alt={route.name} className="w-full h-full object-cover" />
                <span className={`absolute top-4 left-4 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-lg ${route.hasPolicing ? 'bg-green-500 text-white' : 'bg-orange-500 text-white'}`}>
                  {route.hasPolicing ? 'Seguro' : 'Cautela'}
                </span>
              </div>
              <div className="p-8 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="text-2xl font-black text-gray-800 leading-tight">{route.name}</h4>
                  <div className="flex items-center gap-1.5 bg-yellow-50 px-2 py-1 rounded-lg text-yellow-600">
                    <Star size={16} fill="currentColor" />
                    <span className="text-sm font-black">{route.safetyScore}</span>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed flex-1 italic">"{route.description}"</p>
                <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                  <div className="flex items-center gap-2 text-xs font-black text-gray-400 uppercase tracking-widest"><Clock size={16} /><span>Distância: {route.distance}</span></div>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${theme.bgLight} ${theme.secondary}`}><ArrowRight size={24} /></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
