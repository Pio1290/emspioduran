import { create } from 'zustand';

export interface AssessmentQuestion {
  id: string;
  type: string;
  category: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface AssessmentSession {
  questions: AssessmentQuestion[];
  currentIndex: number;
  answers: Record<number, number>;
  isComplete: boolean;
  startTime: number;
  timeRemaining: number | null;
  showExplanation: boolean;
}

interface AssessmentStore {
  session: AssessmentSession | null;
  startSession: (
    questions: AssessmentQuestion[],
    mode: 'practice' | 'timed' | 'review',
    timeLimit?: number
  ) => void;
  answerQuestion: (questionIndex: number, answerIndex: number) => void;
  nextQuestion: () => void;
  previousQuestion: () => void;
  goToQuestion: (index: number) => void;
  toggleExplanation: () => void;
  endSession: () => void;
  resetSession: () => void;
  getCurrentScore: () => { correct: number; total: number; percentage: number };
}

export const useAssessmentStore = create<AssessmentStore>()((set, get) => ({
  session: null,

  startSession: (questions, mode, timeLimit) => {
    const timeRemaining =
      mode === 'timed' && timeLimit ? timeLimit * 60 : null;
    set({
      session: {
        questions,
        currentIndex: 0,
        answers: {},
        isComplete: false,
        startTime: Date.now(),
        timeRemaining,
        showExplanation: false,
      },
    });
  },

  answerQuestion: (questionIndex, answerIndex) =>
    set((state) => {
      if (!state.session) return state;
      return {
        session: {
          ...state.session,
          answers: {
            ...state.session.answers,
            [questionIndex]: answerIndex,
          },
        },
      };
    }),

  nextQuestion: () =>
    set((state) => {
      if (!state.session) return state;
      const nextIndex = state.session.currentIndex + 1;
      if (nextIndex >= state.session.questions.length) {
        return {
          session: {
            ...state.session,
            isComplete: true,
            showExplanation: false,
          },
        };
      }
      return {
        session: {
          ...state.session,
          currentIndex: nextIndex,
          showExplanation: false,
        },
      };
    }),

  previousQuestion: () =>
    set((state) => {
      if (!state.session) return state;
      const prevIndex = Math.max(0, state.session.currentIndex - 1);
      return {
        session: {
          ...state.session,
          currentIndex: prevIndex,
          showExplanation: false,
        },
      };
    }),

  goToQuestion: (index) =>
    set((state) => {
      if (!state.session) return state;
      if (index < 0 || index >= state.session.questions.length) return state;
      return {
        session: {
          ...state.session,
          currentIndex: index,
          showExplanation: false,
        },
      };
    }),

  toggleExplanation: () =>
    set((state) => {
      if (!state.session) return state;
      return {
        session: {
          ...state.session,
          showExplanation: !state.session.showExplanation,
        },
      };
    }),

  endSession: () =>
    set((state) => {
      if (!state.session) return state;
      return {
        session: {
          ...state.session,
          isComplete: true,
        },
      };
    }),

  resetSession: () => set({ session: null }),

  getCurrentScore: () => {
    const state = get();
    if (!state.session) return { correct: 0, total: 0, percentage: 0 };

    const { questions, answers } = state.session;
    let correct = 0;
    const answeredCount = Object.keys(answers).length;

    for (const [indexStr, answerIndex] of Object.entries(answers)) {
      const index = parseInt(indexStr, 10);
      if (questions[index] && answerIndex === questions[index].correctAnswer) {
        correct += 1;
      }
    }

    const percentage =
      answeredCount > 0 ? Math.round((correct / answeredCount) * 100) : 0;
    return { correct, total: answeredCount, percentage };
  },
}));
