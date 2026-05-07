'use client';

import { useState, useEffect, useRef } from 'react';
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
  Share2,
  Copy,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useAppStore } from '@/lib/store/app-store';
import { useScenarioStore, type ScenarioChoice } from '@/lib/store/scenario-store';
import { useProgressStore } from '@/lib/store/progress-store';
import { scenarios, scenarioCategories } from '@/lib/data';
import { useMounted } from '@/hooks/use-mounted';
import { useTranslation } from '@/lib/i18n';
import { Skeleton } from '@/components/ui/skeleton';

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

// ========== Animated number counter hook ==========
function useAnimatedCounter(target: number, duration: number = 1200) {
  const [count, setCount] = useState(0);
  const startTime = useRef<number | null>(null);

  useEffect(() => {
    startTime.current = null;
    let rafId: number;
    const animate = (timestamp: number) => {
      if (!startTime.current) startTime.current = timestamp;
      const elapsed = timestamp - startTime.current;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      }
    };
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration]);

  return count;
}

// ========== Confetti Particles ==========
function ConfettiParticles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 0.8,
    size: 4 + Math.random() * 6,
    color: ['#0d9488', '#059669', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'][Math.floor(Math.random() * 6)],
    rotation: Math.random() * 360,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-20">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute animate-ems-confetti-burst"
          style={{
            left: `${p.x}%`,
            bottom: '40%',
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
            animationDelay: `${p.delay}s`,
            transform: `rotate(${p.rotation}deg)`,
          }}
        />
      ))}
    </div>
  );
}

// ========== Score Ring SVG ==========
function ScoreRing({ percentage, size = 140 }: { percentage: number; size?: number }) {
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  const getColor = (pct: number) => {
    if (pct >= 67) return { stroke: '#059669', bg: 'rgba(5, 150, 105, 0.1)' };
    if (pct >= 34) return { stroke: '#f59e0b', bg: 'rgba(245, 158, 11, 0.1)' };
    return { stroke: '#ef4444', bg: 'rgba(239, 68, 68, 0.1)' };
  };

  const colors = getColor(percentage);
  const animatedCount = useAnimatedCounter(percentage);

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={colors.bg}
          strokeWidth="8"
        />
        {/* Progress arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={colors.stroke}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="animate-ems-score-ring"
          style={{ '--ems-ring-target': offset } as React.CSSProperties}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold" style={{ color: colors.stroke }}>
          {animatedCount}%
        </span>
        <span className="text-xs text-muted-foreground">{t.scenarios.score}</span>
      </div>
    </div>
  );
}

// ========== Star Rating ==========
function StarRating({ percentage }: { percentage: number }) {
  const stars = percentage >= 67 ? 3 : percentage >= 34 ? 2 : 1;
  return (
    <div className="flex items-center gap-1 justify-center">
      {[1, 2, 3].map((s) => (
        <Star
          key={s}
          className={`h-7 w-7 transition-all duration-300 ${
            s <= stars
              ? 'text-amber-400 fill-amber-400 drop-shadow-sm'
              : 'text-muted-foreground/30'
          }`}
          style={{ animationDelay: `${s * 0.15}s` }}
        />
      ))}
    </div>
  );
}

// ========== SCENARIO LIST ==========
function ScenarioList() {
  const { setCurrentPage } = useAppStore();
  const { startScenario } = useScenarioStore();
  const mounted = useMounted();
  const { t } = useTranslation();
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

  const getDifficultyShield = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'ems-shield-easy';
      case 'medium':
        return 'ems-shield-medium';
      case 'hard':
        return 'ems-shield-hard';
      default:
        return '';
    }
  };

  const getSeverityIndicator = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return { color: 'bg-emerald-500', label: 'Low Severity' };
      case 'medium':
        return { color: 'bg-amber-500', label: 'Moderate Severity' };
      case 'hard':
        return { color: 'bg-red-500', label: 'High Severity' };
      default:
        return { color: 'bg-slate-500', label: 'Unknown' };
    }
  };

  const handleStartScenario = (scenarioId: string, initialStepId: string) => {
    startScenario(scenarioId, initialStepId);
  };

  return (
    <div className="p-4 md:p-6 max-w-3xl mx-auto space-y-6">
      <div className="animate-ems-slide-up">
        <h1 className="text-2xl font-bold flex items-center gap-2 ems-hero-text">
          <Activity className="h-6 w-6 text-red-500" />
          {t.scenarios.title}
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          {t.scenarios.subtitle}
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
          {t.acronyms.all}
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
      {!mounted ? (
        /* Skeleton for scenario loading */
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="overflow-hidden border-l-4 border-l-teal-500">
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-48" />
                    <Skeleton className="h-3 w-full" />
                    <div className="flex gap-2">
                      <Skeleton className="h-5 w-16 rounded-md" />
                      <Skeleton className="h-5 w-12 rounded-md" />
                      <Skeleton className="h-5 w-14 rounded-md" />
                    </div>
                  </div>
                  <Skeleton className="h-9 w-16 rounded-md" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
      <div className="space-y-3 ems-card-group">
        {filteredScenarios.map((scenario, idx) => {
          const stepCount = Object.keys(scenario.steps).length;
          return (
            <Card
              key={scenario.id}
              className={`overflow-hidden hover:shadow-lg transition-all duration-300 border-l-4 ${categoryBorderColors[scenario.category] || 'border-l-teal-500'} animate-ems-slide-in-left ems-stagger-${Math.min((idx % 6) + 1, 6)} micro-hover-scale ems-card-group-item ems-card-depth ems-corner-accent`}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-sm">{scenario.title}</h3>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                      {scenario.description}
                    </p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="outline" className="text-xs gap-1">
                        <span className={`h-2 w-2 rounded-full ${categoryDotColors[scenario.category] || 'bg-teal-500'}`} />
                        {scenario.category}
                      </Badge>
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold ${getDifficultyShield(scenario.difficulty)}`}>
                        <Award className="h-3 w-3" />
                        {scenario.difficulty}
                      </span>
                      <Badge variant="secondary" className="text-xs">
                        {stepCount} steps
                      </Badge>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <span className={`h-2 w-2 rounded-full ${getSeverityIndicator(scenario.difficulty).color}`} />
                        {getSeverityIndicator(scenario.difficulty).label}
                      </span>
                    </div>
                  </div>
                  <Button
                    onClick={() => handleStartScenario(scenario.id, scenario.initialStepId)}
                    className="bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white shrink-0 gap-1 shadow-lg shadow-teal-500/20 btn-ripple ems-press-down ems-focus-ring"
                    size="sm"
                  >
                    <Play className="h-3.5 w-3.5" />
                    {t.scenarios.start}
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
      )}
    </div>
  );
}

// ========== ACTIVE SCENARIO ==========
function ActiveScenario() {
  const { session, makeChoice, resetScenario, getScore } = useScenarioStore();
  const { addScenarioAttempt } = useProgressStore();
  const { t } = useTranslation();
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
            {t.scenarios.backToScenarios}
          </Button>
        </div>
        {/* Vital signs style header */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-950/20 dark:to-emerald-950/20 border border-teal-200/50 dark:border-teal-800/50">
          <HeartPulse className="h-4 w-4 text-teal-600 dark:text-teal-400" />
          <h1 className="text-sm font-bold text-teal-700 dark:text-teal-300">{scenario.title}</h1>
          <div className="flex-1" />
          {/* Location badge */}
          <Badge variant="outline" className="text-xs border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-400 gap-1">
            <span className={`h-2 w-2 rounded-full ${categoryDotColors[scenario.category] || 'bg-teal-500'}`} />
            {scenario.category}
          </Badge>
          {/* Severity indicator */}
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold ${getDifficultyShield(scenario.difficulty)}`}>
            <Award className="h-3 w-3" />
            {scenario.difficulty}
          </span>
        </div>
        {/* Decision path breadcrumb trail */}
        <div className="flex items-center gap-1.5">
          {session.visitedSteps.map((stepId, i) => (
            <div key={stepId} className="flex items-center gap-1.5">
              <div
                className={`h-5 w-5 rounded-full flex items-center justify-center text-[9px] font-bold ems-breadcrumb-step ${
                  i < session.choicesMade.length && session.choicesMade[i]?.isCorrect
                    ? 'bg-emerald-500 text-white'
                    : i < session.choicesMade.length
                    ? 'bg-red-500 text-white'
                    : 'bg-teal-500 text-white'
                }`}
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                {i + 1}
              </div>
              {i < session.visitedSteps.length - 1 && (
                <ChevronRight className="h-3 w-3 text-muted-foreground/50" />
              )}
            </div>
          ))}
          {/* Current step indicator */}
          {!session.isComplete && (
            <div className="h-5 w-5 rounded-full flex items-center justify-center text-[9px] font-bold bg-teal-300 dark:bg-teal-700 text-white animate-ems-pulse-glow">
              {session.visitedSteps.length + 1}
            </div>
          )}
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
            {t.scenarios.nextStep.split()[0]} {completedSteps}/{totalSteps}
          </Badge>
        </div>
      </div>

      {/* Scene illustration placeholder */}
      <div className="ems-scene-illustration p-4 flex items-center gap-3 animate-ems-fade-in">
        <div className="p-3 rounded-xl bg-gradient-to-br from-teal-100 to-emerald-100 dark:from-teal-900/30 dark:to-emerald-900/30 shrink-0">
          <HeartPulse className="h-6 w-6 text-teal-600 dark:text-teal-400" />
        </div>
        <div>
          <p className="text-xs font-semibold text-teal-600 dark:text-teal-400 uppercase tracking-wide">{t.scenarios.title.split(' ')[0]}</p>
          <p className="text-sm font-medium">{scenario.title}</p>
          <p className="text-xs text-muted-foreground">{scenario.category} — {scenario.difficulty} difficulty</p>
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
              <p className="text-xs font-semibold text-teal-600 dark:text-teal-400 uppercase tracking-wide mb-1">{t.scenarios.title}</p>
              <p className="text-sm leading-relaxed">{currentStep.narrative}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Choices - Animated slide-in */}
      {!feedbackState ? (
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">{t.scenarios.subtitle}</p>
          {currentStep.choices.map((choice, index) => (
            <Card
              key={index}
              className={`cursor-pointer hover:shadow-lg hover:border-teal-300 dark:hover:border-teal-700 transition-all duration-300 active:scale-[0.98] animate-ems-slide-in-left stagger-${Math.min(index + 1, 6)} micro-hover-scale border-l-4 ${categoryBorderColors[scenario.category] || 'border-l-teal-500'}`}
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
            } ${!feedbackState.isCorrect ? 'ems-shake' : 'ems-confetti-mini'}`}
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
                    {feedbackState.isCorrect ? `✓ ${t.scenarios.correctChoice}` : `✗ ${t.scenarios.incorrectChoice}`}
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
              className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white gap-2 shadow-lg shadow-teal-500/20 btn-ripple ems-press-down ems-focus-ring"
            >
              {t.scenarios.nextStep}
              <ChevronRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              onClick={() => setShowCompletion(true)}
              className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white gap-2 shadow-lg shadow-teal-500/20 btn-ripple animate-ems-breathing-glow"
            >
              {t.scenarios.review}
              <Star className="h-4 w-4" />
            </Button>
          )}
        </div>
      )}

      {/* Score indicator */}
      {session.choicesMade.length > 0 && !feedbackState && (
        <div className="text-center text-xs text-muted-foreground animate-ems-fade-in">
          {t.scenarios.score}: {session.choicesMade.filter((c) => c.isCorrect).length}/
          {session.choicesMade.length}
        </div>
      )}
    </div>
  );
}

// ========== SCENARIO COMPLETE - Enhanced with score ring, stars, performance summary, confetti, share ==========
function ScenarioComplete({
  scenario,
  onRetry,
  onBack,
}: {
  scenario: (typeof scenarios)[0];
  onRetry: () => void;
  onBack: () => void;
}) {
  const { getScore, session } = useScenarioStore();
  const { t } = useTranslation();
  const score = getScore();
  const [copied, setCopied] = useState(false);

  // Get performance gradient class based on score
  const getGradientClass = (pct: number) => {
    if (pct >= 67) return 'from-emerald-600 via-teal-600 to-emerald-700';
    if (pct >= 34) return 'from-amber-600 via-orange-600 to-amber-700';
    return 'from-red-600 via-rose-600 to-red-700';
  };

  const getMessage = (pct: number) => {
    if (pct >= 90) return 'Outstanding clinical judgment!';
    if (pct >= 80) return 'Great decision-making skills!';
    if (pct >= 60) return 'Good effort — review the key points below.';
    return 'Keep practicing — review the material and try again.';
  };

  // Build performance summary from choices
  const performanceSteps = session?.choicesMade?.map((choice, idx) => ({
    step: idx + 1,
    isCorrect: choice.isCorrect,
  })) ?? [];

  // Share results
  const handleShare = async () => {
    const stars = score.percentage >= 67 ? 3 : score.percentage >= 34 ? 2 : 1;
    const starStr = '⭐'.repeat(stars) + '☆'.repeat(3 - stars);
    const text = `🚑 EMS NC II Scenario: ${scenario.title}\n${starStr}\nScore: ${score.percentage}% (${score.correct}/${score.total})\n\n#TESDA #EMSNcII #AssessmentReviewer`;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback - ignore
    }
  };

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto space-y-6">
      {/* Certificate-style score card with gradient background */}
      <Card className={`border-0 overflow-hidden relative animate-ems-scale-in bg-gradient-to-br ${getGradientClass(score.percentage)} text-white`}>
        {/* Confetti particles for good scores */}
        {score.percentage >= 67 && <ConfettiParticles />}

        {/* Decorative inner border pattern */}
        <div className="absolute inset-3 border-2 border-white/20 rounded-xl" />
        <div className="absolute inset-4 border border-white/10 rounded-xl" />

        <CardContent className="p-6 md:p-8 text-center relative z-10">
          {/* Score Ring */}
          <div className="flex justify-center mb-4">
            <ScoreRing percentage={score.percentage} size={140} />
          </div>

          {/* Star Rating */}
          <div className="mb-3">
            <StarRating percentage={score.percentage} />
          </div>

          <p className="text-sm text-white/70 mb-1 uppercase tracking-widest font-medium">{t.scenarios.scenarioComplete}</p>
          <p className="text-white/80">
            {score.correct} {t.scenarios.outOf} {score.total}
          </p>
          <p className="text-white/60 text-sm mt-2">{getMessage(score.percentage)}</p>

          {/* Share Results Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={handleShare}
            className="mt-4 gap-2 bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white btn-ripple"
          >
            {copied ? (
              <>
                <Copy className="h-3.5 w-3.5" />
                {t.scenarios.completed}
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5" />
                Share Results
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Performance Summary - Decision step breakdown */}
      <Card className="animate-ems-slide-up">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Activity className="h-4 w-4 text-teal-600" />
            {t.scenarios.feedback}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {performanceSteps.map((step, idx) => (
              <div
                key={idx}
                className={`flex items-center gap-3 p-2 rounded-lg animate-ems-slide-in-left ${
                  step.isCorrect
                    ? 'bg-emerald-50 dark:bg-emerald-950/20'
                    : 'bg-red-50 dark:bg-red-950/20'
                }`}
                style={{ animationDelay: `${idx * 0.08}s` }}
              >
                {step.isCorrect ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-600 dark:text-red-400 shrink-0" />
                )}
                <span className="text-sm font-medium">{t.scenarios.nextStep.split()[0]} {step.step}</span>
                <span className={`text-xs ml-auto ${step.isCorrect ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                  {step.isCorrect ? t.scenarios.correctChoice : t.scenarios.incorrectChoice}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      <Card className="animate-ems-slide-up stagger-1">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-teal-600" />
            {t.scenarios.review}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {scenario.summary}
          </p>
        </CardContent>
      </Card>

      {/* Key Learning Points */}
      <Card className="animate-ems-slide-up stagger-2">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-amber-500" />
            {t.scenarios.feedback}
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
      <div className="flex gap-3 animate-ems-slide-up stagger-3">
        <Button variant="outline" onClick={onBack} className="flex-1 gap-2 micro-hover-scale">
          <ArrowLeft className="h-4 w-4" />
          {t.scenarios.backToScenarios}
        </Button>
        <Button
          onClick={onRetry}
          className="flex-1 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white gap-2 shadow-lg shadow-teal-500/20 animate-ems-breathing-glow btn-ripple ems-press-down ems-focus-ring"
        >
          <RotateCcw className="h-4 w-4" />
          {t.scenarios.tryAgain}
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
