import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface DailyChallengeData {
  date: string; // "2024-01-15"
  score: number;
  totalQuestions: number;
  timeSeconds: number;
  stars: number;
}

interface DailyChallengeState {
  completedChallenges: DailyChallengeData[];
  currentStreak: number;
  bestStreak: number;
  addCompletedChallenge: (data: DailyChallengeData) => void;
  isTodayCompleted: () => boolean;
  getTodayChallenge: () => DailyChallengeData | null;
}

function getTodayString(): string {
  return new Date().toISOString().split('T')[0];
}

function getYesterdayString(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split('T')[0];
}

export const useDailyChallengeStore = create<DailyChallengeState>()(
  persist(
    (set, get) => ({
      completedChallenges: [],
      currentStreak: 0,
      bestStreak: 0,

      addCompletedChallenge: (data) =>
        set((state) => {
          const today = getTodayString();
          const yesterday = getYesterdayString();

          // Avoid duplicate for same day
          const existing = state.completedChallenges.find((c) => c.date === data.date);
          if (existing) return state;

          const updatedChallenges = [...state.completedChallenges, data];

          // Calculate streak
          let currentStreak = state.currentStreak;
          if (data.date === today) {
            const yesterdayCompleted = state.completedChallenges.some(
              (c) => c.date === yesterday
            );
            if (yesterdayCompleted || state.currentStreak === 0) {
              currentStreak = state.currentStreak + 1;
            } else {
              currentStreak = 1;
            }
          }

          const bestStreak = Math.max(state.bestStreak, currentStreak);

          return {
            completedChallenges: updatedChallenges,
            currentStreak,
            bestStreak,
          };
        }),

      isTodayCompleted: () => {
        const today = getTodayString();
        return get().completedChallenges.some((c) => c.date === today);
      },

      getTodayChallenge: () => {
        const today = getTodayString();
        return get().completedChallenges.find((c) => c.date === today) ?? null;
      },
    }),
    {
      name: 'ems-daily-challenge',
    }
  )
);
