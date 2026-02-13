
import React, { useState, useEffect } from 'react';
import { User, Gender } from '../types';
import { Mail, Lock, User as UserIcon, ArrowRight, Heart, Loader2, AlertCircle, CheckCircle2, Eye, EyeOff } from 'lucide-react';

interface AuthProps {
  onLogin: (user: User) => void;
  type: 'login' | 'register';
  setType: (type: 'login' | 'register') => void;
}

// Chave para o localStorage
const USERS_STORAGE_KEY = 'runmaps_mock_db';

// Usuários Iniciais Padrão
const INITIAL_USERS = [
  {
    email: 'admin@gmail.com',
    password: 'admin123',
    name: 'Administradora RunMaps',
    gender: 'feminino' as Gender,
    role: 'admin'
  },
  {
    email: 'arthur@a.com',
    password: '123456',
    name: 'Arthur',
    gender: 'masculino' as Gender,
    role: 'user'
  },
   {
    email: 'louise@l.com',
    password: '123456',
    name: 'Louise',
    gender: 'feminino' as Gender,
    role: 'user'
  },
  {
    email: 'samuel@s.com',
    password: '123456',
    name: 'Samuel',
    gender: 'outro' as Gender,
    role: 'user'
  }
];

const Auth: React.FC<AuthProps> = ({ onLogin, type, setType }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [gender, setGender] = useState<Gender>('feminino');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Inicializa o "Banco de Dados" se estiver vazio
  useEffect(() => {
    const existingDb = localStorage.getItem(USERS_STORAGE_KEY);
    if (!existingDb) {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(INITIAL_USERS));
    }
  }, []);

  // Limpa estados ao alternar entre Login e Cadastro
  useEffect(() => {
    setError(null);
    setSuccess(null);
    setShowPassword(false); // Resetar visibilidade ao trocar tela
  }, [type]);

  const getMockDb = () => {
    const db = localStorage.getItem(USERS_STORAGE_KEY);
    return db ? JSON.parse(db) : INITIAL_USERS;
  };

  const saveToMockDb = (newUser: any) => {
    const db = getMockDb();
    db.push(newUser);
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(db));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setSuccess(null);

    const db = getMockDb();

    setTimeout(() => {
      if (type === 'login') {
        const foundUser = db.find(
          (u: any) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
        );

        if (foundUser) {
          onLogin({
            name: foundUser.name,
            email: foundUser.email,
            gender: foundUser.gender,
          });
        } else {
          setError('E-mail ou senha incorretos. Verifique suas credenciais.');
          setIsSubmitting(false);
        }
      } else {
        // Validação de Cadastro
        const emailExists = db.some((u: any) => u.email.toLowerCase() === email.toLowerCase());
        
        if (emailExists) {
          setError('Este e-mail já está cadastrado em nossa base.');
          setIsSubmitting(false);
          return;
        }

        const newUser = {
          name: name || 'Novo Corredor',
          email: email.toLowerCase(),
          password,
          gender,
          role: 'user',
          createdAt: new Date().toISOString()
        };

        // Salva permanentemente nos dados mockados (localStorage)
        saveToMockDb(newUser);
        
        setSuccess('Conta criada com sucesso! Entrando...');
        
        setTimeout(() => {
          onLogin({
            name: newUser.name,
            email: newUser.email,
            gender: newUser.gender,
          });
        }, 1000);
      }
    }, 1200);
  };

  const getGenderStyles = (g: Gender) => {
    switch (g) {
      case 'masculino':
        return {
          bg: 'bg-blue-50',
          header: 'bg-blue-600',
          button: 'bg-blue-600 hover:bg-blue-700 shadow-blue-200',
          text: 'text-blue-600',
          focusRing: 'focus:ring-blue-500/20 focus:border-blue-500',
          headerText: 'text-blue-100'
        };
      case 'outro':
        return {
          bg: 'bg-emerald-50',
          header: 'bg-emerald-600',
          button: 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200',
          text: 'text-emerald-600',
          focusRing: 'focus:ring-emerald-500/20 focus:border-emerald-500',
          headerText: 'text-emerald-100'
        };
      case 'feminino':
      default:
        return {
          bg: 'bg-[#FFF0F5]',
          header: 'bg-pink-600',
          button: 'bg-pink-600 hover:bg-pink-700 shadow-pink-200',
          text: 'text-pink-600',
          focusRing: 'focus:ring-pink-500/20 focus:border-pink-500',
          headerText: 'text-pink-100'
        };
    }
  };

  const currentStyle = getGenderStyles(gender);

  return (
    <div className={`min-h-screen ${currentStyle.bg} flex items-center justify-center p-4 transition-colors duration-500`}>
      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-opacity-50 transition-all duration-500">
        <div className={`${currentStyle.header} p-8 text-white text-center relative overflow-hidden transition-colors duration-500`}>
          <div className="absolute top-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mt-12"></div>
          <div className="relative z-10">
            <div className={`w-16 h-16 bg-white rounded-2xl mx-auto flex items-center justify-center ${currentStyle.text} mb-4 shadow-xl transition-colors duration-500`}>
              <Heart size={32} fill="currentColor" />
            </div>
            <h2 className="text-3xl font-black tracking-tight">RunMaps</h2>
            <p className={`${currentStyle.headerText} mt-2 font-medium transition-colors duration-500`}>Sua corrida, sua segurança.</p>
          </div>
        </div>

        <div className="p-8">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600 text-sm animate-in fade-in slide-in-from-top-2">
              <AlertCircle size={18} className="shrink-0" />
              <p className="font-bold">{error}</p>
            </div>
          )}

          {success && (
            <div className="mb-6 p-4 bg-green-50 border border-green-100 rounded-2xl flex items-center gap-3 text-green-600 text-sm animate-in fade-in slide-in-from-top-2">
              <CheckCircle2 size={18} className="shrink-0" />
              <p className="font-bold">{success}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {type === 'register' && (
              <>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Nome Completo</label>
                  <div className="relative">
                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="text"
                      required
                      placeholder="Como quer ser chamado(a)?"
                      className={`w-full bg-gray-50 border-gray-100 border rounded-2xl py-3.5 pl-12 pr-4 text-black font-medium focus:outline-none focus:ring-2 ${currentStyle.focusRing} transition-all`}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Gênero (Personaliza o App)</label>
                  <div className="flex gap-2">
                    {(['feminino', 'masculino', 'outro'] as Gender[]).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGender(g)}
                        className={`flex-1 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border ${
                          gender === g 
                            ? `${currentStyle.header} text-white border-transparent shadow-md` 
                            : 'bg-white text-gray-400 border-gray-100 hover:bg-gray-50'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">E-mail</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="email"
                  required
                  placeholder="seu@email.com"
                  className={`w-full bg-gray-50 border-gray-100 border rounded-2xl py-3.5 pl-12 pr-4 text-black font-medium focus:outline-none focus:ring-2 ${currentStyle.focusRing} transition-all`}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Senha</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  className={`w-full bg-gray-50 border-gray-100 border rounded-2xl py-3.5 pl-12 pr-12 text-black font-medium focus:outline-none focus:ring-2 ${currentStyle.focusRing} transition-all`}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full ${currentStyle.button} text-white font-bold py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed`}
            >
              {isSubmitting ? (
                <Loader2 size={24} className="animate-spin" />
              ) : (
                <>
                  {type === 'login' ? 'Entrar Agora' : 'Criar minha Conta'}
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-gray-100 text-center">
            <p className="text-gray-500 text-sm">
              {type === 'login' ? 'Ainda não tem conta?' : 'Já possui conta?'}
              <button 
                onClick={() => setType(type === 'login' ? 'register' : 'login')}
                className={`ml-2 ${currentStyle.text} font-bold hover:underline transition-colors duration-500`}
              >
                {type === 'login' ? 'Cadastre-se' : 'Fazer Login'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
