
import React, { useEffect, useState } from 'react';
import { RunningRoute, ThemeColors } from '../types';
import { DEFAULT_ROUTE_IMAGE } from '../constants';
import { getSafetyInsight } from '../services/gemini';
import { 
  ArrowLeft, 
  Clock, 
  MapPin, 
  ShieldCheck, 
  ShieldAlert, 
  Navigation, 
  Calendar,
  Sparkles,
  Loader2,
  Users,
  ExternalLink
} from 'lucide-react';

interface RouteDetailProps {
  route: RunningRoute;
  onBack: () => void;
  theme: ThemeColors;
}

const RouteDetail: React.FC<RouteDetailProps> = ({ route, onBack, theme }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);

  useEffect(() => {
    const fetchInsight = async () => {
      setLoadingInsight(true);
      const text = await getSafetyInsight(route.name, `${route.city}, ${route.state}`);
      setInsight(text || '');
      setLoadingInsight(false);
    };
    fetchInsight();
    window.scrollTo(0, 0);
  }, [route]);

  // Embed sem chave de API: a GEMINI_API_KEY não pode ir para o navegador.
  const mapEmbedUrl = `https://maps.google.com/maps?q=${route.coords ? `${route.coords.lat},${route.coords.lng}` : encodeURIComponent(route.name + ', ' + route.city + ', ' + route.state)}&z=15&output=embed`;
  const externalMapUrl = `https://www.google.com/maps/search/?api=1&query=${route.coords ? `${route.coords.lat},${route.coords.lng}` : encodeURIComponent(route.name + ', ' + route.city + ', ' + route.state)}`;

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-10 duration-500 pb-12">
      <div className="flex items-center justify-between">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white text-gray-600 font-bold shadow-sm hover:shadow-md transition-all active:scale-95"
        >
          <ArrowLeft size={20} />
          Voltar
        </button>
        <div className={`px-6 py-3 rounded-2xl ${theme.bgLight} ${theme.secondary} font-black text-xs uppercase tracking-widest`}>
          Visão Geral
        </div>
      </div>

      <div className="relative h-72 md:h-[450px] rounded-[3rem] overflow-hidden shadow-2xl bg-gray-200">
        <img 
          src={route.image} 
          alt={route.name} 
          onError={(e) => { (e.target as HTMLImageElement).src = DEFAULT_ROUTE_IMAGE; }}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
             <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest ${route.hasPolicing ? 'bg-green-500' : 'bg-orange-500'} text-white shadow-lg`}>
                {route.hasPolicing ? 'Seguro' : 'Cautela'}
             </span>
             <span className="bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-black text-white uppercase tracking-widest">
                {route.distance}
             </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight">{route.name}</h1>
          <p className="text-gray-200 mt-3 flex items-center gap-2 font-bold">
            <MapPin size={20} className={theme.secondary} />
            {route.city}, {route.state}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100">
            <h3 className="text-3xl font-black text-gray-800 mb-6">Explicação</h3>
            <p className="text-gray-600 leading-relaxed text-xl italic">
              "{route.description}"
            </p>
          </section>

          <section className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-6">
              <div className="flex items-center gap-4">
                <div className={`p-4 rounded-2xl ${theme.bgLight} ${theme.secondary}`}>
                  <Navigation size={28} />
                </div>
                <h3 className="text-2xl font-black text-gray-800">Mapa do Trajeto</h3>
              </div>
              <a 
                href={externalMapUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className={`flex items-center gap-2 text-sm font-black ${theme.secondary} hover:opacity-70 transition-opacity`}
              >
                Google Maps
                <ExternalLink size={16} />
              </a>
            </div>
            
            <div className="w-full h-[400px] rounded-[2rem] overflow-hidden bg-gray-100 border border-gray-100 shadow-inner">
              <iframe
                width="100%"
                height="100%"
                frameBorder="0"
                style={{ border: 0 }}
                src={mapEmbedUrl}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            
            <div className="p-6 mt-2">
              <p className="text-sm text-gray-500 flex items-start gap-3 font-medium">
                <Navigation size={18} className="mt-0.5 flex-shrink-0 text-gray-400" />
                <span>Como chegar: {route.howToGetThere}</span>
              </p>
            </div>
          </section>

          <section className={`p-10 rounded-[2.5rem] shadow-xl border-4 ${theme.accent} bg-white relative overflow-hidden`}>
             <div className="absolute top-0 right-0 p-6 opacity-5">
                <Sparkles size={150} className={theme.secondary} />
             </div>
             <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-2 rounded-xl ${theme.bgLight}`}>
                    <Sparkles size={24} className={theme.secondary} />
                  </div>
                  <h4 className={`font-black text-xl uppercase tracking-widest ${theme.secondary}`}>Dicas de Segurança (IA)</h4>
                </div>
                {loadingInsight ? (
                  <div className="flex items-center gap-4 text-gray-400 py-4">
                    <Loader2 size={24} className="animate-spin" />
                    <p className="font-bold">Analisando infraestrutura local...</p>
                  </div>
                ) : (
                  <div className="text-gray-700 leading-relaxed space-y-4 font-medium text-lg">
                    {insight?.split('\n').map((line, i) => (
                      <div key={i} className="flex gap-3">
                        <span className={theme.secondary}>•</span>
                        <p>{line.replace('• ', '')}</p>
                      </div>
                    ))}
                  </div>
                )}
             </div>
          </section>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-8">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-500 shadow-sm">
                <Clock size={28} />
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Melhor Horário</p>
                <p className="text-gray-800 font-black">{route.recommendedHours}</p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className={`w-14 h-14 rounded-2xl ${route.hasPolicing ? 'bg-green-50 text-green-500' : 'bg-red-50 text-red-500'} flex items-center justify-center shadow-sm`}>
                {route.hasPolicing ? <ShieldCheck size={28} /> : <ShieldAlert size={28} />}
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Vigilância</p>
                <p className="text-gray-800 font-black">{route.hasPolicing ? 'Policiamento Ativo' : 'Redobrar Atenção'}</p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-500 shadow-sm">
                <Calendar size={28} />
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Pico de Atletas</p>
                <p className="text-gray-800 font-black">Manhã / Fim de Tarde</p>
              </div>
            </div>
          </div>

          <a 
            href={externalMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full py-5 rounded-[2rem] ${theme.primary} text-white font-black shadow-xl hover:translate-y-[-4px] transition-all flex items-center justify-center gap-3 text-lg uppercase tracking-widest`}
          >
            <Navigation size={24} />
            Ir para Local
          </a>

          <div className="p-8 rounded-[2.5rem] bg-gray-900 text-white text-center shadow-lg">
            <p className="text-xs font-bold opacity-60 uppercase tracking-widest mb-4">Convidar Amigo</p>
            <button className="w-full py-3 rounded-2xl bg-white/10 hover:bg-white/20 flex items-center justify-center gap-3 transition-colors font-black">
              <Users size={20} />
              Compartilhar Rota
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RouteDetail;
