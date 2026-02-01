import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: number;
  email: string;
  name: string;
  avatar?: string; 
}

interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  
  theme: 'light' | 'dark';
  language: 'ua' | 'en';

  login: (token: string, user: User) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
  toggleTheme: () => void;
  setLanguage: (lang: 'ua' | 'en') => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      isAuthenticated: false,
      theme: 'dark', 
      language: 'ua',

      login: (token, user) => set({ token, user, isAuthenticated: true }),
      logout: () => set({ token: null, user: null, isAuthenticated: false }),
      
      updateUser: (updatedData) => set((state) => ({
        user: state.user ? { ...state.user, ...updatedData } : null
      })),

      toggleTheme: () => set((state) => ({ 
        theme: state.theme === 'light' ? 'dark' : 'light' 
      })),
      
      setLanguage: (lang) => set({ language: lang }),
    }),
    { name: 'auth-storage' }
  )
);