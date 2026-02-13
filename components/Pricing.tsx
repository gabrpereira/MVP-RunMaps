
import React, { useState } from 'react';
import { ThemeColors, User } from '../types';
import { Check, ArrowLeft, Zap, Loader2, CheckCircle2 } from 'lucide-react';

interface PricingProps {
  onBack: () => void;
  onSubscribe: () => void;
  theme: ThemeColors;
  user: User;
}

const Pricing: React.FC<PricingProps> = ({ onBack, onSubscribe, theme, user }) => {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  // Extrai a base da cor para o fundo (ex: bg-pink-600 -> bg-pink-900)
  const getDeepBgColor = () => {
    const baseColor = theme.primary.split('-')[1]; // pink, blue, emerald
    return `bg-${baseColor}-900`;
  };

  const handleSubscribe = (planName: string) => {
    setLoadingPlan(planName);
    // Simula processamento de pagamento
    setTimeout(() => {
      setLoadingPlan(null);
      setShowSuccess(true);
      setTimeout(() => {
        onSubscribe();
      }, 2000);
    }, 2000);
  };

  const plans = [
    {
      name: "Plano básico",
      price: "Gratuito",
      period: "",
      features: [
        "Mapas das rotas",
        "Imagens das rotas",
        "Informações de segurança",
        "Acesso à comunidade Runmaps"
      ],
      buttonText: "Vamos correr juntos?",
      highlight: false
    },
    {
      name: "Plano mensal",
      price: "R$24,90",
      period: "/ mês",
      features: [
        "Mapas das rotas",
        "Imagens das rotas",
        "Informações de segurança",
        "Acesso à comunidade Runmaps",
        "Condições climáticas e terreno",
        "Tráfego e iluminação",
        "Horários de funcionamento de estabelecimentos",
        "Indicações de percurso e tipo de treino"
      ],
      buttonText: "Vamos correr juntos?",
      highlight: true
    },
    {
      name: "Plano anual",
      price: "R$249,00",
      period: "/ ano",
      features: [
        "Mapas das rotas",
        "Imagens das rotas",
        "Informações de segurança",
        "Acesso à comunidade Runmaps",
        "Condições climáticas e terreno",
        "Tráfego e iluminação",
        "Horários de funcionamento de estabelecimentos",
        "Indicações de percurso e tipo de treino"
      ],
      promo: "2 meses grátis!",
      buttonText: "Vamos correr juntos?",
      highlight: false
    }
  ];

  if (showSuccess) {
    return (
      <div className={`fixed inset-0 ${getDeepBgColor()} z-50 flex items-center justify-center p-6 text-center`}>
        <div className="bg-white rounded-[3rem] p-12 max-w-sm w-full shadow-2xl animate-in zoom-in duration-300">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={48} />
          </div>
          <h2 className="text-2xl font-black text-gray-800 mb-2">Assinatura Confirmada!</h2>
          <p className="text-gray-500 font-medium">Prepare seus tênis, o RunMaps Premium agora é seu.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`fixed inset-0 ${getDeepBgColor()} z-50 overflow-y-auto custom-scrollbar transition-all duration-500`}>
      <div className="max-w-7xl mx-auto px-6 py-12">
        <button 
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-white/80 hover:text-white font-bold transition-colors group"
        >
          <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
          Voltar para o App
        </button>

        <h1 className="text-4xl md:text-5xl font-black text-white text-center mb-16 tracking-tight">
          Escolha o plano ideal para suas corridas
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => (
            <div 
              key={idx}
              className={`bg-white rounded-[1.5rem] p-8 flex flex-col shadow-2xl transform transition-all duration-300 hover:scale-[1.02] relative overflow-hidden ${plan.highlight ? 'ring-4 ring-white/30' : ''}`}
            >
              <div className="text-center mb-8">
                <p className="text-sm font-black uppercase tracking-widest text-gray-900 mb-4">{plan.name}</p>
                <h2 className={`text-4xl font-black ${theme.secondary} tracking-tight`}>
                  {plan.price}
                  <span className="text-lg font-bold">{plan.period}</span>
                </h2>
              </div>

              <ul className="space-y-4 mb-10 flex-1">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3">
                    <Check size={18} className="text-green-500 mt-0.5 shrink-0" />
                    <span className="text-sm font-semibold text-gray-700 leading-tight">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto text-center">
                {plan.promo && (
                  <p className={`${theme.secondary} text-sm font-black mb-4 animate-pulse`}>
                    {plan.promo}
                  </p>
                )}
                <button
                  onClick={() => handleSubscribe(plan.name)}
                  disabled={loadingPlan !== null}
                  className={`w-full py-4 rounded-xl font-black text-white shadow-lg transition-all flex items-center justify-center gap-2 ${theme.primary} hover:brightness-110 active:scale-95 disabled:opacity-70`}
                >
                  {loadingPlan === plan.name ? (
                    <Loader2 size={20} className="animate-spin" />
                  ) : (
                    <>
                      {plan.buttonText}
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center text-white/60">
          <p className="text-sm font-bold flex items-center justify-center gap-2">
            <Zap size={16} fill="currentColor" />
            Cancele a qualquer momento. Sem taxas ocultas.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
