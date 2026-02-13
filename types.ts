
export type Gender = 'feminino' | 'masculino' | 'outro';

export interface User {
  name: string;
  email: string;
  gender: Gender;
  isPremium?: boolean;
}

export interface RunningRoute {
  id: string;
  name: string;
  description: string;
  distance: string;
  image: string;
  recommendedHours: string;
  hasPolicing: boolean;
  howToGetThere: string;
  safetyScore: number;
  city: string;
  state: string;
  location?: string;
  coords?: {
    lat: number;
    lng: number;
  };
}

export type AppScreen = 'landing' | 'login' | 'register' | 'dashboard' | 'route-detail' | 'profile' | 'pricing';

export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  bgLight: string;
  textPrimary: string;
}
