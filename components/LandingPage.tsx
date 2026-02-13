
import React from 'react';
import { Zap, LogIn, ChevronRight, Check, Shield, Map, BookOpen, Users, HelpCircle, Star, ArrowRight } from 'lucide-react';

interface LandingPageProps {
  onEnter: () => void;
  onStart: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onEnter, onStart }) => {
  return (
    <div className="min-h-screen bg-white font-sans overflow-x-hidden selection:bg-pink-100 selection:text-pink-600">
      {/* Hero Section */}
      <section className="relative min-h-[600px] md:h-screen bg-[#ea4c6d] flex flex-col overflow-hidden">
        {/* Header Translúcido */}
        <header className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-4 flex justify-between items-center bg-white/10 backdrop-blur-lg border-b border-white/10">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[#ea4c6d] shadow-lg transform rotate-3">
                <Zap size={24} fill="currentColor" />
             </div>
             <h1 className="text-white text-2xl font-black tracking-tighter uppercase italic">Runmaps</h1>
          </div>
          <button 
            onClick={onEnter}
            className="bg-white text-[#ea4c6d] px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-pink-50 transition-all shadow-xl active:scale-95"
          >
            <LogIn size={16} />
            Entrar
          </button>
        </header>

        <div className="flex-1 flex flex-col md:flex-row items-center px-6 md:px-24 pt-24 relative z-10">
          <div className="md:w-1/2 space-y-8 animate-in slide-in-from-left-10 duration-1000">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20">
              <Star size={14} className="text-yellow-300" fill="currentColor" />
              <span className="text-[10px] font-black uppercase tracking-widest text-white">Líder em Segurança de Rotas</span>
            </div>
            <h2 className="text-white text-5xl md:text-8xl font-black leading-[0.9] tracking-tighter">
              Encontre sua <br/> próxima rota
            </h2>
            <p className="text-pink-100 text-xl font-medium max-w-md leading-relaxed">
              Descubra percursos seguros, verificados pela comunidade e perfeitos para o seu estilo de vida.
            </p>
            <button 
              onClick={onStart}
              className="bg-white text-[#ea4c6d] px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-2xl hover:scale-105 transition-transform active:scale-95 flex items-center gap-3"
            >
              Vamos correr juntos?
              <ArrowRight size={18} />
            </button>
          </div>
          
          <div className="md:w-1/2 h-full flex items-end justify-center animate-in fade-in zoom-in duration-1000 mt-12 md:mt-0 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-white/10 rounded-full blur-3xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1594882645126-14020914d58d?auto=format&fit=crop&q=80&w=1200" 
              alt="Runner"
              className="max-h-[80vh] object-contain drop-shadow-[0_35px_35px_rgba(0,0,0,0.4)] relative z-10"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-6 md:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-gray-900 text-center text-3xl md:text-5xl font-black mb-24 max-w-4xl mx-auto leading-tight tracking-tight">
            Planeje sua próxima corrida com rotas recomendadas por <span className="text-[#ea4c6d]">quem entende.</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              { icon: <Map />, title: "Rotas personalizadas", desc: "Cada corredor tem o seu ritmo. Descubra caminhos adaptados ao seu estilo, do calçadão às trilhas." },
              { icon: <Shield />, title: "Segurança em 1º lugar", desc: "Rotas avaliadas por outros corredores com notas de iluminação, fluxo e confiabilidade ativa." },
              { icon: <BookOpen />, title: "Dados Detalhados", desc: "Veja distância, tempo estimado, dificuldade, elevação e pontos de referência antes de sair." }
            ].map((feature, i) => (
              <div key={i} className="bg-gray-50 p-10 rounded-[2.5rem] border border-gray-100 hover:shadow-xl transition-all group">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#ea4c6d] mb-8 shadow-sm group-hover:bg-[#ea4c6d] group-hover:text-white transition-colors">
                   {/* Cast feature.icon as any to bypass 'size' property check when cloning elements with arbitrary props */}
                   {React.cloneElement(feature.icon as React.ReactElement<any>, { size: 28 })}
                </div>
                <h4 className="text-gray-900 text-2xl font-black mb-4 tracking-tight">{feature.title}</h4>
                <p className="text-gray-500 leading-relaxed font-medium">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-[#ea4c6d] p-10 md:p-16 rounded-[3rem] flex flex-col md:flex-row items-center gap-12 text-white">
             <div className="md:w-1/2 space-y-6">
               <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                  Comunidade Ativa
               </div>
               <h4 className="text-4xl font-black leading-tight tracking-tight">Aprovado por treinadores e atletas profissionais</h4>
               <p className="text-pink-100 font-medium text-lg leading-relaxed">
                  As melhores rotas passam pelo olhar de quem entende do assunto. Conheça percursos recomendados por assessorias esportivas de elite.
               </p>
             </div>
             <div className="md:w-1/2 grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-[2rem] border border-white/10 text-center">
                   <p className="text-3xl font-black">15k+</p>
                   <p className="text-xs font-bold uppercase tracking-widest opacity-70">Corredores</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-[2rem] border border-white/10 text-center">
                   <p className="text-3xl font-black">500+</p>
                   <p className="text-xs font-bold uppercase tracking-widest opacity-70">Rotas</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-32 px-6 md:px-24 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24 space-y-4">
            <h3 className="text-[#ea4c6d] text-5xl font-black tracking-tighter italic uppercase">Nosso Time</h3>
            <p className="text-gray-500 font-bold text-xl max-w-2xl mx-auto">
              Três pessoas movidas pela paixão de correr e conectar caminhos seguros para todos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: "Michelline Miranda", role: "CEO", desc: "Acredita que cada rota é um jeito de se redescobrir. Mistura o Norte e o Nordeste no coração." },
              { name: "Fabiano Pezzi", role: "CVO", desc: "Enxerga na corrida um laboratório de propósito. Gaúcho de alma e nordestino por amor." },
              { name: "Estácio Guimarães", role: "CBO", desc: "Acredita que a jornada vale tanto quanto a chegada. Transforma vidas com gestão e afeto." }
            ].map((member, i) => (
              <div key={i} className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100 text-center space-y-6 hover:translate-y-[-8px] transition-transform">
                <div className="w-44 h-44 mx-auto rounded-[2rem] overflow-hidden border-4 border-gray-50 shadow-2xl relative">
                  <img src={`https://picsum.photos/seed/${member.name.split(' ')[0]}/300/300`} alt={member.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-pink-600/20 to-transparent"></div>
                </div>
                <div>
                  <h4 className="text-gray-900 text-2xl font-black tracking-tight">{member.name}</h4>
                  <p className="text-[#ea4c6d] font-black uppercase tracking-[0.2em] text-[10px] mt-1">{member.role}</p>
                </div>
                <p className="text-gray-500 leading-relaxed text-sm font-medium">
                  {member.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section (Simplified from Pricing.tsx) */}
      <section className="py-32 px-6 md:px-24 bg-[#ea4c6d]">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-white text-center text-4xl md:text-5xl font-black mb-24 tracking-tighter">Planos para todos os ritmos</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
            {[
              { title: "Básico", price: "Gratuito", features: ["Mapas das rotas", "Segurança básica", "Comunidade"] },
              { title: "Mensal", price: "R$24,90", features: ["Clima & Terreno", "Tráfego ao vivo", "Vigilância Ativa", "Premium Support"], highlight: true },
              { title: "Anual", price: "R$249,00", features: ["2 Meses Grátis", "Tudo do Mensal", "Clube de Vantagens", "Eventos Exclusivos"] }
            ].map((plan, i) => (
              <div key={i} className={`bg-white p-10 rounded-[2.5rem] flex flex-col items-center text-center shadow-2xl ${plan.highlight ? 'scale-110 z-10' : 'opacity-90'}`}>
                <h4 className="text-gray-400 font-black uppercase tracking-widest text-xs mb-4">{plan.title}</h4>
                <p className={`text-4xl font-black text-[#ea4c6d] mb-8 tracking-tighter`}>{plan.price}</p>
                <ul className="space-y-4 mb-10 w-full text-sm font-bold text-gray-700">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex justify-center gap-2"> <Check size={16} className="text-green-500" /> {f}</li>
                  ))}
                </ul>
                <button onClick={onStart} className="w-full py-4 bg-[#ea4c6d] text-white rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] hover:brightness-110 shadow-lg mt-auto transition-all">Começar Agora</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 px-6 md:px-24 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 justify-center mb-20">
             <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center text-[#ea4c6d]">
                <HelpCircle size={28} />
             </div>
             <h3 className="text-gray-900 text-4xl font-black tracking-tighter uppercase">FAQ</h3>
          </div>
          
          <div className="space-y-4">
            {[
              "O que é a RunMaps?",
              "As rotas são realmente seguras?",
              "Como posso sugerir novos locais?",
              "Existe suporte para assessorias?",
              "Posso cancelar minha assinatura a qualquer momento?"
            ].map((question, i) => (
              <div key={i} className="bg-gray-50 p-7 rounded-[2rem] border border-gray-100 flex justify-between items-center group cursor-pointer hover:border-[#ea4c6d] hover:bg-white transition-all shadow-sm">
                <span className="text-gray-800 font-black text-lg tracking-tight">{question}</span>
                <div className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-gray-300 group-hover:text-[#ea4c6d] group-hover:border-pink-100 transition-all">
                   <ChevronRight size={20} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Final */}
      <footer className="py-20 px-6 md:px-24 bg-gray-900 text-white rounded-t-[4rem]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="space-y-6 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3">
               <div className="w-10 h-10 bg-[#ea4c6d] rounded-xl flex items-center justify-center text-white shadow-xl">
                  <Zap size={20} fill="currentColor" />
               </div>
               <h3 className="text-3xl font-black tracking-tighter italic uppercase">Runmaps</h3>
            </div>
            <p className="text-gray-400 font-bold max-w-xs">A plataforma social que conecta corredores a destinos seguros.</p>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-6">
             <button 
              onClick={onStart}
              className="bg-[#ea4c6d] text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl hover:scale-105 transition-transform active:scale-95"
            >
              Crie sua conta gratuita
            </button>
            <p className="text-gray-600 text-[10px] font-black uppercase tracking-widest">© 2024 Runmaps — Made with heart for runners</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
