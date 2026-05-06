'use client';

import { useState } from 'react';
import {
  Activity,
  Play,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowLeft,
  ChevronRight,
  Star,
  BookOpen,
  Lightbulb,
  Award,
  HeartPulse,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useAppStore } from '@/lib/store/app-store';
import { useScenarioStore, type ScenarioChoice } from '@/lib/store/scenario-store';
import { useProgressStore } from '@/lib/store/progress-store';
import { scenarios, scenarioCategories } from '@/lib/data';

const categoryBorderColors: Record<string, string> = {
  'Trauma': 'border-l-red-500',
  'Medical': 'border-l-teal-500',
  'Cardiac': 'border-l-rose-500',
  'Respiratory': 'border-l-sky-500',
  'Environmental': 'border-l-amber-500',
  'Obstetric': 'border-l-pink-500',
  'Pediatric': 'border-l-violet-500',
  'Geriatric': 'border-l-orange-500',
};

const categoryDotColors: Record<string, string> = {
  'Trauma': 'bg-red-500',
  'Medical': 'bg-teal-500',
  'Cardiac': 'bg-rose-500',
  'Respiratory': 'bg-sky-500',
  'Environmental': 'bg-amber-500',
  'Obstetric': 'bg-pink-500',
  'Pediatric': 'bg-violet-500',
  'Geriatric': 'bg-orange-500',
};

// ========== SCENARIO LIST ==========
function ScenarioList() {
  const { setCurrentPage } = useAppStore();
  const { startScenario } = useScenarioStore();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredScenarios = selectedCategory
    ? scenarios.filter((s) => s.category === selectedCategory)
    : scenarios;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
      case 'medium':
        return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
      case 'hard':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default:
        return '';
    }
  };

  const handleStartScenario = (scenarioId: string, initialStepId: string) => {
    startScenario(scenarioId, initialStepId);
  };

  return (
    <div className="p-4 md:p-6 max-w-3xl mx-auto space-y-6">
      <div className="animate-ems-slide-up">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Activity className="h-6 w-6 text-red-500" />
          Pre-Hospital Scenarios
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Practice your decision-making with interactive EMS scenarios
        </p>
      </div>

      {/* Category Filter - Gradient badges */}
      <div className="flex flex-wrap gap-2 animate-ems-slide-up stagger-1">
        <Button
          variant={selectedCategory === null ? 'default' : 'outline'}
          size="sm"
          onClick={() => setSelectedCategory(null)}
          className={selectedCategory === null ? 'bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white shadow-md shadow-teal-500/20' : ''}
        >
          All
        </Button>
        {scenarioCategories.map((cat) => (
          <Button
            key={cat}
            variant={selectedCategory === cat ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedCategory(cat)}
            className={selectedCategory === cat ? 'bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white shadow-md shadow-teal-500/20' : ''}
          >
            {cat}
          </Button>
        ))}
      </div>

      {/* Scenario Cards - Category-colored left borders */}
      <div className="space-y-3">
        {filteredScenarios.map((scenario, idx) => {
          const stepCount = Object.keys(scenario.steps).length;
          return (
            <Card
              key={scenario.id}
              className={`overflow-hidden hover:shadow-lg transition-all duration-300 border-l-4 ${categoryBorderColors[scenario.category] || 'border-l-teal-500'} animate-ems-slide-in-left stagger-${Math.min(idx + 1, 6)}`}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h3 className="font-semibold text-sm">{scenario.title}</h3>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                      {scenario.description}
                    </p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="outline" className={`text-xs gap-1 ${categoryDotColors[scenario.category] ? '' : ''}`}>
                        <span className={`h-2 w-2 rounded-full ${categoryDotColors[scenario.category] || 'bg-teal-500'}`} />
                        {scenario.category}
                      </Badge>
                      <Badge className={`text-xs ${getDifficultyColor(scenario.difficulty)}`}>
                        {scenario.difficulty}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {stepCount} steps
                      </Badge>
                    </div>
                  </div>
                  <Button
                    onClick={() => handleStartScenario(scenario.id, scenario.initialStepId)}
                    className="bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white shrink-0 gap-1 shadow-lg shadow-teal-500/20"
                    size="sm"
                  >
                    <Play className="h-3.5 w-3.5" />
                    Start
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

// ========== ACTIVE SCENARIO ==========
function ActiveScenario() {
  const { session, makeChoice, resetScenario, getScore } = useScenarioStore();
  const { addScenarioAttempt } = useProgressStore();
  const [feedbackState, setFeedbackState] = useState<{
    choiceIndex: number;
    isCorrect: boolean;
    feedback: string;
  } | null>(null);
  const [showCompletion, setShowCompletion] = useState(false);

  if (!session) return null;

  const scenario = scenarios.find((s) => s.id === session.scenarioId);
  if (!scenario) return null;

  const currentStep = scenario.steps[session.currentStepId];
  if (!currentStep) return null;

  const totalSteps = Object.keys(scenario.steps).length;
  const completedSteps = session.visitedSteps.length;
  const progressPercent = (completedSteps / (totalSteps + 1)) * 100;

  const handleChoice = (choiceIndex: number, choices: ScenarioChoice[]) => {
    const choice = choices[choiceIndex];
    setFeedbackState({
      choiceIndex,
      isCorrect: choice.isCorrect,
      feedback: choice.feedback,
    });
    makeChoice(choiceIndex, choices);

    // Check if complete after this choice
    if (choice.nextStepId === null) {
      // Save scenario attempt
      const score = getScore();
      addScenarioAttempt({
        scenarioId: scenario.id,
        completedSteps: session.visitedSteps,
        correctChoices: score.correct,
        totalChoices: score.total,
        completedAt: Date.now(),
      });
      // Delay showing completion to allow feedback to be read
      setTimeout(() => {
        setShowCompletion(true);
      }, 2000);
    }
  };

  const handleContinue = () => {
    setFeedbackState(null);
  };

  // Show completion screen
  if (showCompletion) {
    return (
      <ScenarioComplete
        scenario={scenario}
        onRetry={() => {
          resetScenario();
          setFeedbackState(null);
          setShowCompletion(false);
        }}
        onBack={() => {
          resetScenario();
          setFeedbackState(null);
          setShowCompletion(false);
        }}
      />
    );
  }

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto space-y-4">
      {/* Header with timeline/progress */}
      <div className="space-y-2 animate-ems-fade-in">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              resetScenario();
              setFeedbackState(null);
            }}
            className="h-8 gap-1"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </Button>
        </div>
        {/* Vital signs style header */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-950/20 dark:to-emerald-950/20 border border-teal-200/50 dark:border-teal-800/50">
          <HeartPulse className="h-4 w-4 text-teal-600 dark:text-teal-400" />
          <h1 className="text-sm font-bold text-teal-700 dark:text-teal-300">{scenario.title}</h1>
          <div className="flex-1" />
          <Badge variant="outline" className="text-xs border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-400">
            {scenario.category}
          </Badge>
        </div>
        {/* Timeline progress indicator */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {Array.from({ length: Math.min(totalSteps, 8) }).map((_, i) => (
              <div
                key={i}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i < completedSteps
                    ? 'bg-gradient-to-r from-teal-500 to-emerald-500 flex-1'
                    : i === completedSteps
                    ? 'bg-teal-300 dark:bg-teal-700 flex-1 animate-ems-pulse-glow'
                    : 'bg-muted/50 flex-1'
                }`}
                style={{ minWidth: i < completedSteps ? '24px' : '12px' }}
              />
            ))}
          </div>
          <Badge variant="secondary" className="text-xs shrink-0">
            Step {completedSteps}/{totalSteps}
          </Badge>
        </div>
      </div>

      {/* Narrative - Medical chart/paper aesthetic */}
      <Card className="border-dashed border-2 border-teal-200/60 dark:border-teal-800/60 bg-gradient-to-br from-white to-teal-50/30 dark:from-card dark:to-teal-950/10 shadow-sm animate-ems-scale-in">
        <CardContent className="p-4 md:p-6">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-teal-100 to-emerald-100 dark:from-teal-900/30 dark:to-emerald-900/30 shrink-0">
              <BookOpen className="h-4 w-4 text-teal-600 dark:text-teal-400" />
            </div>
            <div>
              <p className="text-xs font-semibold text-teal-600 dark:text-teal-400 uppercase tracking-wide mb-1">Patient Scenario</p>
              <p className="text-sm leading-relaxed">{currentStep.narrative}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Choices - Animated slide-in */}
      {!feedbackState ? (
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">What would you do?</p>
          {currentStep.choices.map((choice, index) => (
            <Card
              key={index}
              className={`cursor-pointer hover:shadow-lg hover:border-teal-300 dark:hover:border-teal-700 transition-all duration-300 active:scale-[0.98] animate-ems-slide-in-left stagger-${Math.min(index + 1, 6)}`}
              onClick={() => handleChoice(index, currentStep.choices)}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-teal-100 to-emerald-100 dark:from-teal-900/30 dark:to-emerald-900/30 flex items-center justify-center text-teal-600 dark:text-teal-400 text-sm font-bold">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <p className="text-sm leading-relaxed pt-0.5">{choice.text}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        /* Feedback - Gradient backgrounds */
        <div className="space-y-3 animate-ems-scale-in">
          {/* Selected choice feedback */}
          <Card
            className={`border-2 ${
              feedbackState.isCorrect
                ? 'border-emerald-500 bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-950/20 dark:to-green-950/20'
                : 'border-red-500 bg-gradient-to-r from-red-50 to-rose-50 dark:from-red-950/20 dark:to-rose-950/20'
            } ${!feedbackState.isCorrect ? 'animate-ems-shake' : 'animate-ems-confetti'}`}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-2">
                {feedbackState.isCorrect ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <p className={`font-semibold text-sm ${
                    feedbackState.isCorrect
                      ? 'text-emerald-700 dark:text-emerald-300'
                      : 'text-red-700 dark:text-red-300'
                  }`}>
                    {feedbackState.isCorrect ? '✓ Correct!' : '✗ Incorrect'}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                    {feedbackState.feedback}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Continue Button */}
          {!session.isComplete ? (
            <Button
              onClick={handleContinue}
              className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white gap-2 shadow-lg shadow-teal-500/20"
            >
              Continue
              <ChevronRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              onClick={() => setShowCompletion(true)}
              className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white gap-2 shadow-lg shadow-teal-500/20"
            >
              View Results
              <Star className="h-4 w-4" />
            </Button>
          )}
        </div>
      )}

      {/* Score indicator */}
      {session.choicesMade.length > 0 && !feedbackState && (
        <div className="text-center text-xs text-muted-foreground animate-ems-fade-in">
          Score: {session.choicesMade.filter((c) => c.isCorrect).length}/
          {session.choicesMade.length} correct choices
        </div>
      )}
    </div>
  );
}

// ========== SCENARIO COMPLETE - Badge/certificate aesthetic ==========
function ScenarioComplete({
  scenario,
  onRetry,
  onBack,
}: {
  scenario: (typeof scenarios)[0];
  onRetry: () => void;
  onBack: () => void;
}) {
  const { getScore } = useScenarioStore();
  const score = getScore();

  const getScoreColor = (pct: number) => {
    if (pct >= 80) return 'text-emerald-600 dark:text-emerald-400';
    if (pct >= 60) return 'text-amber-600 dark:text-amber-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getMessage = (pct: number) => {
    if (pct >= 90) return 'Outstanding clinical judgment!';
    if (pct >= 80) return 'Great decision-making skills!';
    if (pct >= 60) return 'Good effort — review the key points below.';
    return 'Keep practicing — review the material and try again.';
  };

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto space-y-6">
      {/* Certificate-style score card */}
      <Card className={`border-0 overflow-hidden relative animate-ems-scale-in ${
        score.percentage >= 80
          ? 'bg-gradient-to-br from-emerald-600 via-teal-600 to-emerald-700'
          : score.percentage >= 60
          ? 'bg-gradient-to-br from-amber-600 via-orange-600 to-amber-700'
          : 'bg-gradient-to-br from-red-600 via-rose-600 to-red-700'
      } text-white`}>
        {/* Decorative border pattern */}
        <div className="absolute inset-3 border-2 border-white/20 rounded-xl" />
        <div className="absolute inset-4 border border-white/10 rounded-xl" />
        <CardContent className="p-8 text-center relative z-10">
          <div className="mb-3">
            <Award className={`h-12 w-12 mx-auto ${score.percentage >= 80 ? 'text-yellow-300' : 'text-white/80'}`} />
          </div>
          <p className="text-sm text-white/70 mb-1 uppercase tracking-widest font-medium">Scenario Complete</p>
          <p className="text-5xl font-bold mb-2">{score.percentage}%</p>
          <p className="text-white/80">
            {score.correct} of {score.total} correct decisions
          </p>
          <p className="text-white/60 text-sm mt-2">{getMessage(score.percentage)}</p>
          {score.percentage >= 80 && (
            <div className="mt-4 flex items-center justify-center gap-1 text-yellow-300">
              {[...Array(Math.min(Math.floor(score.percentage / 20), 5))].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-yellow-300" />
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Summary */}
      <Card className="animate-ems-slide-up">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-teal-600" />
            Scenario Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {scenario.summary}
          </p>
        </CardContent>
      </Card>

      {/* Key Learning Points */}
      <Card className="animate-ems-slide-up stagger-1">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-amber-500" />
            Key Learning Points
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {scenario.keyLearningPoints.map((point, index) => (
              <li key={index} className="flex items-start gap-2 text-sm animate-ems-check-pop" style={{ animationDelay: `${index * 0.1}s` }}>
                <CheckCircle2 className="h-4 w-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                <span className="text-muted-foreground">{point}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-3 animate-ems-slide-up stagger-2">
        <Button variant="outline" onClick={onBack} className="flex-1 gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Scenarios
        </Button>
        <Button
          onClick={onRetry}
          className="flex-1 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white gap-2 shadow-lg shadow-teal-500/20"
        >
          <RotateCcw className="h-4 w-4" />
          Try Again
        </Button>
      </div>
    </div>
  );
}

// ========== MAIN COMPONENT ==========
export function PreHospitalScenarios() {
  const { session } = useScenarioStore();

  if (!session) {
    return <ScenarioList />;
  }

  if (session.isComplete) {
    const scenario = scenarios.find((s) => s.id === session.scenarioId);
    if (!scenario) return <ScenarioList />;
    return (
      <ScenarioComplete
        scenario={scenario}
        onRetry={() => {
          useScenarioStore.getState().resetScenario();
        }}
        onBack={() => {
          useScenarioStore.getState().resetScenario();
        }}
      />
    );
  }

  return <ActiveScenario />;
}
