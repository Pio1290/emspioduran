'use client';

import { useState, useEffect } from 'react';
import {
  Activity,
  Play,
  CheckCircle2,
  XCircle,
  AlertCircle,
  RotateCcw,
  ArrowLeft,
  ChevronRight,
  Star,
  BookOpen,
  Lightbulb,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useAppStore } from '@/lib/store/app-store';
import { useScenarioStore, type ScenarioChoice } from '@/lib/store/scenario-store';
import { useProgressStore } from '@/lib/store/progress-store';
import { scenarios, scenarioCategories } from '@/lib/data';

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
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Activity className="h-6 w-6 text-red-500" />
          Pre-Hospital Scenarios
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Practice your decision-making with interactive EMS scenarios
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant={selectedCategory === null ? 'default' : 'outline'}
          size="sm"
          onClick={() => setSelectedCategory(null)}
          className={selectedCategory === null ? 'bg-teal-600 hover:bg-teal-700 text-white' : ''}
        >
          All
        </Button>
        {scenarioCategories.map((cat) => (
          <Button
            key={cat}
            variant={selectedCategory === cat ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedCategory(cat)}
            className={selectedCategory === cat ? 'bg-teal-600 hover:bg-teal-700 text-white' : ''}
          >
            {cat}
          </Button>
        ))}
      </div>

      {/* Scenario Cards */}
      <div className="space-y-3">
        {filteredScenarios.map((scenario) => {
          const stepCount = Object.keys(scenario.steps).length;
          return (
            <Card
              key={scenario.id}
              className="overflow-hidden hover:shadow-md transition-all"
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
                      <Badge variant="outline" className="text-xs">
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
                    className="bg-teal-600 hover:bg-teal-700 text-white shrink-0 gap-1"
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
      {/* Header */}
      <div className="space-y-2">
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
        <h1 className="text-lg font-bold">{scenario.title}</h1>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs">
            {scenario.category}
          </Badge>
          <Badge variant="secondary" className="text-xs">
            Step {completedSteps} of ~{totalSteps}
          </Badge>
        </div>
        <Progress value={progressPercent} className="h-2" />
      </div>

      {/* Narrative */}
      <Card>
        <CardContent className="p-4 md:p-6">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-teal-100 dark:bg-teal-900/30 shrink-0">
              <BookOpen className="h-4 w-4 text-teal-600 dark:text-teal-400" />
            </div>
            <p className="text-sm leading-relaxed">{currentStep.narrative}</p>
          </div>
        </CardContent>
      </Card>

      {/* Choices */}
      {!feedbackState ? (
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">What would you do?</p>
          {currentStep.choices.map((choice, index) => (
            <Card
              key={index}
              className="cursor-pointer hover:shadow-md hover:border-teal-300 dark:hover:border-teal-700 transition-all active:scale-[0.98]"
              onClick={() => handleChoice(index, currentStep.choices)}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center text-teal-600 dark:text-teal-400 text-sm font-bold">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <p className="text-sm leading-relaxed pt-0.5">{choice.text}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        /* Feedback */
        <div className="space-y-3">
          {/* Selected choice feedback */}
          <Card
            className={`border-2 ${
              feedbackState.isCorrect
                ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20'
                : 'border-red-500 bg-red-50 dark:bg-red-950/20'
            }`}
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
                    {feedbackState.isCorrect ? 'Correct!' : 'Incorrect'}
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
              className="w-full bg-teal-600 hover:bg-teal-700 text-white gap-2"
            >
              Continue
              <ChevronRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              onClick={() => setShowCompletion(true)}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white gap-2"
            >
              View Results
              <Star className="h-4 w-4" />
            </Button>
          )}
        </div>
      )}

      {/* Score indicator */}
      {session.choicesMade.length > 0 && !feedbackState && (
        <div className="text-center text-xs text-muted-foreground">
          Score: {session.choicesMade.filter((c) => c.isCorrect).length}/
          {session.choicesMade.length} correct choices
        </div>
      )}
    </div>
  );
}

// ========== SCENARIO COMPLETE ==========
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
      {/* Score Card */}
      <Card className="border-0 bg-gradient-to-br from-red-500 to-rose-600 text-white">
        <CardContent className="p-6 text-center">
          <Star className="h-8 w-8 mx-auto mb-2 text-yellow-300" />
          <p className="text-sm text-red-100 mb-1">Scenario Complete</p>
          <p className="text-5xl font-bold mb-2">{score.percentage}%</p>
          <p className="text-red-100">
            {score.correct} of {score.total} correct decisions
          </p>
          <p className="text-red-200 text-sm mt-2">{getMessage(score.percentage)}</p>
        </CardContent>
      </Card>

      {/* Summary */}
      <Card>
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
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-amber-500" />
            Key Learning Points
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {scenario.keyLearningPoints.map((point, index) => (
              <li key={index} className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                <span className="text-muted-foreground">{point}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack} className="flex-1 gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Scenarios
        </Button>
        <Button
          onClick={onRetry}
          className="flex-1 bg-teal-600 hover:bg-teal-700 text-white gap-2"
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
