'use client';

import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  ClipboardCheck,
  Play,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Clock,
  AlertCircle,
  RotateCcw,
  Home,
  Grid3X3,
  Timer,
  BookOpen,
  Eye,
  Sparkles,
  Target,
  X,
  HelpCircle,
  Keyboard,
  Award,
  Medal,
  Zap,
  TrendingUp,
  TrendingDown,
  Minus,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { useAppStore, type AssessmentMode, type FocusInfo } from '@/lib/store/app-store';
import { useAssessmentStore, type AssessmentQuestion } from '@/lib/store/assessment-store';
import { useProgressStore } from '@/lib/store/progress-store';
import { useStudyTimer } from '@/hooks/use-study-timer';
import { useMounted } from '@/hooks/use-mounted';
import { Skeleton } from '@/components/ui/skeleton';
import { questions, questionCategories, difficultyLevels } from '@/lib/data';
import { useTranslation } from '@/lib/i18n';

type QuestionCount = 10 | 20 | 30 | 50 | 0; // 0 = All

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

// ========== ASSESSMENT SETUP ==========
function AssessmentSetup() {
  const { assessmentMode, setAssessmentMode, selectedCategories, toggleCategory, selectedDifficulty, toggleDifficulty, setCurrentPage, focusInfo, setFocusInfo } = useAppStore();
  const { startSession } = useAssessmentStore();
  const progressStore = useProgressStore();
  const mounted = useMounted();
  const { t } = useTranslation();
  const [questionCount, setQuestionCount] = useState<QuestionCount>(20);
  const [timeLimit, setTimeLimit] = useState(30);
  const [showFocusSummary, setShowFocusSummary] = useState(false);

  const questionCounts: { value: QuestionCount; label: string }[] = [
    { value: 10, label: '10' },
    { value: 20, label: '20' },
    { value: 30, label: '30' },
    { value: 50, label: '50' },
    { value: 0, label: 'All' },
  ];

  const timeLimits: { value: number; label: string }[] = [
    { value: 30, label: '30 min' },
    { value: 60, label: '60 min' },
    { value: 90, label: '90 min' },
  ];

  const modes: { value: AssessmentMode; label: string; description: string; icon: React.ElementType }[] = [
    { value: 'practice', label: t.assessment.practiceMode, description: t.assessment.practiceDesc, icon: BookOpen },
    { value: 'timed', label: t.assessment.timedMode, description: t.assessment.timedDesc, icon: Timer },
    { value: 'review', label: t.assessment.reviewMode, description: t.assessment.reviewDesc, icon: Eye },
  ];

  // Weak Area Focus analysis
  const analyzeWeakAreas = useCallback(() => {
    const categoryStats = progressStore.getQuestionsByCategory();
    const weakCategories: { category: string; accuracy: number; total: number; correct: number }[] = [];

    for (const [category, stats] of Object.entries(categoryStats)) {
      const accuracy = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
      if (accuracy < 70) {
        weakCategories.push({ category, accuracy, total: stats.total, correct: stats.correct });
      }
    }

    // If no weak categories found, use all categories sorted by accuracy
    if (weakCategories.length === 0) {
      for (const [category, stats] of Object.entries(categoryStats)) {
        const accuracy = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
        weakCategories.push({ category, accuracy, total: stats.total, correct: stats.correct });
      }
      weakCategories.sort((a, b) => a.accuracy - b.accuracy);
    } else {
      weakCategories.sort((a, b) => a.accuracy - b.accuracy);
    }

    return weakCategories;
  }, [progressStore]);

  const handleWeakAreaFocus = useCallback(() => {
    const weakCategories = analyzeWeakAreas();

    if (weakCategories.length === 0 || progressStore.totalQuestionsAnswered === 0) {
      // No data yet, can't focus
      return;
    }

    // Get questions from weak categories, prioritizing previously wrong ones
    const focusQuestions: typeof questions = [];
    const wrongQuestionIds = new Set(
      progressStore.questionAttempts
        .filter((a) => !a.isCorrect)
        .map((a) => a.questionId)
    );

    // First, add questions the user got wrong from weak categories
    const wrongFromWeak = questions.filter(
      (q) =>
        weakCategories.some((wc) => wc.category === q.category) &&
        wrongQuestionIds.has(q.id)
    );
    focusQuestions.push(...shuffleArray(wrongFromWeak));

    // Then fill up to 15 with other questions from weak categories
    const remainingFromWeak = questions.filter(
      (q) =>
        weakCategories.some((wc) => wc.category === q.category) &&
        !focusQuestions.some((fq) => fq.id === q.id)
    );
    focusQuestions.push(...shuffleArray(remainingFromWeak));

    // Limit to 15
    const finalQuestions = focusQuestions.slice(0, 15);

    if (finalQuestions.length === 0) return;

    // Build focus info for display
    const focusCategoryBreakdown: { category: string; count: number; accuracy: number }[] = [];
    for (const wc of weakCategories) {
      const count = finalQuestions.filter((q) => q.category === wc.category).length;
      if (count > 0) {
        focusCategoryBreakdown.push({ category: wc.category, count, accuracy: wc.accuracy });
      }
    }

    const summary = focusCategoryBreakdown
      .map((fc) => `${fc.count} from ${fc.category} (${fc.accuracy}%)`)
      .join(', ');

    const newFocusInfo: FocusInfo = {
      isFocus: true,
      summary: `Focus: ${summary}`,
      categories: focusCategoryBreakdown,
    };

    setFocusInfo(newFocusInfo);
    setShowFocusSummary(true);

    // Map to AssessmentQuestion
    const assessmentQuestions: AssessmentQuestion[] = finalQuestions.map((q) => ({
      id: q.id,
      type: q.type,
      category: q.category,
      question: q.question,
      options: q.options,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
    }));

    startSession(assessmentQuestions, 'practice', undefined);
  }, [analyzeWeakAreas, progressStore, setFocusInfo, startSession]);

  const handleStart = () => {
    // Clear focus info for normal sessions
    setFocusInfo({ isFocus: false, summary: '', categories: [] });

    // Filter questions
    let filtered = [...questions];

    if (selectedCategories.length > 0) {
      filtered = filtered.filter((q) => selectedCategories.includes(q.category));
    }

    if (selectedDifficulty.length > 0) {
      filtered = filtered.filter((q) => selectedDifficulty.includes(q.difficulty));
    }

    // Shuffle
    filtered = shuffleArray(filtered);

    // Limit count
    if (questionCount > 0 && questionCount < filtered.length) {
      filtered = filtered.slice(0, questionCount);
    }

    if (filtered.length === 0) {
      return;
    }

    // Map to AssessmentQuestion
    const assessmentQuestions: AssessmentQuestion[] = filtered.map((q) => ({
      id: q.id,
      type: q.type,
      category: q.category,
      question: q.question,
      options: q.options,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
    }));

    startSession(assessmentQuestions, assessmentMode, assessmentMode === 'timed' ? timeLimit : undefined);
  };

  const totalAvailable = useMemo(() => {
    let filtered = [...questions];
    if (selectedCategories.length > 0) {
      filtered = filtered.filter((q) => selectedCategories.includes(q.category));
    }
    if (selectedDifficulty.length > 0) {
      filtered = filtered.filter((q) => selectedDifficulty.includes(q.difficulty));
    }
    return filtered.length;
  }, [selectedCategories, selectedDifficulty]);

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto space-y-6">
      <div className="animate-ems-slide-up">
        <h1 className="text-2xl font-bold flex items-center gap-2 ems-hero-text">
          <ClipboardCheck className="h-6 w-6 text-teal-600" />
          {t.assessment.title}
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          {t.assessment.subtitle}
        </p>
      </div>

      {!mounted ? (
        /* Skeleton for assessment setup while mounting */
        <div className="space-y-4">
          <Card className="animate-ems-slide-up stagger-1">
            <CardHeader className="pb-3">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-3 w-56" />
            </CardHeader>
            <CardContent className="space-y-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl">
                  <Skeleton className="h-10 w-10 rounded-xl" />
                  <div className="flex-1 space-y-1">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-3 w-40" />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <Skeleton className="h-5 w-36" />
              <Skeleton className="h-3 w-48" />
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Skeleton key={i} className="h-8 w-10 rounded-md" />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      ) : (
      <>
      <Card className="animate-ems-slide-up stagger-1">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Assessment Mode</CardTitle>
          <CardDescription>{t.assessment.practiceDesc}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {modes.map((mode) => (
            <button
              key={mode.value}
              onClick={() => setAssessmentMode(mode.value)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all duration-300 text-left ${
                assessmentMode === mode.value
                  ? 'border-teal-500 bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-950/20 dark:to-emerald-950/20 shadow-md shadow-teal-500/10'
                  : 'border-transparent bg-muted/50 hover:bg-muted hover:border-teal-200 dark:hover:border-teal-800'
              }`}
            >
              <div
                className={`p-2.5 rounded-xl transition-all duration-300 ${
                  assessmentMode === mode.value
                    ? 'bg-gradient-to-br from-teal-600 to-emerald-600 text-white shadow-lg shadow-teal-500/25'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                <mode.icon className="h-4 w-4" />
              </div>
              <div>
                <p className="font-semibold text-sm">{mode.label}</p>
                <p className="text-xs text-muted-foreground">{mode.description}</p>
              </div>
              {assessmentMode === mode.value && (
                <div className="ml-auto h-2.5 w-2.5 rounded-full bg-teal-500 animate-ems-pulse-glow" />
              )}
            </button>
          ))}

          {/* Weak Area Focus Button */}
          <Separator className="my-2" />
          <button
            onClick={handleWeakAreaFocus}
            disabled={progressStore.totalQuestionsAnswered === 0}
            className="w-full flex items-center gap-3 p-3 rounded-xl border-2 border-transparent transition-all duration-300 text-left bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 hover:from-amber-100 hover:to-orange-100 dark:hover:from-amber-950/30 dark:hover:to-orange-950/30 hover:border-amber-300 dark:hover:border-amber-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:from-amber-50 disabled:hover:to-orange-50"
          >
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/25">
              <Target className="h-4 w-4" />
            </div>
            <div>
              <p className="font-semibold text-sm">{t.assessment.weakAreaFocus}</p>
              <p className="text-xs text-muted-foreground">
                {progressStore.totalQuestionsAnswered === 0
                  ? t.assessment.weakAreaDesc
                  : t.assessment.weakAreaDesc}
              </p>
            </div>
            <div className="ml-auto h-2.5 w-2.5 rounded-full bg-amber-500 animate-ems-pulse-glow" />
          </button>
        </CardContent>
      </Card>

      {/* Time Limit (for Timed mode) */}
      {assessmentMode === 'timed' && (
        <Card className="animate-ems-scale-in">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="h-4 w-4" />
              {t.assessment.timeRemaining}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              {timeLimits.map((tl) => (
                <Button
                  key={tl.value}
                  variant={timeLimit === tl.value ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setTimeLimit(tl.value)}
                  className={
                    timeLimit === tl.value
                      ? 'bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white shadow-md shadow-teal-500/20'
                      : ''
                  }
                >
                  {tl.label}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Question Count */}
      <Card className="animate-ems-slide-up stagger-2">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">{t.assessment.startAssessment}</CardTitle>
          <CardDescription>{`${totalAvailable} ${t.assessment.questionOf} ${t.assessment.allCategories}`}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {questionCounts.map((qc) => (
              <Button
                key={qc.value}
                variant={questionCount === qc.value ? 'default' : 'outline'}
                size="sm"
                onClick={() => setQuestionCount(qc.value)}
                disabled={qc.value > totalAvailable && qc.value !== 0}
                className={
                  questionCount === qc.value
                    ? 'bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white shadow-md shadow-teal-500/20'
                    : ''
                }
              >
                {qc.label}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Category Filter */}
      <Card className="animate-ems-slide-up stagger-3">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">{t.assessment.selectCategories}</CardTitle>
          <CardDescription>
            {selectedCategories.length === 0 ? t.assessment.allCategories : `${selectedCategories.length} selected`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-64 overflow-y-auto custom-scrollbar">
            {questionCategories.map((category) => (
              <div key={category} className="flex items-center gap-2">
                <Checkbox
                  id={`cat-${category}`}
                  checked={selectedCategories.includes(category)}
                  onCheckedChange={() => toggleCategory(category)}
                />
                <Label
                  htmlFor={`cat-${category}`}
                  className="text-sm cursor-pointer leading-tight"
                >
                  {category}
                </Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Difficulty Filter */}
      <Card className="animate-ems-slide-up stagger-4">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">{t.assessment.selectDifficulty}</CardTitle>
          <CardDescription>
            {selectedDifficulty.length === 0 ? t.assessment.allCategories : `${selectedDifficulty.length} selected`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            {difficultyLevels.map((level) => (
              <div key={level} className="flex items-center gap-2">
                <Checkbox
                  id={`diff-${level}`}
                  checked={selectedDifficulty.includes(level)}
                  onCheckedChange={() => toggleDifficulty(level)}
                />
                <Label
                  htmlFor={`diff-${level}`}
                  className="text-sm capitalize cursor-pointer"
                >
                  {level}
                </Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Start Button - Pulsing animation */}
      <Button
        onClick={handleStart}
        disabled={totalAvailable === 0}
        className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white h-12 text-base gap-2 shadow-xl shadow-teal-500/25 animate-ems-pulse-glow ems-press-down ems-focus-ring"
        size="lg"
      >
        <Play className="h-5 w-5" />
        {t.assessment.startAssessment} ({Math.min(questionCount || totalAvailable, totalAvailable)})
      </Button>

      {/* Focus Summary Dialog */}
      <Dialog open={showFocusSummary} onOpenChange={setShowFocusSummary}>
        <DialogContent className="max-w-md animate-ems-slide-up">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-amber-500" />
              {t.assessment.weakAreaFocus}
            </DialogTitle>
            <DialogDescription>
              {t.assessment.weakAreaDesc}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-2">
            {focusInfo.categories.map((cat) => (
              <div key={cat.category} className="flex items-center justify-between p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/20">
                <span className="text-sm font-medium">{cat.category}</span>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs">{cat.count} Q</Badge>
                  <Badge
                    variant="outline"
                    className={`text-xs ${
                      cat.accuracy < 50
                        ? 'border-red-400 text-red-600 dark:border-red-600 dark:text-red-400'
                        : cat.accuracy < 70
                        ? 'border-amber-400 text-amber-600 dark:border-amber-600 dark:text-amber-400'
                        : 'border-emerald-400 text-emerald-600 dark:border-emerald-600 dark:text-emerald-400'
                    }`}
                  >
                    {cat.accuracy}%
                  </Badge>
                </div>
              </div>
            ))}
            <p className="text-xs text-muted-foreground text-center pt-2">
              {focusInfo.summary}
            </p>
          </div>
          <DialogFooter>
            <Button
              onClick={() => setShowFocusSummary(false)}
              className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white gap-2"
            >
              <Target className="h-4 w-4" />
              {t.assessment.startFocus}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      </>
      )}
    </div>
  );
}

// ========== ACTIVE ASSESSMENT ==========
function ActiveAssessment() {
  const { assessmentMode, focusInfo, setFocusInfo } = useAppStore();
  const { t } = useTranslation();
  const {
    session,
    answerQuestion,
    nextQuestion,
    previousQuestion,
    goToQuestion,
    toggleExplanation,
    endSession,
    getCurrentScore,
  } = useAssessmentStore();
  const { addQuestionAttempt } = useProgressStore();
  const timer = useStudyTimer();
  const [showNavigator, setShowNavigator] = useState(false);
  const [showEndDialog, setShowEndDialog] = useState(false);
  const [showShortcutsDialog, setShowShortcutsDialog] = useState(false);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState<boolean | null>(null);
  const [slideDirection, setSlideDirection] = useState<'left' | 'right'>('left');
  const [confidenceRatings, setConfidenceRatings] = useState<Record<number, 'sure' | 'maybe' | 'guess'>>({});
  const [showConfidence, setShowConfidence] = useState(false);

  // Timer for timed mode
  const [timeLeft, setTimeLeft] = useState<number | null>(() => {
    if (assessmentMode === 'timed' && session?.timeRemaining) {
      return session.timeRemaining;
    }
    return null;
  });

  useEffect(() => {
    if (!session) return;
    timer.start();
  }, []);

  // Countdown for timed mode
  useEffect(() => {
    if (assessmentMode !== 'timed' || timeLeft === null || timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev === null || prev <= 1) {
          clearInterval(interval);
          endSession();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [assessmentMode, timeLeft, endSession]);

  // Derive session values (needed before conditional return for hooks)
  const sessionQuestions = session?.questions ?? [];
  const currentIndex = session?.currentIndex ?? 0;
  const answers = session?.answers ?? {};
  const showExplanation = session?.showExplanation ?? false;
  const isComplete = session?.isComplete ?? false;
  const currentQ = sessionQuestions[currentIndex];
  const totalQuestions = sessionQuestions.length;
  const progressPercent = totalQuestions > 0 ? ((currentIndex + 1) / totalQuestions) * 100 : 0;
  const currentAnswer = answers[currentIndex];
  const hasAnsweredCurrent = currentIndex in answers;
  const isPracticeMode = assessmentMode === 'practice';
  const isReviewMode = assessmentMode === 'review';

  const handleSelectAnswer = (answerIndex: number) => {
    if (!session || (hasAnsweredCurrent && isPracticeMode)) return;
    answerQuestion(currentIndex, answerIndex);
    setLastAnswerCorrect(answerIndex === currentQ.correctAnswer);

    // Save to progress store
    const isCorrect = answerIndex === currentQ.correctAnswer;
    addQuestionAttempt({
      questionId: currentQ.id,
      selectedAnswer: answerIndex,
      isCorrect,
      timestamp: Date.now(),
    });
  };

  const handleNext = () => {
    if (!session) return;
    if (isPracticeMode && hasAnsweredCurrent) {
      toggleExplanation();
    }
    setLastAnswerCorrect(null);
    setSlideDirection('left');
    setShowConfidence(false);
    nextQuestion();
  };

  const handlePrevious = () => {
    setLastAnswerCorrect(null);
    setSlideDirection('right');
    setShowConfidence(false);
    previousQuestion();
  };

  const handleEnd = () => {
    timer.stop();
    endSession();
    setShowEndDialog(false);
  };

  // Keyboard shortcuts
  useEffect(() => {
    if (!session) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't handle shortcuts when dialogs are open or when typing in inputs
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT') return;
      if (showNavigator || showEndDialog || showShortcutsDialog) return;

      const key = e.key.toLowerCase();

      // Select answer: 1/2/3/4 or a/b/c/d
      if (['1', '2', '3', '4'].includes(key) || ['a', 'b', 'c', 'd'].includes(key)) {
        e.preventDefault();
        const index = ['1', '2', '3', '4'].includes(key)
          ? parseInt(key) - 1
          : key.charCodeAt(0) - 97; // a=0, b=1, c=2, d=3
        if (index < currentQ.options.length) {
          handleSelectAnswer(index);
        }
        return;
      }

      // Enter or Space - Next question (after answering)
      if (key === 'enter' || key === ' ') {
        e.preventDefault();
        if (hasAnsweredCurrent) {
          if (isPracticeMode && !showExplanation) {
            toggleExplanation();
          } else {
            handleNext();
          }
        }
        return;
      }

      // Left Arrow - Previous question
      if (key === 'arrowleft') {
        e.preventDefault();
        if (currentIndex > 0) {
          handlePrevious();
        }
        return;
      }

      // Right Arrow - Next question
      if (key === 'arrowright') {
        e.preventDefault();
        if (hasAnsweredCurrent) {
          handleNext();
        }
        return;
      }

      // E - Toggle explanation (practice mode)
      if (key === 'e' && isPracticeMode && hasAnsweredCurrent) {
        e.preventDefault();
        toggleExplanation();
        return;
      }

      // N - Open question navigator
      if (key === 'n') {
        e.preventDefault();
        setShowNavigator(true);
        return;
      }

      // Escape - Show end assessment dialog
      if (key === 'escape') {
        e.preventDefault();
        setShowEndDialog(true);
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentQ, hasAnsweredCurrent, showExplanation, isPracticeMode, currentIndex, showNavigator, showEndDialog, showShortcutsDialog, toggleExplanation, handleSelectAnswer, handleNext, handlePrevious]);

  if (!session) return null;

  // If session is complete, show results
  if (isComplete) {
    return <AssessmentResults />;
  }

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto space-y-4">
      {/* Focus Mode Badge */}
      {focusInfo.isFocus && (
        <div className="flex items-center justify-center animate-ems-slide-up">
          <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0 gap-1.5 px-3 py-1 shadow-md shadow-amber-500/20">
            <Target className="h-3.5 w-3.5" />
            {t.assessment.weakAreaFocus}
          </Badge>
        </div>
      )}
      {/* Progress Bar - Gradient with Shimmer */}
      <div className="space-y-2 animate-ems-fade-in">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium flex items-center gap-2">
            {/* Circular progress indicator around question number */}
            <span className="relative flex items-center justify-center">
              <svg className="h-8 w-8 -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15" fill="none" stroke="currentColor" strokeWidth="3" className="text-muted/30" />
                <circle
                  cx="18" cy="18" r="15" fill="none"
                  stroke="url(#progressGrad)"
                  strokeWidth="3"
                  strokeDasharray={`${progressPercent} 100`}
                  strokeLinecap="round"
                  className="transition-all duration-500"
                />
                <defs>
                  <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0d9488" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="absolute text-[10px] font-bold animate-ems-count-up">{currentIndex + 1}</span>
            </span>
            {t.assessment.questionOf} {totalQuestions}
          </span>
          <div className="flex items-center gap-2">
            {assessmentMode === 'timed' && timeLeft !== null && (
              <div className="flex items-center gap-2">
                {/* Circular countdown ring for timed mode */}
                <div className="relative shrink-0">
                  <svg className="h-8 w-8 -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-muted/30" />
                    <circle
                      cx="18" cy="18" r="15" fill="none"
                      stroke={timeLeft < 300 ? '#ef4444' : '#14b8a6'}
                      strokeWidth="2.5"
                      strokeDasharray={`${((timeLeft / (session?.timeRemaining || 1800)) * 94.2)} 94.2`}
                      strokeLinecap="round"
                      className="transition-all duration-1000"
                    />
                  </svg>
                  <Clock className={`absolute inset-0 m-auto h-3 w-3 ${timeLeft < 300 ? 'text-red-500 ems-timer-pulse' : 'text-teal-600 dark:text-teal-400'}`} />
                </div>
                <Badge
                  variant={timeLeft < 300 ? 'destructive' : 'secondary'}
                  className={`font-mono gap-1 ${timeLeft < 300 ? 'ems-timer-pulse' : ''}`}
                >
                  {formatTime(timeLeft)}
                </Badge>
              </div>
            )}
            <Badge variant="secondary" className="gap-1">
              <Timer className="h-3 w-3" />
              {timer.formattedTime}
            </Badge>
          </div>
        </div>
        <div className="relative h-2.5 rounded-full bg-muted/60 overflow-hidden ems-shimmer-progress">
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 animate-ems-progress-fill transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <Card className={`shadow-sm ems-card-depth ems-glow-hover ${slideDirection === 'left' ? 'ems-question-slide-left' : 'ems-question-slide-right'}`} key={`q-${currentIndex}`}>
        <CardHeader className="pb-3 ems-card-header-gradient">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="outline" className="text-xs border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-400 gap-1.5">
              <span className="h-2 w-2 rounded-full bg-teal-500" />
              {currentQ.category}
            </Badge>
            {/* Question type badge with icon */}
            <Badge
              variant="secondary"
              className={`text-xs gap-1 ${
                currentQ.type === 'mcq'
                  ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                  : currentQ.type === 'true-false'
                  ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                  : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
              }`}
            >
              {currentQ.type === 'mcq'
                ? <><Grid3X3 className="h-2.5 w-2.5" /> MCQ</>
                : currentQ.type === 'true-false'
                ? <><AlertCircle className="h-2.5 w-2.5" /> T/F</>
                : <><BookOpen className="h-2.5 w-2.5" /> Scenario</>}
            </Badge>
            {/* Difficulty shield badge */}
            <Badge
              className={`text-xs border-0 gap-1 ${
                (questions.find(q => q.id === currentQ.id)?.difficulty || 'medium') === 'easy'
                  ? 'ems-shield-easy'
                  : (questions.find(q => q.id === currentQ.id)?.difficulty || 'medium') === 'medium'
                  ? 'ems-shield-medium'
                  : 'ems-shield-hard'
              }`}
            >
              <Award className="h-2.5 w-2.5" />
              {(questions.find(q => q.id === currentQ.id)?.difficulty || 'medium').charAt(0).toUpperCase() + (questions.find(q => q.id === currentQ.id)?.difficulty || 'medium').slice(1)}
            </Badge>
            <div className="flex-1" />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowShortcutsDialog(true)}
              className="h-8 gap-1 hover:bg-teal-50 dark:hover:bg-teal-950/20"
              title="Keyboard shortcuts"
            >
              <HelpCircle className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowNavigator(!showNavigator)}
              className="h-8 gap-1 hover:bg-teal-50 dark:hover:bg-teal-950/20"
            >
              <Grid3X3 className="h-3.5 w-3.5" />
              {t.assessment.next}
            </Button>
          </div>
          <CardTitle className="text-base mt-2 leading-relaxed">
            {currentQ.question}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {/* Answer Options - Smooth color transitions */}
          <div className="space-y-2">
            {currentQ.options.map((option, index) => {
              const letter = String.fromCharCode(65 + index); // A, B, C, D
              const isSelected = currentAnswer === index;
              const isCorrectOption = index === currentQ.correctAnswer;
              const showFeedback = isPracticeMode && hasAnsweredCurrent;

              let optionClass =
                'w-full flex items-start gap-3 p-3 rounded-xl border-2 text-left transition-all duration-300 min-h-[44px]';
              if (showFeedback) {
                if (isCorrectOption) {
                  optionClass += ` border-emerald-500 bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-950/20 dark:to-green-950/20 ${lastAnswerCorrect !== null ? 'animate-ems-confetti' : ''}`;
                } else if (isSelected && !isCorrectOption) {
                  optionClass += ` border-red-500 bg-gradient-to-r from-red-50 to-rose-50 dark:from-red-950/20 dark:to-rose-950/20 ems-shake`;
                } else {
                  optionClass += ' border-transparent bg-muted/50 opacity-60';
                }
              } else if (isSelected) {
                optionClass += ' border-teal-500 bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-950/20 dark:to-emerald-950/20 ems-answer-glow ems-answer-select';
              } else {
                optionClass += ' border-transparent bg-muted/50 hover:bg-gradient-to-r hover:from-teal-50/50 hover:to-emerald-50/50 hover:border-teal-200 dark:hover:from-teal-950/10 dark:hover:to-emerald-950/10 dark:hover:border-teal-800 hover:shadow-md hover:shadow-teal-500/5';
              }

              return (
                <button
                  key={index}
                  onClick={() => handleSelectAnswer(index)}
                  disabled={showFeedback}
                  className={optionClass}
                >
                  <span
                    className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                      showFeedback && isCorrectOption
                        ? 'bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-md shadow-emerald-500/25'
                        : showFeedback && isSelected && !isCorrectOption
                        ? 'bg-gradient-to-br from-red-500 to-rose-600 text-white shadow-md shadow-red-500/25'
                        : isSelected
                        ? 'bg-gradient-to-br from-teal-500 to-emerald-600 text-white shadow-md shadow-teal-500/25'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {showFeedback && isCorrectOption ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : showFeedback && isSelected && !isCorrectOption ? (
                      <XCircle className="h-4 w-4" />
                    ) : (
                      letter
                    )}
                  </span>
                  <span className="text-sm leading-relaxed pt-0.5">{option}</span>
                </button>
              );
            })}
          </div>

          {/* Correct answer celebration */}
          {isPracticeMode && hasAnsweredCurrent && lastAnswerCorrect && (
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-sm font-medium ems-confetti-mini">
              <Sparkles className="h-4 w-4" />
              {t.assessment.correct}
            </div>
          )}

          {/* Explanation (Practice Mode) */}
          {isPracticeMode && hasAnsweredCurrent && showExplanation && (
            <Card className="border-teal-200 dark:border-teal-800 bg-gradient-to-r from-teal-50/50 to-emerald-50/50 dark:from-teal-950/10 dark:to-emerald-950/10 animate-ems-slide-up">
              <CardContent className="p-4">
                <div className="flex items-start gap-2">
                  <AlertCircle className="h-5 w-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm text-teal-700 dark:text-teal-300 mb-1">
                      {t.assessment.explanation}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {currentQ.explanation}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Show Explanation Button (Practice Mode) */}
          {isPracticeMode && hasAnsweredCurrent && !showExplanation && (
            <Button
              variant="outline"
              onClick={toggleExplanation}
              className="w-full gap-2 border-teal-200 dark:border-teal-800 hover:bg-teal-50 dark:hover:bg-teal-950/20"
            >
              <BookOpen className="h-4 w-4" />
              {t.assessment.explanation}
            </Button>
          )}

          {/* Confidence Level Self-Rating (Practice Mode, after answering) */}
          {isPracticeMode && hasAnsweredCurrent && !showConfidence && (
            <div className="flex items-center justify-center gap-2 pt-1">
              <span className="text-xs text-muted-foreground">{t.assessment.rateConfidence}</span>
              <div className="flex gap-1.5">
                <button
                  onClick={() => { setConfidenceRatings(prev => ({ ...prev, [currentIndex]: 'sure' })); setShowConfidence(true); }}
                  className="px-3 py-1 rounded-full text-xs font-semibold ems-confidence-sure ems-press-down"
                >
                  💪 {t.assessment.sure}
                </button>
                <button
                  onClick={() => { setConfidenceRatings(prev => ({ ...prev, [currentIndex]: 'maybe' })); setShowConfidence(true); }}
                  className="px-3 py-1 rounded-full text-xs font-semibold ems-confidence-maybe ems-press-down"
                >
                  🤔 {t.assessment.maybe}
                </button>
                <button
                  onClick={() => { setConfidenceRatings(prev => ({ ...prev, [currentIndex]: 'guess' })); setShowConfidence(true); }}
                  className="px-3 py-1 rounded-full text-xs font-semibold ems-confidence-guess ems-press-down"
                >
                  🎲 {t.assessment.guess}
                </button>
              </div>
            </div>
          )}
          {isPracticeMode && hasAnsweredCurrent && showConfidence && confidenceRatings[currentIndex] && (
            <div className="flex items-center justify-center gap-1.5 pt-1">
              <span className="text-xs text-muted-foreground">Confidence:</span>
              <Badge className={`text-xs border-0 ${
                confidenceRatings[currentIndex] === 'sure' ? 'ems-confidence-sure' : confidenceRatings[currentIndex] === 'maybe' ? 'ems-confidence-maybe' : 'ems-confidence-guess'
              }`}>
                {confidenceRatings[currentIndex] === 'sure' ? `💪 ${t.assessment.sure}` : confidenceRatings[currentIndex] === 'maybe' ? `🤔 ${t.assessment.maybe}` : `🎲 ${t.assessment.guess}`}
              </Badge>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between gap-2 animate-ems-fade-in">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="gap-1"
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </Button>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowEndDialog(true)}
            className="text-destructive hover:text-destructive"
          >
            End
          </Button>
        </div>

        <Button
          onClick={handleNext}
          disabled={isReviewMode && !hasAnsweredCurrent}
          className="gap-1 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white shadow-lg shadow-teal-500/20 ems-press-down ems-focus-ring"
        >
          {currentIndex === totalQuestions - 1
            ? hasAnsweredCurrent || !isReviewMode
              ? 'Finish'
              : t.assessment.next
            : t.assessment.next}
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Question Navigator Sheet - Floating panel with shadow */}
      {showNavigator && (
        <Dialog open={showNavigator} onOpenChange={setShowNavigator}>
          <DialogContent className="shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Grid3X3 className="h-5 w-5 text-teal-600" />
                Question Navigator
              </DialogTitle>
              <DialogDescription>
                Jump to any question. Green = answered, current = highlighted.
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-5 sm:grid-cols-8 gap-2">
              {sessionQuestions.map((_, idx) => {
                const isAnswered = idx in answers;
                const isCurrent = idx === currentIndex;
                return (
                  <Button
                    key={idx}
                    variant={isCurrent ? 'default' : isAnswered ? 'secondary' : 'outline'}
                    size="sm"
                    onClick={() => {
                      goToQuestion(idx);
                      setShowNavigator(false);
                    }}
                    className={`h-10 w-full text-xs transition-all duration-200 ${
                      isCurrent
                        ? 'bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white shadow-md shadow-teal-500/20'
                        : isAnswered
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800'
                        : ''
                    }`}
                  >
                    {idx + 1}
                  </Button>
                );
              })}
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setShowNavigator(false)}
              >
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Keyboard Shortcuts Dialog */}
      <Dialog open={showShortcutsDialog} onOpenChange={setShowShortcutsDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Keyboard className="h-5 w-5 text-teal-600" />
              Keyboard Shortcuts
            </DialogTitle>
            <DialogDescription>
              Use these shortcuts to navigate the assessment faster.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Answer Selection</p>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5">
                    <span className="kbd-key">1</span><span className="kbd-key">2</span><span className="kbd-key">3</span><span className="kbd-key">4</span>
                  </div>
                  <span className="text-xs text-muted-foreground">Select option</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5">
                    <span className="kbd-key">A</span><span className="kbd-key">B</span><span className="kbd-key">C</span><span className="kbd-key">D</span>
                  </div>
                  <span className="text-xs text-muted-foreground">Select option</span>
                </div>
              </div>
            </div>
            <Separator />
            <div className="space-y-2">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Navigation</p>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{t.assessment.next}</span>
                  <div className="flex gap-0.5">
                    <span className="kbd-key">Enter</span>
                    <span className="text-xs text-muted-foreground">or</span>
                    <span className="kbd-key">→</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{t.assessment.previous}</span>
                  <span className="kbd-key">←</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Question navigator</span>
                  <span className="kbd-key">N</span>
                </div>
              </div>
            </div>
            <Separator />
            <div className="space-y-2">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Other</p>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Toggle explanation</span>
                  <span className="kbd-key">E</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">End assessment</span>
                  <span className="kbd-key">Esc</span>
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowShortcutsDialog(false)}>
              Got it!
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* End Assessment Dialog */}
      <Dialog open={showEndDialog} onOpenChange={setShowEndDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>End Assessment?</DialogTitle>
            <DialogDescription>
              You have answered {Object.keys(answers).length} of {totalQuestions} questions.
              Ending now will submit your current answers.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setShowEndDialog(false)}>
              Continue
            </Button>
            <Button variant="destructive" onClick={handleEnd}>
              End Assessment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ========== ASSESSMENT RESULTS ==========
function AssessmentResults() {
  const { setCurrentPage, focusInfo, setFocusInfo } = useAppStore();
  const { session, resetSession, getCurrentScore } = useAssessmentStore();
  const { addQuestionAttempt } = useProgressStore();
  const timer = useStudyTimer();
  const [showMistakes, setShowMistakes] = useState(false);

  useEffect(() => {
    timer.stop();
  }, []);

  // Animated counter for score
  const [animatedScore, setAnimatedScore] = useState(0);
  const scoreAnimStart = useRef<number | null>(null);

  useEffect(() => {
    if (!session) return;
    const score = getCurrentScore();
    let rafId: number;
    const duration = 1200;
    const animate = (timestamp: number) => {
      if (!scoreAnimStart.current) scoreAnimStart.current = timestamp;
      const elapsed = timestamp - scoreAnimStart.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedScore(Math.round(eased * score.percentage));
      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      }
    };
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  if (!session) return null;

  const { questions: sessionQuestions, answers } = session;
  const score = getCurrentScore();

  // Category breakdown
  const categoryBreakdown: Record<string, { total: number; correct: number }> = {};
  for (const [indexStr, answerIndex] of Object.entries(answers)) {
    const index = parseInt(indexStr, 10);
    const q = sessionQuestions[index];
    if (!q) continue;
    if (!categoryBreakdown[q.category]) {
      categoryBreakdown[q.category] = { total: 0, correct: 0 };
    }
    categoryBreakdown[q.category].total += 1;
    if (answerIndex === q.correctAnswer) {
      categoryBreakdown[q.category].correct += 1;
    }
  }

  // Incorrect answers for review
  const incorrectQuestions = Object.entries(answers)
    .filter(([indexStr, answerIndex]) => {
      const index = parseInt(indexStr, 10);
      return sessionQuestions[index] && answerIndex !== sessionQuestions[index].correctAnswer;
    })
    .map(([indexStr]) => parseInt(indexStr, 10));

  const getScoreColor = (pct: number) => {
    if (pct >= 80) return 'text-emerald-600 dark:text-emerald-400';
    if (pct >= 60) return 'text-amber-600 dark:text-amber-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getScoreMessage = (pct: number) => {
    if (pct >= 90) return 'Excellent! Outstanding performance!';
    if (pct >= 80) return 'Great job! You know your stuff!';
    if (pct >= 70) return 'Good work! Keep studying to improve.';
    if (pct >= 60) return 'Not bad, but more practice needed.';
    return 'Keep studying — you can do better!';
  };

  // Badge tier based on score
  const getBadgeTier = (pct: number) => {
    if (pct >= 90) return { label: 'Gold', icon: '🥇', color: 'from-yellow-400 to-amber-500', textColor: 'text-yellow-600 dark:text-yellow-400' };
    if (pct >= 70) return { label: 'Silver', icon: '🥈', color: 'from-gray-300 to-gray-400', textColor: 'text-gray-500 dark:text-gray-300' };
    if (pct >= 50) return { label: 'Bronze', icon: '🥉', color: 'from-amber-600 to-orange-700', textColor: 'text-amber-600 dark:text-amber-400' };
    return { label: 'Keep Trying', icon: '💪', color: 'from-red-400 to-rose-500', textColor: 'text-red-500 dark:text-red-400' };
  };

  const badgeTier = getBadgeTier(score.percentage);

  // Time performance estimation (average ~30s per question)
  const avgTimePerQuestion = timer.elapsedSeconds > 0 && sessionQuestions.length > 0
    ? timer.elapsedSeconds / sessionQuestions.length
    : 0;
  const timePerformance = avgTimePerQuestion > 0
    ? avgTimePerQuestion < 25
      ? 'faster'
      : avgTimePerQuestion > 40
      ? 'slower'
      : 'average'
    : null;

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto space-y-6">
      {/* Score Card - Certificate-style with decorative border */}
      <div className="certificate-border rounded-xl">
        <Card className={`border-0 bg-gradient-to-br ${score.percentage >= 80 ? 'from-teal-600 via-emerald-600 to-teal-700' : score.percentage >= 60 ? 'from-amber-600 via-orange-600 to-amber-700' : 'from-red-600 via-rose-600 to-red-700'} text-white overflow-hidden relative animate-ems-scale-in`}>
          {/* Confetti decoration for high scores */}
          {score.percentage >= 80 && (
            <div className="absolute inset-0 opacity-10">
              <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="confetti-pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                    <rect x="10" y="5" width="4" height="8" rx="1" fill="white" transform="rotate(30 12 9)" />
                    <rect x="35" y="15" width="4" height="8" rx="1" fill="white" transform="rotate(-20 37 19)" />
                    <rect x="20" y="35" width="4" height="8" rx="1" fill="white" transform="rotate(45 22 39)" />
                    <rect x="45" y="40" width="4" height="8" rx="1" fill="white" transform="rotate(-35 47 44)" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#confetti-pattern)" />
              </svg>
            </div>
          )}
          <CardContent className="p-6 md:p-8 text-center relative z-10">
            {/* Badge tier icon */}
            <div className="mb-3">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br ${badgeTier.color} shadow-lg`}>
                <span className="text-3xl">{badgeTier.icon}</span>
              </div>
            </div>

            <p className="text-sm text-white/70 mb-1 uppercase tracking-widest font-medium">{t.assessment.results}</p>

            {/* Animated score counter */}
            <p className="text-6xl font-bold mb-1 tabular-nums">
              {animatedScore}%
            </p>

            <p className="text-white/80">
              {score.correct} of {score.total} correct
            </p>
            <p className="text-white/70 text-sm mt-2">
              {getScoreMessage(score.percentage)}
            </p>

            {/* Badge tier label */}
            <Badge className={`mt-3 bg-white/20 text-white border-0 gap-1`}>
              <Award className="h-3 w-3" />
              {badgeTier.label} Badge
            </Badge>

            <div className="flex items-center justify-center gap-4 mt-4 text-sm text-white/70">
              <span className="flex items-center gap-1">
                <Timer className="h-3.5 w-3.5" />
                {timer.formattedTime}
              </span>
              <span>{sessionQuestions.length} questions</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Time Performance Card */}
      {timePerformance && (
        <Card className="animate-ems-slide-up">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-xl ${
                timePerformance === 'faster'
                  ? 'bg-gradient-to-br from-emerald-100 to-green-100 dark:from-emerald-900/30 dark:to-green-900/30'
                  : timePerformance === 'slower'
                  ? 'bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30'
                  : 'bg-gradient-to-br from-teal-100 to-emerald-100 dark:from-teal-900/30 dark:to-emerald-900/30'
              }`}>
                {timePerformance === 'faster' ? (
                  <TrendingUp className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                ) : timePerformance === 'slower' ? (
                  <TrendingDown className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                ) : (
                  <Minus className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold">
                  Time Performance
                </p>
                <p className="text-xs text-muted-foreground">
                  Avg. {avgTimePerQuestion.toFixed(1)}s per question — {' '}
                  {timePerformance === 'faster'
                    ? 'Faster than average! Great speed! ⚡'
                    : timePerformance === 'slower'
                    ? 'Slower than average. Take your time to be accurate.'
                    : 'Average pace. Good balance of speed and accuracy.'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Category Breakdown - With mini progress bars and badges */}
      <Card className="animate-ems-slide-up stagger-1">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">{t.assessment.selectCategories}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {Object.entries(categoryBreakdown).map(([category, stats]) => {
            const pct = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
            const catBadge = pct >= 90 ? '🌟' : pct >= 70 ? '✅' : pct >= 50 ? '📖' : '⚠️';
            return (
              <div key={category}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{catBadge}</span>
                    <span className="text-sm font-medium truncate">{category}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs text-muted-foreground">
                      {stats.correct}/{stats.total}
                    </span>
                    <span className={`text-xs font-semibold w-10 text-right ${getScoreColor(pct)}`}>
                      {pct}%
                    </span>
                  </div>
                </div>
                <div className="relative h-2 rounded-full bg-muted/60 overflow-hidden">
                  <div
                    className={`absolute inset-y-0 left-0 rounded-full animate-ems-progress-fill transition-all duration-500 ${
                      pct >= 80 ? 'bg-gradient-to-r from-emerald-500 to-green-500' : pct >= 60 ? 'bg-gradient-to-r from-amber-500 to-orange-500' : 'bg-gradient-to-r from-red-500 to-rose-500'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <Separator className="mt-3 last:hidden" />
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Review Mistakes - Prominent pulsing button */}
      {incorrectQuestions.length > 0 && !showMistakes && (
        <Button
          onClick={() => setShowMistakes(true)}
          className="w-full bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 text-white gap-2 h-12 text-base shadow-lg shadow-red-500/25 animate-ems-review-pulse btn-ripple"
        >
          <XCircle className="h-5 w-5" />
          {t.assessment.reviewMistakes} ({incorrectQuestions.length})
        </Button>
      )}

      {/* Incorrect Answers Review */}
      {showMistakes && incorrectQuestions.length > 0 && (
        <Card className="animate-ems-slide-up">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <XCircle className="h-4 w-4 text-red-500" />
              {t.assessment.incorrect} ({incorrectQuestions.length})
            </CardTitle>
            <CardDescription>{t.assessment.reviewMistakes}</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="max-h-96 custom-scrollbar">
              <div className="space-y-4">
                {incorrectQuestions.map((qIndex) => {
                  const q = sessionQuestions[qIndex];
                  if (!q) return null;
                  const selectedAnswer = answers[qIndex];
                  return (
                    <div key={qIndex} className="space-y-2 pb-4 border-b last:border-0">
                      <p className="text-sm font-medium">
                        Q{qIndex + 1}. {q.question}
                      </p>
                      <div className="space-y-1">
                        <p className="text-sm text-red-600 dark:text-red-400">
                          <span className="font-medium">Your answer:</span>{' '}
                          {q.options[selectedAnswer]}
                        </p>
                        <p className="text-sm text-emerald-600 dark:text-emerald-400">
                          <span className="font-medium">Correct answer:</span>{' '}
                          {q.options[q.correctAnswer]}
                        </p>
                      </div>
                      <p className="text-xs text-muted-foreground bg-muted/50 rounded-lg p-2">
                        {q.explanation}
                      </p>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      )}

      {/* Focus Mode Badge in Results */}
      {focusInfo.isFocus && (
        <div className="flex items-center justify-center animate-ems-slide-up">
          <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0 gap-1.5 px-3 py-1 shadow-md shadow-amber-500/20">
            <Target className="h-3.5 w-3.5" />
            {t.assessment.weakAreaFocus}
          </Badge>
        </div>
      )}

      {/* Action Buttons - Better spacing and visual weight */}
      <div className="flex gap-3 animate-ems-slide-up stagger-2">
        <Button
          variant="outline"
          onClick={() => {
            resetSession();
            setFocusInfo({ isFocus: false, summary: '', categories: [] });
            setCurrentPage('home');
          }}
          className="flex-1 gap-2 micro-hover-scale"
        >
          <Home className="h-4 w-4" />
          Back to Home
        </Button>
        <Button
          onClick={() => {
            resetSession();
            setFocusInfo({ isFocus: false, summary: '', categories: [] });
          }}
          className="flex-1 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white gap-2 shadow-lg shadow-teal-500/20 animate-ems-breathing-glow btn-ripple"
        >
          <RotateCcw className="h-4 w-4" />
          Try Again
        </Button>
      </div>
    </div>
  );
}

// ========== MAIN COMPONENT ==========
export function SelfAssessment() {
  const { session } = useAssessmentStore();

  if (!session) {
    return <AssessmentSetup />;
  }

  if (session.isComplete) {
    return <AssessmentResults />;
  }

  return <ActiveAssessment />;
}
