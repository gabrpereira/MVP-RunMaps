
import React, { useState } from 'react';
import { User, Gender, ThemeColors } from '../types';
import { DEFAULT_AVATAR_IMAGE } from '../constants';
import { User as UserIcon, Mail, Check, ArrowLeft, Camera, Loader2 } from 'lucide-react';

interface ProfileProps {
  user: User;
  onUpdate: (updatedUser: User) => void;
  onBack: () => void;
  theme: ThemeColors;
}

const Profile: React.FC<ProfileProps> = ({ user, onUpdate, onBack, theme }) => {
  const [name, setName] = useState(user.name);
  const [gender, setGender] = useState<Gender>(user.gender);
  const [isSaved, setIsSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    setTimeout(() => {
      onUpdate({ ...user, name, gender });
      setIsSaving(false);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    }, 1200);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-500">
      <div className="flex items-center justify-between">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-500 hover:text-gray-800 transition-colors font-medium"
        >
          <ArrowLeft size={20} />
          Voltar
        </button>
        <h2 className={`text-2xl font-bold ${theme.textPrimary}`}>Configurações de Perfil</h2>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-gray-100">
        <div className={`h-32 ${theme.primary} relative`}>
          <div className="absolute -bottom-12 left-8">
            <div className="relative group">
              <div className="w-24 h-24 rounded-3xl bg-white p-1 shadow-xl overflow-hidden">
                <img 
                  src={`https://picsum.photos/seed/${user.name}/200/200`} 
                  alt="Profile" 
                  onError={(e) => { (e.target as HTMLImageElement).src = DEFAULT_AVATAR_IMAGE; }}
                  className="w-full h-full object-cover rounded-[1.25rem] bg-gray-100"
                />
              </div>
              <button className="absolute bottom-0 right-0 bg-white p-2 rounded-xl shadow-lg text-gray-500 hover:text-pink-600 transition-colors">
                <Camera size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="p-8 pt-16">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Seu Nome</label>
              <div className="relative">
                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full bg-gray-50 border-gray-100 border rounded-2xl py-3.5 pl-12 pr-4 text-black font-medium focus:outline-none focus:ring-2 focus:ring-opacity-20 transition-all`}
                  style={{'--tw-ring-color': theme.secondary} as any}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">E-mail (Não alterável)</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                <input
                  type="email"
                  disabled
                  value={user.email}
                  className="w-full bg-gray-100 border-gray-100 border rounded-2xl py-3.5 pl-12 pr-4 text-gray-400 cursor-not-allowed"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Identidade de Gênero</label>
              <div className="flex gap-2">
                {(['feminino', 'masculino', 'outro'] as Gender[]).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGender(g)}
                    className={`flex-1 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border ${
                      gender === g 
                        ? `${theme.primary} text-white border-transparent shadow-md` 
                        : 'bg-white text-gray-400 border-gray-100 hover:bg-gray-50'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={isSaving}
                className={`w-full ${theme.primary} text-white font-bold py-4 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed`}
              >
                {isSaving ? (
                  <Loader2 size={24} className="animate-spin" />
                ) : isSaved ? (
                  <>
                    <Check size={20} />
                    Informações Salvas!
                  </>
                ) : (
                  'Salvar Alterações'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
