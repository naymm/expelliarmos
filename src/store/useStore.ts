import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, mockUsers } from '@/data/mockData';

interface OnboardingData {
  email: string;
  password: string;
  trialActivated: boolean;
  selectedPlan: string | null;
  profile: {
    name: string;
    profession: string;
    bio: string;
    location: string;
    avatar: string;
    skills: string[];
    interests: string[];
    goals: string[];
  };
}

interface AppState {
  isAuthenticated: boolean;
  currentUser: User | null;
  onboardingStep: number;
  onboardingData: OnboardingData;
  connections: string[];
  darkMode: boolean;
  selectedPillar: string | null;
  
  // Actions
  setOnboardingStep: (step: number) => void;
  updateOnboardingData: (data: Partial<OnboardingData>) => void;
  updateProfile: (data: Partial<OnboardingData['profile']>) => void;
  completeOnboarding: () => void;
  addConnection: (userId: string) => void;
  removeConnection: (userId: string) => void;
  toggleDarkMode: () => void;
  setSelectedPillar: (pillar: string | null) => void;
  logout: () => void;
}

const initialOnboardingData: OnboardingData = {
  email: '',
  password: '',
  trialActivated: false,
  selectedPlan: null,
  profile: {
    name: '',
    profession: '',
    bio: '',
    location: '',
    avatar: '',
    skills: [],
    interests: [],
    goals: []
  }
};

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      currentUser: null,
      onboardingStep: 1,
      onboardingData: initialOnboardingData,
      connections: [],
      darkMode: false,
      selectedPillar: null,

      setOnboardingStep: (step) => set({ onboardingStep: step }),

      updateOnboardingData: (data) =>
        set((state) => ({
          onboardingData: { ...state.onboardingData, ...data }
        })),

      updateProfile: (data) =>
        set((state) => ({
          onboardingData: {
            ...state.onboardingData,
            profile: { ...state.onboardingData.profile, ...data }
          }
        })),

      completeOnboarding: () =>
        set((state) => {
          const newUser: User = {
            id: 'current-user',
            email: state.onboardingData.email,
            name: state.onboardingData.profile.name || 'Novo Usuário',
            avatar: state.onboardingData.profile.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
            profession: state.onboardingData.profile.profession || 'Profissional',
            bio: state.onboardingData.profile.bio || '',
            location: state.onboardingData.profile.location || 'Angola',
            skills: state.onboardingData.profile.skills,
            interests: state.onboardingData.profile.interests,
            pillars: [],
            connections: 0,
            projects: 0
          };

          return {
            isAuthenticated: true,
            currentUser: newUser,
            onboardingStep: 5
          };
        }),

      addConnection: (userId) =>
        set((state) => ({
          connections: [...state.connections, userId]
        })),

      removeConnection: (userId) =>
        set((state) => ({
          connections: state.connections.filter((id) => id !== userId)
        })),

      toggleDarkMode: () =>
        set((state) => {
          const newDarkMode = !state.darkMode;
          if (newDarkMode) {
            document.documentElement.classList.add('dark');
          } else {
            document.documentElement.classList.remove('dark');
          }
          return { darkMode: newDarkMode };
        }),

      setSelectedPillar: (pillar) => set({ selectedPillar: pillar }),

      logout: () =>
        set({
          isAuthenticated: false,
          currentUser: null,
          onboardingStep: 1,
          onboardingData: initialOnboardingData,
          connections: []
        })
    }),
    {
      name: 'espelharmos-storage'
    }
  )
);
