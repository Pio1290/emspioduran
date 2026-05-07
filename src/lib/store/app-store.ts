import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Language } from '@/lib/i18n/types';

export type Page = 'home' | 'assessment' | 'scenarios' | 'acronyms' | 'radio' | 'progress' | 'settings' | 'daily-challenge' | 'bookmarks' | 'achievements' | 'study-review' | 'practice-exam' | 'procedures' | 'study-stats' | 'leaderboard' | 'study-timer' | 'drug-reference' | 'procedure-simulation' | 'ems-calculator' | 'case-studies' | 'study-planner';

export type AssessmentMode = 'practice' | 'timed' | 'review';

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export interface FocusInfo {
  isFocus: boolean;
  summary: string;
  categories: { category: string; count: number; accuracy: number }[];
}

interface AppState {
  // Navigation
  currentPage: Page;
  setCurrentPage: (page: Page) => void;

  // Assessment state
  assessmentMode: AssessmentMode;
  selectedCategories: string[];
  selectedDifficulty: string[];
  setAssessmentMode: (mode: AssessmentMode) => void;
  toggleCategory: (category: string) => void;
  toggleDifficulty: (difficulty: string) => void;

  // Focus mode
  focusInfo: FocusInfo;
  setFocusInfo: (info: FocusInfo) => void;

  // UI state
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  // PWA install
  installPromptEvent: BeforeInstallPromptEvent | null;
  setInstallPromptEvent: (event: BeforeInstallPromptEvent | null) => void;
  isInstalled: boolean;
  setIsInstalled: (installed: boolean) => void;

  // Online status
  isOnline: boolean;
  setIsOnline: (online: boolean) => void;

  // Onboarding
  hasCompletedOnboarding: boolean;
  setHasCompletedOnboarding: (completed: boolean) => void;

  // Language
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // Navigation
      currentPage: 'home' as Page,
      setCurrentPage: (page) => set({ currentPage: page }),

      // Assessment state
      assessmentMode: 'practice' as AssessmentMode,
      selectedCategories: [] as string[],
      selectedDifficulty: [] as string[],
      setAssessmentMode: (mode) => set({ assessmentMode: mode }),
      toggleCategory: (category) =>
        set((state) => ({
          selectedCategories: state.selectedCategories.includes(category)
            ? state.selectedCategories.filter((c) => c !== category)
            : [...state.selectedCategories, category],
        })),
      toggleDifficulty: (difficulty) =>
        set((state) => ({
          selectedDifficulty: state.selectedDifficulty.includes(difficulty)
            ? state.selectedDifficulty.filter((d) => d !== difficulty)
            : [...state.selectedDifficulty, difficulty],
        })),

      // Focus mode
      focusInfo: { isFocus: false, summary: '', categories: [] },
      setFocusInfo: (info) => set({ focusInfo: info }),

      // UI state
      sidebarOpen: false,
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      searchQuery: '',
      setSearchQuery: (query) => set({ searchQuery: query }),

      // PWA install
      installPromptEvent: null,
      setInstallPromptEvent: (event) => set({ installPromptEvent: event }),
      isInstalled: false,
      setIsInstalled: (installed) => set({ isInstalled: installed }),

      // Online status
      isOnline: true,
      setIsOnline: (online) => set({ isOnline: online }),

      // Onboarding
      hasCompletedOnboarding: false,
      setHasCompletedOnboarding: (completed) => set({ hasCompletedOnboarding: completed }),

      // Language
      language: 'en' as Language,
      setLanguage: (lang) => set({ language: lang }),
    }),
    {
      name: 'ems-app-settings',
      partialize: (state) => ({
        hasCompletedOnboarding: state.hasCompletedOnboarding,
        language: state.language,
      }),
    }
  )
);
