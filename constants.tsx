
import { RunningRoute, Gender, ThemeColors } from './types';

export const DEFAULT_ROUTE_IMAGE = 'https://images.unsplash.com/photo-1461896756913-c48eeff6f11d?auto=format&fit=crop&q=60&w=1200';
export const DEFAULT_AVATAR_IMAGE = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=60&w=200';

export const MOCK_ROUTES: RunningRoute[] = [
  {
    id: '1',
    name: 'Parque das Dunas (Bosque dos Namorados)',
    description: 'O pulmão de Natal. Oferece trilhas pavimentadas e de terra sob a sombra de árvores nativas. Ambiente extremamente seguro e familiar.',
    distance: '2km / 4km',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1200',
    recommendedHours: '05:00 - 18:00',
    hasPolicing: true,
    howToGetThere: 'Acesso pela Av. Alexandrino de Alencar, no Tirol.',
    safetyScore: 4.9,
    city: 'Natal',
    state: 'RN',
    coords: { lat: -5.8118, lng: -35.1932 }
  },
  {
    id: '2',
    name: 'Via Costeira',
    description: 'Uma das rotas mais cênicas do Brasil. Corra entre o mar e o Parque das Dunas. Rota longa e plana.',
    distance: '8km',
    image: 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&q=80&w=1200',
    recommendedHours: '05:00 - 08:00 / 16:30 - 19:00',
    hasPolicing: true,
    howToGetThere: 'Avenida Senador Dinarte Mariz.',
    safetyScore: 4.2,
    city: 'Natal',
    state: 'RN',
    coords: { lat: -5.8450, lng: -35.1850 }
  },
  {
    id: '3',
    name: 'Calçadão de Ponta Negra',
    description: 'Corra com a vista do Morro do Careca. Piso de pedra portuguesa, ideal para o início da manhã.',
    distance: '4km',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1200',
    recommendedHours: '05:00 - 07:30 / 17:00 - 21:00',
    hasPolicing: true,
    howToGetThere: 'Orla de Ponta Negra.',
    safetyScore: 4.0,
    city: 'Natal',
    state: 'RN',
    coords: { lat: -5.8850, lng: -35.1740 }
  },
  {
    id: '4',
    name: 'Beira Mar de Fortaleza',
    description: 'O calçadão mais famoso do Ceará. Excelente iluminação e movimentação constante de esportistas.',
    distance: '5km',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=1200',
    recommendedHours: '05:00 - 22:00',
    hasPolicing: true,
    howToGetThere: 'Avenida Beira Mar, Meireles.',
    safetyScore: 4.5,
    city: 'Fortaleza',
    state: 'CE',
    coords: { lat: -3.7258, lng: -38.4897 }
  },
  {
    id: '5',
    name: 'Parque do Cocó',
    description: 'Trilhas naturais densas no coração de Fortaleza. Ideal para trail running urbano.',
    distance: '2km / 5km',
    image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=1200',
    recommendedHours: '06:00 - 17:30',
    hasPolicing: true,
    howToGetThere: 'Entrada pela Av. Padre Antônio Tomás.',
    safetyScore: 4.3,
    city: 'Fortaleza',
    state: 'CE',
    coords: { lat: -3.7505, lng: -38.4842 }
  },
  {
    id: '6',
    name: 'Busto de Tamandaré / Cabo Branco',
    description: 'Orla arborizada e interditada para carros nas primeiras horas do dia. O nascer do sol mais oriental das Américas.',
    distance: '6km',
    image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&q=80&w=1200',
    recommendedHours: '04:30 - 08:00 / 17:00 - 21:00',
    hasPolicing: true,
    howToGetThere: 'Av. Cabo Branco, João Pessoa.',
    safetyScore: 4.8,
    city: 'João Pessoa',
    state: 'PB',
    coords: { lat: -7.1189, lng: -34.8231 }
  }
];

export const getThemeByGender = (gender: Gender): ThemeColors => {
  switch (gender) {
    case 'masculino':
      return {
        primary: 'bg-blue-600',
        secondary: 'text-blue-600',
        accent: 'border-blue-200',
        bgLight: 'bg-blue-50',
        textPrimary: 'text-blue-900',
      };
    case 'outro':
      return {
        primary: 'bg-emerald-600',
        secondary: 'text-emerald-600',
        accent: 'border-emerald-200',
        bgLight: 'bg-emerald-50',
        textPrimary: 'text-emerald-900',
      };
    case 'feminino':
    default:
      return {
        primary: 'bg-pink-600',
        secondary: 'text-pink-600',
        accent: 'border-pink-200',
        bgLight: 'bg-pink-50',
        textPrimary: 'text-pink-900',
      };
  }
};
