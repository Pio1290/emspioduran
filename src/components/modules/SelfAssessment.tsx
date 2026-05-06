'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  ClipboardCheck,
  Play,
  ChevronLeft,
  ChevronRight,
  SkipForward,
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
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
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
import { useAppStore, type AssessmentMode } from '@/lib/store/app-store';
import { useAssessmentStore, type AssessmentQuestion } from '@/lib/store/assessment-store';
import { useProgressStore } from '@/lib/store/progress-store';
import { useStudyTimer } from '@/hooks/use-study-timer';
import { questions, questionCategories, difficultyLevels } from '@/lib/data';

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
  const { assessmentMode, setAssessmentMode, selectedCategories, toggleCategory, selectedDifficulty, toggleDifficulty, setCurrentPage } = useAppStore();
  const { startSession } = useAssessmentStore();
  const [questionCount, setQuestionCount] = useState<QuestionCount>(20);
  const [timeLimit, setTimeLimit] = useState(30);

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
    { value: 'practice', label: 'Practice', description: 'See explanations after each answer', icon: BookOpen },
    { value: 'timed', label: 'Timed', description: 'Race against the clock', icon: Timer },
    { value: 'review', label: 'Review', description: 'Answer all, then review results', icon: Eye },
  ];

  const handleStart = () => {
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
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <ClipboardCheck className="h-6 w-6 text-teal-600" />
          Self-Assessment
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Configure and start your assessment session
        </p>
      </div>

      {/* Mode Selection */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Assessment Mode</CardTitle>
          <CardDescription>Choose how you want to take the assessment</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {modes.map((mode) => (
            <button
              key={mode.value}
              onClick={() => setAssessmentMode(mode.value)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left ${
                assessmentMode === mode.value
                  ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/20'
                  : 'border-transparent bg-muted/50 hover:bg-muted'
              }`}
            >
              <div
                className={`p-2 rounded-lg ${
                  assessmentMode === mode.value
                    ? 'bg-teal-600 text-white'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                <mode.icon className="h-4 w-4" />
              </div>
              <div>
                <p className="font-semibold text-sm">{mode.label}</p>
                <p className="text-xs text-muted-foreground">{mode.description}</p>
              </div>
            </button>
          ))}
        </CardContent>
      </Card>

      {/* Time Limit (for Timed mode) */}
      {assessmentMode === 'timed' && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Time Limit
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
                      ? 'bg-teal-600 hover:bg-teal-700 text-white'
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
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Number of Questions</CardTitle>
          <CardDescription>{totalAvailable} questions available with current filters</CardDescription>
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
                    ? 'bg-teal-600 hover:bg-teal-700 text-white'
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
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Categories</CardTitle>
          <CardDescription>
            {selectedCategories.length === 0 ? 'All categories selected' : `${selectedCategories.length} selected`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-64 overflow-y-auto">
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
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Difficulty</CardTitle>
          <CardDescription>
            {selectedDifficulty.length === 0 ? 'All difficulties selected' : `${selectedDifficulty.length} selected`}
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

      {/* Start Button */}
      <Button
        onClick={handleStart}
        disabled={totalAvailable === 0}
        className="w-full bg-teal-600 hover:bg-teal-700 text-white h-12 text-base gap-2"
        size="lg"
      >
        <Play className="h-5 w-5" />
        Start Assessment ({Math.min(questionCount || totalAvailable, totalAvailable)} questions)
      </Button>
    </div>
  );
}

// ========== ACTIVE ASSESSMENT ==========
function ActiveAssessment() {
  const { assessmentMode } = useAppStore();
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

  // Timer for timed mode
  const [timeLeft, setTimeLeft] = useState<number | null>(null);

  useEffect(() => {
    if (!session) return;
    timer.start();
    if (assessmentMode === 'timed' && session.timeRemaining) {
      setTimeLeft(session.timeRemaining);
    }
  }, []);

  // Countdown for timed mode
  useEffect(() => {
    if (assessmentMode !== 'timed' || timeLeft === null || timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev === null || prev <= 1) {
          clearInterval(interval);
          // Time's up - end session
          endSession();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [assessmentMode, timeLeft, endSession]);

  if (!session) return null;

  const { questions: sessionQuestions, currentIndex, answers, showExplanation, isComplete } = session;
  const currentQ = sessionQuestions[currentIndex];
  const totalQuestions = sessionQuestions.length;
  const progressPercent = ((currentIndex + 1) / totalQuestions) * 100;
  const currentAnswer = answers[currentIndex];
  const hasAnsweredCurrent = currentIndex in answers;
  const isPracticeMode = assessmentMode === 'practice';
  const isReviewMode = assessmentMode === 'review';

  const handleSelectAnswer = (answerIndex: number) => {
    if (hasAnsweredCurrent && isPracticeMode) return; // Already answered in practice mode
    answerQuestion(currentIndex, answerIndex);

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
    if (isPracticeMode && hasAnsweredCurrent) {
      toggleExplanation();
    }
    nextQuestion();
  };

  const handlePrevious = () => {
    previousQuestion();
  };

  const handleEnd = () => {
    timer.stop();
    endSession();
    setShowEndDialog(false);
  };

  // If session is complete, show results
  if (isComplete) {
    return <AssessmentResults />;
  }

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto space-y-4">
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">
            Question {currentIndex + 1} of {totalQuestions}
          </span>
          <div className="flex items-center gap-2">
            {assessmentMode === 'timed' && timeLeft !== null && (
              <Badge
                variant={timeLeft < 300 ? 'destructive' : 'secondary'}
                className="font-mono gap-1"
              >
                <Clock className="h-3 w-3" />
                {formatTime(timeLeft)}
              </Badge>
            )}
            <Badge variant="secondary" className="gap-1">
              <Timer className="h-3 w-3" />
              {timer.formattedTime}
            </Badge>
          </div>
        </div>
        <Progress value={progressPercent} className="h-2" />
      </div>

      {/* Question Card */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="outline" className="text-xs">
              {currentQ.category}
            </Badge>
            <Badge
              variant="secondary"
              className={`text-xs ${
                currentQ.type === 'mcq'
                  ? ''
                  : currentQ.type === 'true-false'
                  ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                  : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
              }`}
            >
              {currentQ.type === 'mcq'
                ? 'Multiple Choice'
                : currentQ.type === 'true-false'
                ? 'True / False'
                : 'Scenario-Based'}
            </Badge>
            <div className="flex-1" />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowNavigator(!showNavigator)}
              className="h-8 gap-1"
            >
              <Grid3X3 className="h-3.5 w-3.5" />
              Navigator
            </Button>
          </div>
          <CardTitle className="text-base mt-2 leading-relaxed">
            {currentQ.question}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {/* Answer Options */}
          <div className="space-y-2">
            {currentQ.options.map((option, index) => {
              const letter = String.fromCharCode(65 + index); // A, B, C, D
              const isSelected = currentAnswer === index;
              const isCorrectOption = index === currentQ.correctAnswer;
              const showFeedback = isPracticeMode && hasAnsweredCurrent;

              let optionClass =
                'w-full flex items-start gap-3 p-3 rounded-xl border-2 text-left transition-all min-h-[44px]';
              if (showFeedback) {
                if (isCorrectOption) {
                  optionClass += ' border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20';
                } else if (isSelected && !isCorrectOption) {
                  optionClass += ' border-red-500 bg-red-50 dark:bg-red-950/20';
                } else {
                  optionClass += ' border-transparent bg-muted/50 opacity-60';
                }
              } else if (isSelected) {
                optionClass += ' border-teal-500 bg-teal-50 dark:bg-teal-950/20';
              } else {
                optionClass += ' border-transparent bg-muted/50 hover:bg-muted';
              }

              return (
                <button
                  key={index}
                  onClick={() => handleSelectAnswer(index)}
                  disabled={showFeedback}
                  className={optionClass}
                >
                  <span
                    className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold ${
                      showFeedback && isCorrectOption
                        ? 'bg-emerald-600 text-white'
                        : showFeedback && isSelected && !isCorrectOption
                        ? 'bg-red-600 text-white'
                        : isSelected
                        ? 'bg-teal-600 text-white'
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

          {/* Explanation (Practice Mode) */}
          {isPracticeMode && hasAnsweredCurrent && showExplanation && (
            <Card className="border-teal-200 dark:border-teal-800 bg-teal-50/50 dark:bg-teal-950/10">
              <CardContent className="p-4">
                <div className="flex items-start gap-2">
                  <AlertCircle className="h-5 w-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm text-teal-700 dark:text-teal-300 mb-1">
                      Explanation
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
              className="w-full gap-2"
            >
              <BookOpen className="h-4 w-4" />
              Show Explanation
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between gap-2">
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
          className="gap-1 bg-teal-600 hover:bg-teal-700 text-white"
        >
          {currentIndex === totalQuestions - 1
            ? hasAnsweredCurrent || !isReviewMode
              ? 'Finish'
              : 'Next'
            : 'Next'}
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Question Navigator Sheet */}
      {showNavigator && (
        <Dialog open={showNavigator} onOpenChange={setShowNavigator}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Question Navigator</DialogTitle>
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
                    className={`h-10 w-full text-xs ${
                      isCurrent
                        ? 'bg-teal-600 hover:bg-teal-700 text-white'
                        : isAnswered
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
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
  const { setCurrentPage } = useAppStore();
  const { session, resetSession, getCurrentScore } = useAssessmentStore();
  const { addQuestionAttempt } = useProgressStore();
  const timer = useStudyTimer();

  useEffect(() => {
    timer.stop();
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

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto space-y-6">
      {/* Score Card */}
      <Card className="border-0 bg-gradient-to-br from-teal-600 to-emerald-700 text-white">
        <CardContent className="p-6 text-center">
          <p className="text-sm text-teal-100 mb-1">Assessment Complete</p>
          <p className={`text-5xl font-bold mb-2 ${getScoreColor(score.percentage)}`}
            style={{ color: 'white' }}
          >
            {score.percentage}%
          </p>
          <p className="text-teal-100">
            {score.correct} of {score.total} correct
          </p>
          <p className="text-teal-200 text-sm mt-2">
            {getScoreMessage(score.percentage)}
          </p>
          <div className="flex items-center justify-center gap-4 mt-4 text-sm text-teal-100">
            <span className="flex items-center gap-1">
              <Timer className="h-3.5 w-3.5" />
              {timer.formattedTime}
            </span>
            <span>{sessionQuestions.length} questions</span>
          </div>
        </CardContent>
      </Card>

      {/* Category Breakdown */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Performance by Category</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {Object.entries(categoryBreakdown).map(([category, stats]) => {
            const pct = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
            return (
              <div key={category}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium truncate mr-2">{category}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs text-muted-foreground">
                      {stats.correct}/{stats.total}
                    </span>
                    <span className={`text-xs font-semibold w-10 text-right ${getScoreColor(pct)}`}>
                      {pct}%
                    </span>
                  </div>
                </div>
                <Progress value={pct} className="h-2" />
                <Separator className="mt-3 last:hidden" />
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Incorrect Answers Review */}
      {incorrectQuestions.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <XCircle className="h-4 w-4 text-red-500" />
              Incorrect Answers ({incorrectQuestions.length})
            </CardTitle>
            <CardDescription>Review the questions you got wrong</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="max-h-96">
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

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button
          variant="outline"
          onClick={() => {
            resetSession();
            setCurrentPage('home');
          }}
          className="flex-1 gap-2"
        >
          <Home className="h-4 w-4" />
          Back to Home
        </Button>
        <Button
          onClick={() => {
            resetSession();
          }}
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
