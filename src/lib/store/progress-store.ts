import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface QuestionAttempt {
  questionId: string;
  selectedAnswer: number;
  isCorrect: boolean;
  timestamp: number;
}

export interface ScenarioAttempt {
  scenarioId: string;
  completedSteps: string[];
  correctChoices: number;
  totalChoices: number;
  completedAt: number;
}

export interface ExamHistoryEntry {
  id: string;
  date: number;
  totalQuestions: number;
  correctAnswers: number;
  score: number;
  passed: boolean;
  timeTakenSeconds: number;
  categoryBreakdown: Record<string, { total: number; correct: number }>;
}

interface ProgressState {
  // Question attempts
  questionAttempts: QuestionAttempt[];
  addQuestionAttempt: (attempt: QuestionAttempt) => void;

  // Scenario attempts
  scenarioAttempts: ScenarioAttempt[];
  addScenarioAttempt: (attempt: ScenarioAttempt) => void;

  // Stats
  totalQuestionsAnswered: number;
  correctAnswers: number;
  streakDays: number;
  lastStudyDate: string | null;

  // Bookmarks
  bookmarkedQuestionIds: string[];
  toggleBookmark: (questionId: string) => void;

  // Study time
  totalStudyTimeSeconds: number;
  addStudyTime: (seconds: number) => void;

  // Quick Quiz stats
  quickQuizCorrect: number;
  quickQuizTotal: number;
  quickQuizStreak: number;
  addQuickQuizResult: (isCorrect: boolean) => void;

  // Exam history
  examHistory: ExamHistoryEntry[];
  addExamHistory: (entry: ExamHistoryEntry) => void;

  // Reset
  resetProgress: () => void;

  // Computed helpers
  getCategoryStats: (category: string) => { total: number; correct: number; percentage: number };
  getOverallPercentage: () => number;
  getQuestionsByCategory: () => Record<string, { total: number; correct: number }>;
}

const initialState = {
  questionAttempts: [] as QuestionAttempt[],
  scenarioAttempts: [] as ScenarioAttempt[],
  totalQuestionsAnswered: 0,
  correctAnswers: 0,
  streakDays: 0,
  lastStudyDate: null as string | null,
  bookmarkedQuestionIds: [] as string[],
  totalStudyTimeSeconds: 0,
  quickQuizCorrect: 0,
  quickQuizTotal: 0,
  quickQuizStreak: 0,
  examHistory: [] as ExamHistoryEntry[],
};

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      ...initialState,

      // Question attempts
      addQuestionAttempt: (attempt) =>
        set((state) => {
          const today = new Date().toISOString().split('T')[0];
          const lastDate = state.lastStudyDate;
          let streakDays = state.streakDays;

          if (lastDate !== today) {
            if (lastDate) {
              const lastDateObj = new Date(lastDate);
              const todayObj = new Date(today);
              const diffDays = Math.floor(
                (todayObj.getTime() - lastDateObj.getTime()) / (1000 * 60 * 60 * 24)
              );
              if (diffDays === 1) {
                streakDays += 1;
              } else if (diffDays > 1) {
                streakDays = 1;
              }
            } else {
              streakDays = 1;
            }
          }

          return {
            questionAttempts: [...state.questionAttempts, attempt],
            totalQuestionsAnswered: state.totalQuestionsAnswered + 1,
            correctAnswers: state.correctAnswers + (attempt.isCorrect ? 1 : 0),
            streakDays,
            lastStudyDate: today,
          };
        }),

      // Scenario attempts
      addScenarioAttempt: (attempt) =>
        set((state) => ({
          scenarioAttempts: [...state.scenarioAttempts, attempt],
        })),

      // Bookmarks
      toggleBookmark: (questionId) =>
        set((state) => ({
          bookmarkedQuestionIds: state.bookmarkedQuestionIds.includes(questionId)
            ? state.bookmarkedQuestionIds.filter((id) => id !== questionId)
            : [...state.bookmarkedQuestionIds, questionId],
        })),

      // Study time
      addStudyTime: (seconds) =>
        set((state) => ({
          totalStudyTimeSeconds: state.totalStudyTimeSeconds + seconds,
        })),

      // Quick Quiz
      addQuickQuizResult: (isCorrect) =>
        set((state) => ({
          quickQuizTotal: state.quickQuizTotal + 1,
          quickQuizCorrect: state.quickQuizCorrect + (isCorrect ? 1 : 0),
          quickQuizStreak: isCorrect ? state.quickQuizStreak + 1 : 0,
        })),

      // Exam history
      addExamHistory: (entry) =>
        set((state) => ({
          examHistory: [...state.examHistory, entry],
        })),

      // Reset
      resetProgress: () => set({ ...initialState }),

      // Computed helpers
      getCategoryStats: (category) => {
        const state = get();
        const categoryAttempts = state.questionAttempts.filter(
          (a) => a.questionId.startsWith(`${category}-`)
        );
        const total = categoryAttempts.length;
        const correct = categoryAttempts.filter((a) => a.isCorrect).length;
        const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
        return { total, correct, percentage };
      },

      getOverallPercentage: () => {
        const state = get();
        if (state.totalQuestionsAnswered === 0) return 0;
        return Math.round((state.correctAnswers / state.totalQuestionsAnswered) * 100);
      },

      getQuestionsByCategory: () => {
        const state = get();
        const categories: Record<string, { total: number; correct: number }> = {};
        for (const attempt of state.questionAttempts) {
          const category = attempt.questionId.split('-')[0];
          if (!categories[category]) {
            categories[category] = { total: 0, correct: 0 };
          }
          categories[category].total += 1;
          if (attempt.isCorrect) {
            categories[category].correct += 1;
          }
        }
        return categories;
      },
    }),
    {
      name: 'ems-progress',
    }
  )
);
