import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string; // emoji
  condition: string; // description of how to earn
  category: 'learning' | 'consistency' | 'exploration' | 'mastery';
  unlockedAt: number | null; // timestamp when unlocked, null if locked
}

interface AchievementState {
  achievements: Achievement[];
  checkAndUnlockAchievements: (progress: {
    totalQuestions: number;
    correctAnswers: number;
    streakDays: number;
    scenariosCompleted: number;
    studyTimeSeconds: number;
    dailyStreak: number;
    perfectAssessments: number;
    categoriesAttempted: string[];
    sectionsVisited: string[];
  }) => Achievement[];
  isUnlocked: (id: string) => boolean;
  unlockedCount: () => number;
  totalCount: () => number;
  unlockExplorationAchievement: (id: string) => void;
  resetAchievements: () => void;
}

const initialAchievements: Achievement[] = [
  // Learning
  {
    id: 'first-steps',
    title: 'First Steps',
    description: 'Answer your first question',
    icon: '🎯',
    condition: 'Answer 1 question',
    category: 'learning',
    unlockedAt: null,
  },
  {
    id: 'bookworm',
    title: 'Bookworm',
    description: 'Answer 50 questions',
    icon: '📚',
    condition: 'Answer 50 questions',
    category: 'learning',
    unlockedAt: null,
  },
  {
    id: 'centurion',
    title: 'Centurion',
    description: 'Answer 100 questions',
    icon: '🏆',
    condition: 'Answer 100 questions',
    category: 'learning',
    unlockedAt: null,
  },
  {
    id: 'perfectionist',
    title: 'Perfectionist',
    description: 'Get 100% on any assessment',
    icon: '⭐',
    condition: 'Score 100% on an assessment',
    category: 'mastery',
    unlockedAt: null,
  },
  // Consistency
  {
    id: 'on-fire',
    title: 'On Fire',
    description: '3 day study streak',
    icon: '🔥',
    condition: 'Maintain a 3 day streak',
    category: 'consistency',
    unlockedAt: null,
  },
  {
    id: 'unstoppable',
    title: 'Unstoppable',
    description: '7 day study streak',
    icon: '💪',
    condition: 'Maintain a 7 day streak',
    category: 'consistency',
    unlockedAt: null,
  },
  {
    id: 'early-bird',
    title: 'Early Bird',
    description: 'Complete a daily challenge',
    icon: '🌅',
    condition: 'Complete 1 daily challenge',
    category: 'consistency',
    unlockedAt: null,
  },
  {
    id: 'dedicated',
    title: 'Dedicated',
    description: 'Study for 1 hour total',
    icon: '⏰',
    condition: 'Accumulate 1 hour of study time',
    category: 'consistency',
    unlockedAt: null,
  },
  // Exploration
  {
    id: 'ems-ready',
    title: 'EMS Ready',
    description: 'Complete a scenario',
    icon: '🚑',
    condition: 'Complete 1 scenario',
    category: 'exploration',
    unlockedAt: null,
  },
  {
    id: 'field-expert',
    title: 'Field Expert',
    description: 'Complete 5 scenarios',
    icon: '🎖️',
    condition: 'Complete 5 scenarios',
    category: 'exploration',
    unlockedAt: null,
  },
  {
    id: 'radio-pro',
    title: 'Radio Pro',
    description: 'Visit the Radio Guide',
    icon: '📡',
    condition: 'Visit the Radio section',
    category: 'exploration',
    unlockedAt: null,
  },
  {
    id: 'acronym-master',
    title: 'Acronym Master',
    description: 'Visit the Acronyms Database',
    icon: '📋',
    condition: 'Visit the Acronyms section',
    category: 'exploration',
    unlockedAt: null,
  },
  {
    id: 'home-base',
    title: 'Home Base',
    description: 'Visit all sections of the app',
    icon: '🏠',
    condition: 'Visit every section at least once',
    category: 'exploration',
    unlockedAt: null,
  },
  // Mastery
  {
    id: 'scholar',
    title: 'Scholar',
    description: 'Score 80%+ on 10 assessments',
    icon: '🏅',
    condition: 'Get 80% or higher on 10 assessments',
    category: 'mastery',
    unlockedAt: null,
  },
  {
    id: 'all-rounder',
    title: 'All-Rounder',
    description: 'Answer questions from all categories',
    icon: '🎪',
    condition: 'Attempt questions in every category',
    category: 'mastery',
    unlockedAt: null,
  },
];

export const useAchievementStore = create<AchievementState>()(
  persist(
    (set, get) => ({
      achievements: initialAchievements,

      checkAndUnlockAchievements: (progress) => {
        const state = get();
        const now = Date.now();
        const newlyUnlocked: Achievement[] = [];
        const allSections = [
          'home',
          'assessment',
          'scenarios',
          'acronyms',
          'radio',
          'progress',
          'settings',
          'daily-challenge',
          'bookmarks',
          'achievements',
        ];

        const conditions: Record<string, boolean> = {
          'first-steps': progress.totalQuestions >= 1,
          bookworm: progress.totalQuestions >= 50,
          centurion: progress.totalQuestions >= 100,
          perfectionist: progress.perfectAssessments >= 1,
          'on-fire': progress.streakDays >= 3,
          unstoppable: progress.streakDays >= 7,
          'early-bird': progress.dailyStreak >= 1,
          dedicated: progress.studyTimeSeconds >= 3600,
          'ems-ready': progress.scenariosCompleted >= 1,
          'field-expert': progress.scenariosCompleted >= 5,
          'radio-pro': progress.sectionsVisited.includes('radio'),
          'acronym-master': progress.sectionsVisited.includes('acronyms'),
          'home-base': allSections.every((s) => progress.sectionsVisited.includes(s)),
          scholar: progress.perfectAssessments >= 10,
          'all-rounder': progress.categoriesAttempted.length >= 10,
        };

        const updatedAchievements = state.achievements.map((a) => {
          if (a.unlockedAt !== null) return a;
          if (conditions[a.id]) {
            newlyUnlocked.push({ ...a, unlockedAt: now });
            return { ...a, unlockedAt: now };
          }
          return a;
        });

        if (newlyUnlocked.length > 0) {
          set({ achievements: updatedAchievements });
        }

        return newlyUnlocked;
      },

      isUnlocked: (id) => {
        return get().achievements.find((a) => a.id === id)?.unlockedAt !== null;
      },

      unlockedCount: () => {
        return get().achievements.filter((a) => a.unlockedAt !== null).length;
      },

      totalCount: () => {
        return get().achievements.length;
      },

      unlockExplorationAchievement: (id) => {
        set((state) => {
          const achievement = state.achievements.find((a) => a.id === id);
          if (!achievement || achievement.unlockedAt !== null) return state;
          const now = Date.now();
          return {
            achievements: state.achievements.map((a) =>
              a.id === id ? { ...a, unlockedAt: now } : a
            ),
          };
        });
      },

      resetAchievements: () => {
        set({
          achievements: initialAchievements.map((a) => ({ ...a, unlockedAt: null })),
        });
      },
    }),
    {
      name: 'ems-achievements',
    }
  )
);
