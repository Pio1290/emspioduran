import { create } from 'zustand';

export interface ScenarioChoice {
  text: string;
  nextStepId: string | null;
  isCorrect: boolean;
  feedback: string;
}

export interface ChoiceMade {
  stepId: string;
  choiceIndex: number;
  isCorrect: boolean;
  feedback: string;
}

export interface ScenarioSession {
  scenarioId: string;
  currentStepId: string;
  visitedSteps: string[];
  choicesMade: ChoiceMade[];
  isComplete: boolean;
  startTime: number;
}

interface ScenarioStore {
  session: ScenarioSession | null;
  startScenario: (scenarioId: string, initialStepId: string) => void;
  makeChoice: (choiceIndex: number, choices: ScenarioChoice[]) => void;
  resetScenario: () => void;
  getScore: () => { correct: number; total: number; percentage: number };
}

export const useScenarioStore = create<ScenarioStore>()((set, get) => ({
  session: null,

  startScenario: (scenarioId, initialStepId) =>
    set({
      session: {
        scenarioId,
        currentStepId: initialStepId,
        visitedSteps: [initialStepId],
        choicesMade: [],
        isComplete: false,
        startTime: Date.now(),
      },
    }),

  makeChoice: (choiceIndex, choices) =>
    set((state) => {
      if (!state.session) return state;

      const choice = choices[choiceIndex];
      if (!choice) return state;

      const choiceMade: ChoiceMade = {
        stepId: state.session.currentStepId,
        choiceIndex,
        isCorrect: choice.isCorrect,
        feedback: choice.feedback,
      };

      const isComplete = choice.nextStepId === null;
      const newVisitedSteps = choice.nextStepId
        ? [...state.session.visitedSteps, choice.nextStepId]
        : state.session.visitedSteps;

      return {
        session: {
          ...state.session,
          currentStepId: choice.nextStepId ?? state.session.currentStepId,
          visitedSteps: newVisitedSteps,
          choicesMade: [...state.session.choicesMade, choiceMade],
          isComplete,
        },
      };
    }),

  resetScenario: () => set({ session: null }),

  getScore: () => {
    const state = get();
    if (!state.session) return { correct: 0, total: 0, percentage: 0 };

    const { choicesMade } = state.session;
    const total = choicesMade.length;
    const correct = choicesMade.filter((c) => c.isCorrect).length;
    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

    return { correct, total, percentage };
  },
}));
