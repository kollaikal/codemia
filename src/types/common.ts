
export interface DarkModeProps {
  toggleDarkMode: () => void;
  isDarkMode: boolean;
}

export interface Profile {
  id: string;
  username?: string;
  avatar_url?: string;
  bio?: string;
  subscription_status: 'free' | 'premium' | 'enterprise';
  created_at?: string;
  updated_at?: string;
  xp?: number; // Add XP field to track user progress
}
