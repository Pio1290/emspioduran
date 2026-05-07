'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Zap,
  Clock,
  Star,
  CheckCircle2,
  XCircle,
  ChevronLeft,
  ChevronRight,
  Flame,
  RotateCcw,
  Home,
  Trophy,
  Calendar,
  Sparkles,
  Target,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useAppStore } from '@/lib/store/app-store';
import { useTranslation } from '@/lib/i18n';
import { useProgressStore } from '@/lib/store/progress-store';
import { useDailyChallengeStore } from '@/lib/store/daily-challenge-store';
import { useAchievementStore } from '@/lib/store/achievement-store';
import { questions, questionCategories } from '@/lib/data';

// Seeded random number generator based on date string
function seededRandom(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    const char = seed.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  let state = Math.abs(hash) || 1;
  return function () {
    state = (state * 1664525 + 1013904223) & 0x7fffffff;
    return state / 0x7fffffff;
  };
}

function getDailyQuestions(dateStr: string, count: number = 10) {
  const rng = seededRandom(dateStr + '-ems-nc2');
  const shuffled = [...questions];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
}

function getStarRating(percentage: number): number {
  if (percentage >= 95) return 3;
  if (percentage >= 85) return 2;
  if (percentage >= 70) return 1;
  return 0;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

function getTodayString(): string {
  return new Date().toISOString().split('T')[0];
}

// Star display component with filled/empty star icons and animated entrance
function StarRating({ stars, maxStars = 3, size = 'sm' }: { stars: number; maxStars?: number; size?: 'sm' | 'md' | 'lg' }) {
  const sizeClasses = {
    sm: 'h-3.5 w-3.5',
    md: 'h-6 w-6',
    lg: 'h-10 w-10',
  };
  return (
    <span className="flex items-center gap-1">
      {Array.from({ length: maxStars }).map((_, i) => (
        <Star
          key={i}
          className={`${sizeClasses[size]} ${
            i < stars
              ? 'text-amber-500 fill-amber-500 ems-star-pop'
              : 'text-muted-foreground/30'
          } transition-all duration-200`}
          style={{ animationDelay: `${i * 0.1}s` }}
        />
      ))}
    </span>
  );
}

// Calendar Heat Map Component - last 30 days
function CalendarHeatMap() {
  const { completedChallenges } = useDailyChallengeStore();
  const today = new Date();

  // Build a set of completed dates and their stars
  const completedMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const c of completedChallenges) {
      map[c.date] = c.stars;
    }
    return map;
  }, [completedChallenges]);

  // Generate last 30 days
  const days = useMemo(() => {
    const result: { date: string; dayLabel: string; stars: number; isToday: boolean; isFuture: boolean }[] = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const isToday = i === 0;
      result.push({
        date: dateStr,
        dayLabel: d.toLocaleDateString('en-US', { weekday: 'narrow' }),
        stars: completedMap[dateStr] ?? -1, // -1 = not completed
        isToday,
        isFuture: false,
      });
    }
    return result;
  }, [today, completedMap]);

  // Get color intensity based on stars
  const getCellColor = (stars: number, isToday: boolean) => {
    if (stars === -1) {
      return isToday
        ? 'bg-amber-100 dark:bg-amber-900/30 border-2 border-amber-400 dark:border-amber-600'
        : 'bg-muted/30 dark:bg-muted/20';
    }
    if (stars === 0) return 'bg-red-200 dark:bg-red-900/40';
    if (stars === 1) return 'bg-amber-200 dark:bg-amber-900/40';
    if (stars === 2) return 'bg-emerald-200 dark:bg-emerald-900/40';
    return 'bg-emerald-400 dark:bg-emerald-600'; // 3 stars
  };

  return (
    <TooltipProvider delayDuration={200}>
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Last 30 days</span>
          <div className="flex items-center gap-1.5">
            <span>Less</span>
            <div className="flex gap-0.5">
              <div className="w-3 h-3 rounded-sm bg-muted/30 dark:bg-muted/20" />
              <div className="w-3 h-3 rounded-sm bg-red-200 dark:bg-red-900/40" />
              <div className="w-3 h-3 rounded-sm bg-amber-200 dark:bg-amber-900/40" />
              <div className="w-3 h-3 rounded-sm bg-emerald-200 dark:bg-emerald-900/40" />
              <div className="w-3 h-3 rounded-sm bg-emerald-400 dark:bg-emerald-600" />
            </div>
            <span>More</span>
          </div>
        </div>
        <div className="grid grid-cols-10 gap-1 sm:grid-cols-15">
          {days.map((day) => (
            <Tooltip key={day.date}>
              <TooltipTrigger asChild>
                <div
                  className={`heatmap-cell aspect-square ${getCellColor(day.stars, day.isToday)} cursor-default`}
                  title={`${day.date}${day.stars >= 0 ? ` — ${day.stars} star${day.stars !== 1 ? 's' : ''}` : ' — Not completed'}`}
                />
              </TooltipTrigger>
              <TooltipContent side="top" className="text-xs">
                <p className="font-medium">
                  {new Date(day.date + 'T00:00:00').toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  })}
                </p>
                <p className="text-muted-foreground">
                  {day.stars >= 0 ? `${day.stars} star${day.stars !== 1 ? 's' : ''} earned` : 'Not completed'}
                </p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </div>
    </TooltipProvider>
  );
}

// ========== DAILY CHALLENGE SETUP ==========
function DailyChallengeSetup() {
  const { setCurrentPage } = useAppStore();
  const { currentStreak, bestStreak, isTodayCompleted, getTodayChallenge, completedChallenges } =
    useDailyChallengeStore();
  const { t } = useTranslation();
  const [startDate, setStartDate] = useState(false);

  const todayStr = getTodayString();
  const todayCompleted = isTodayCompleted();
  const todayData = getTodayChallenge();

  const motivationalMessages = [
    "Today's challenge awaits! Test your EMS knowledge.",
    'Keep your streak alive — one challenge at a time!',
    'Every day is a chance to improve your skills.',
    'Consistency beats intensity. Show up today!',
    'Your patients will thank you for studying today.',
  ];
  const todayMotivation = motivationalMessages[seededRandom(todayStr)() * motivationalMessages.length | 0];

  const handleStart = () => {
    setStartDate(true);
  };

  if (startDate) {
    return <DailyChallengeActive />;
  }

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto space-y-6">
      {/* Header Card */}
      <Card className="border-0 bg-gradient-to-br from-amber-500 to-orange-600 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIi8+PC9zdmc+')] opacity-50" />
        <CardContent className="p-6 relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-xl bg-white/20">
              <Zap className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold flex items-center gap-2">
                {t.daily.title}
                {currentStreak >= 3 && (
                  <Flame className="h-6 w-6 animate-ems-fire-burst" />
                )}
              </h1>
              <p className="text-amber-100 text-sm flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {new Date().toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
          </div>
          <p className="text-amber-100 text-sm">{todayMotivation}</p>
        </CardContent>
      </Card>

      {/* Stats with streak fire that grows */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="p-4 ems-card-hover-lift group">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 rounded-md bg-orange-50 dark:bg-orange-900/30 group-hover:scale-110 transition-transform">
              <Flame className={`h-4 w-4 text-orange-500 dark:text-orange-400 ${currentStreak >= 3 ? 'ems-fire-grow' : currentStreak >= 1 ? 'animate-ems-fire' : ''}`} style={{ transformOrigin: 'bottom center' }} />
            </div>
            <span className="text-xs text-muted-foreground font-medium">{t.daily.streak}</span>
          </div>
          <div className="flex items-center gap-2">
            <p className="text-2xl font-bold">{currentStreak}</p>
            {currentStreak >= 3 && (
              <span className={`text-lg ${currentStreak >= 7 ? 'ems-fire-grow' : 'animate-ems-fire-burst'}`} style={{ transformOrigin: 'bottom center' }}>🔥</span>
            )}
          </div>
          <p className="text-xs text-muted-foreground">day{currentStreak !== 1 ? 's' : ''}</p>
        </Card>

        <Card className="p-4 ems-card-hover-lift group">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 rounded-md bg-amber-50 dark:bg-amber-900/30 group-hover:scale-110 transition-transform">
              <Trophy className="h-4 w-4 text-amber-500 dark:text-amber-400" />
            </div>
            <span className="text-xs text-muted-foreground font-medium">{t.daily.streak}</span>
          </div>
          <p className="text-2xl font-bold">{bestStreak}</p>
          <p className="text-xs text-muted-foreground">day{bestStreak !== 1 ? 's' : ''}</p>
        </Card>
      </div>

      {/* Today's Focus Suggestion + Beat Your Best */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Today's Focus - which category to study based on weak areas */}
        <Card className="ems-card-hover-lift ems-card-depth">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-1.5 rounded-md bg-amber-50 dark:bg-amber-900/30">
                <Target className="h-4 w-4 text-amber-500 dark:text-amber-400" />
              </div>
              <span className="text-xs text-muted-foreground font-medium">{t.daily.subtitle}</span>
            </div>
            {(() => {
              const { getQuestionsByCategory } = useProgressStore.getState();
              const catStats = getQuestionsByCategory();
              const entries = Object.entries(catStats).filter(([_, s]) => s.total > 0);
              if (entries.length === 0) {
                return <p className="text-sm font-medium">Start assessing to discover your focus area</p>;
              }
              const sorted = entries.sort((a, b) => {
                const pctA = (a[1].correct / a[1].total) * 100;
                const pctB = (b[1].correct / b[1].total) * 100;
                return pctA - pctB;
              });
              const weakest = sorted[0];
              const pct = Math.round((weakest[1].correct / weakest[1].total) * 100);
              return (
                <>
                  <p className="text-sm font-semibold">{weakest[0]}</p>
                  <p className="text-xs text-muted-foreground">{pct}% accuracy — needs your attention</p>
                  <div className="mt-2 h-1.5 rounded-full bg-muted/60 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${pct >= 70 ? 'bg-emerald-500' : pct >= 50 ? 'bg-amber-500' : 'bg-red-500'} transition-all duration-500`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </>
              );
            })()}
          </CardContent>
        </Card>

        {/* Beat Your Best comparison */}
        <Card className="ems-card-hover-lift ems-card-depth">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-1.5 rounded-md bg-emerald-50 dark:bg-emerald-900/30">
                <Trophy className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
              </div>
              <span className="text-xs text-muted-foreground font-medium">{t.daily.starRating}</span>
            </div>
            {(() => {
              const challenges = useDailyChallengeStore.getState().completedChallenges;
              if (challenges.length === 0) {
                return <p className="text-sm font-medium">Complete today's challenge to start tracking!</p>;
              }
              const bestScore = Math.max(...challenges.map(c => c.score));
              const bestPct = Math.round((bestScore / (challenges[0]?.totalQuestions || 10)) * 100);
              const todayChallenge = challenges.find(c => c.date === getTodayString());
              const todayPct = todayChallenge ? Math.round((todayChallenge.score / todayChallenge.totalQuestions) * 100) : null;
              return (
                <>
                  <div className="flex items-baseline gap-3">
                    <div>
                      <p className="text-xs text-muted-foreground">Best Score</p>
                      <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">{bestPct}%</p>
                    </div>
                    {todayPct !== null && (
                      <>
                        <span className="text-muted-foreground">vs</span>
                        <div>
                          <p className="text-xs text-muted-foreground">Today</p>
                          <p className={`text-2xl font-bold ${todayPct >= bestPct ? 'text-emerald-600 dark:text-emerald-400' : 'text-muted-foreground'}`}>
                            {todayPct}%
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                  {todayPct !== null && todayPct >= bestPct && (
                    <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1">
                      🎉 New personal best!
                    </p>
                  )}
                </>
              );
            })()}
          </CardContent>
        </Card>
      </div>

      {/* Calendar Heat Map */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Calendar className="h-4 w-4 text-amber-500" />
            {t.daily.title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <CalendarHeatMap />
        </CardContent>
      </Card>

      {/* Today's Status */}
      {todayCompleted && todayData ? (
        <Card className="border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/10">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <CheckCircle2 className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
              <div>
                <h3 className="font-semibold text-emerald-700 dark:text-emerald-300">
                  {t.daily.completed}
                </h3>
                <p className="text-sm text-muted-foreground">
                  Come back tomorrow for a new challenge
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <span className="flex items-center gap-1.5">
                <StarRating stars={todayData.stars} size="md" />
              </span>
              <span className="flex items-center gap-1 text-muted-foreground">
                <Trophy className="h-4 w-4" />
                {todayData.score}/{todayData.totalQuestions}
              </span>
              <span className="flex items-center gap-1 text-muted-foreground">
                <Clock className="h-4 w-4" />
                {formatTime(todayData.timeSeconds)}
              </span>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-4">
            <div className="text-center space-y-3">
              <div className="p-3 rounded-full bg-amber-50 dark:bg-amber-900/20 w-fit mx-auto">
                <Zap className="h-8 w-8 text-amber-500 dark:text-amber-400" />
              </div>
              <h3 className="font-semibold">{t.daily.subtitle}</h3>
              <p className="text-sm text-muted-foreground">
                10 questions selected just for today. Answer them all to earn stars and keep your
                streak going!
              </p>
              <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <StarRating stars={1} size="sm" /> 70%&nbsp;&nbsp;
                  <StarRating stars={2} size="sm" /> 85%&nbsp;&nbsp;
                  <StarRating stars={3} size="sm" /> 95%
                </span>
              </div>
              <Button
                onClick={handleStart}
                className="bg-amber-500 hover:bg-amber-600 text-white gap-2 w-full"
                size="lg"
              >
                <Zap className="h-5 w-5" />
                {t.daily.startChallenge}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent Challenges */}
      {completedChallenges.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">{t.daily.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-64 overflow-y-auto custom-scrollbar">
              {[...completedChallenges]
                .reverse()
                .slice(0, 10)
                .map((challenge) => (
                  <div
                    key={challenge.date}
                    className="flex items-center justify-between py-2 border-b last:border-0"
                  >
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">
                        {new Date(challenge.date + 'T00:00:00').toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <StarRating stars={challenge.stars} />
                      <Badge variant="secondary" className="text-xs">
                        {challenge.score}/{challenge.totalQuestions}
                      </Badge>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Button
        variant="outline"
        onClick={() => setCurrentPage('home')}
        className="w-full gap-2"
      >
        <Home className="h-4 w-4" />
        {t.assessment.backToHome}
      </Button>
    </div>
  );
}

// ========== DAILY CHALLENGE ACTIVE ==========
function DailyChallengeActive() {
  const { setCurrentPage } = useAppStore();
  const { addQuestionAttempt } = useProgressStore();
  const { addCompletedChallenge, currentStreak } = useDailyChallengeStore();
  const { checkAndUnlockAchievements } = useAchievementStore();
  const { t } = useTranslation();

  const todayStr = getTodayString();
  const dailyQuestions = useMemo(() => getDailyQuestions(todayStr, 10), [todayStr]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [startTime] = useState(Date.now());
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showResults, setShowResults] = useState(false);

  // Timer counting up
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isComplete) {
        setElapsedSeconds(Math.floor((Date.now() - startTime) / 1000));
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [startTime, isComplete]);

  const currentQ = dailyQuestions[currentIndex];
  const totalQuestions = dailyQuestions.length;
  const progressPercent = ((currentIndex + 1) / totalQuestions) * 100;
  const currentAnswer = answers[currentIndex];
  const hasAnsweredCurrent = currentIndex in answers;

  const handleSelectAnswer = (answerIndex: number) => {
    if (hasAnsweredCurrent) return;
    setAnswers((prev) => ({ ...prev, [currentIndex]: answerIndex }));
    setShowExplanation(true);

    const isCorrect = answerIndex === currentQ.correctAnswer;
    addQuestionAttempt({
      questionId: currentQ.id,
      selectedAnswer: answerIndex,
      isCorrect,
      timestamp: Date.now(),
    });
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowExplanation(false);
    } else {
      setIsComplete(true);
      finishChallenge();
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setShowExplanation(false);
    }
  };

  const finishChallenge = () => {
    const timeSeconds = Math.floor((Date.now() - startTime) / 1000);
    let correct = 0;
    for (const [indexStr, answerIndex] of Object.entries(answers)) {
      const index = parseInt(indexStr, 10);
      if (dailyQuestions[index] && answerIndex === dailyQuestions[index].correctAnswer) {
        correct += 1;
      }
    }
    const percentage = Math.round((correct / totalQuestions) * 100);
    const stars = getStarRating(percentage);

    addCompletedChallenge({
      date: todayStr,
      score: correct,
      totalQuestions,
      timeSeconds,
      stars,
    });

    // Check achievements
    const progressStore = useProgressStore.getState();
    checkAndUnlockAchievements({
      totalQuestions: progressStore.totalQuestionsAnswered,
      correctAnswers: progressStore.correctAnswers,
      streakDays: progressStore.streakDays,
      scenariosCompleted: progressStore.scenarioAttempts.length,
      studyTimeSeconds: progressStore.totalStudyTimeSeconds,
      dailyStreak: currentStreak + 1,
      perfectAssessments: 0,
      categoriesAttempted: Object.keys(progressStore.getQuestionsByCategory()),
      sectionsVisited: [],
    });

    setShowResults(true);
  };

  // Results screen
  if (showResults) {
    const timeSeconds = Math.floor((Date.now() - startTime) / 1000);
    let correct = 0;
    for (const [indexStr, answerIndex] of Object.entries(answers)) {
      const index = parseInt(indexStr, 10);
      if (dailyQuestions[index] && answerIndex === dailyQuestions[index].correctAnswer) {
        correct += 1;
      }
    }
    const percentage = Math.round((correct / totalQuestions) * 100);
    const stars = getStarRating(percentage);

    const getResultMessage = (pct: number) => {
      if (pct >= 95) return 'Outstanding! You nailed it!';
      if (pct >= 85) return 'Great job! Almost perfect!';
      if (pct >= 70) return 'Good effort! Keep it up!';
      if (pct >= 50) return 'Not bad, but room for improvement!';
      return 'Keep studying — you can do better!';
    };

    return (
      <div className="p-4 md:p-6 max-w-2xl mx-auto space-y-6">
        <Card className="border-0 bg-gradient-to-br from-amber-500 to-orange-600 text-white overflow-hidden relative">
          {/* Sparkles for perfect score */}
          {percentage >= 95 && (
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {Array.from({ length: 8 }).map((_, i) => (
                <Sparkles
                  key={i}
                  className="absolute h-4 w-4 text-amber-200 ems-sparkle"
                  style={{
                    left: `${15 + (i * 10)}%`,
                    top: `${20 + (i % 3) * 20}%`,
                    animationDelay: `${i * 0.15}s`,
                  }}
                />
              ))}
            </div>
          )}
          <CardContent className="p-6 text-center relative z-10">
            <div className="flex justify-center mb-3">
              <StarRating stars={stars} size="lg" />
            </div>
            <p className="text-sm text-amber-100 mb-1">{t.daily.completed}</p>
            <p className="text-5xl font-bold mb-2">{percentage}%</p>
            <p className="text-amber-100">
              {correct} of {totalQuestions} correct
            </p>
            <p className="text-amber-200 text-sm mt-2">{getResultMessage(percentage)}</p>
            <div className="flex items-center justify-center gap-4 mt-4 text-sm text-amber-100">
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {formatTime(timeSeconds)}
              </span>
              <span className="flex items-center gap-1">
                <Flame className={`h-3.5 w-3.5 ${currentStreak >= 3 ? 'ems-fire-grow' : ''}`} />
                {currentStreak + 1} day streak
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Question Review */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">{t.exam.review}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
              {dailyQuestions.map((q, idx) => {
                const userAnswer = answers[idx];
                const isCorrect = userAnswer === q.correctAnswer;
                return (
                  <div key={q.id} className="space-y-1 pb-3 border-b last:border-0">
                    <div className="flex items-start gap-2">
                      {isCorrect ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">{q.question}</p>
                        {!isCorrect && (
                          <div className="mt-1 text-xs space-y-0.5">
                            <p className="text-red-600 dark:text-red-400">
                              Your answer: {q.options[userAnswer]}
                            </p>
                            <p className="text-emerald-600 dark:text-emerald-400">
                              Correct: {q.options[q.correctAnswer]}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => setCurrentPage('home')}
            className="flex-1 gap-2"
          >
            <Home className="h-4 w-4" />
            {t.assessment.backToHome}
          </Button>
          <Button
            onClick={() => setCurrentPage('achievements')}
            className="flex-1 bg-amber-500 hover:bg-amber-600 text-white gap-2"
          >
            <Trophy className="h-4 w-4" />
            {t.achievements.title}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto space-y-4">
      {/* Progress Bar with gradient + shimmer */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">
            Question {currentIndex + 1} of {totalQuestions}
          </span>
          <Badge variant="secondary" className="gap-1 ems-countdown-tick" key={elapsedSeconds}>
            <Clock className="h-3 w-3" />
            {formatTime(elapsedSeconds)}
          </Badge>
        </div>
        <div className="relative h-2.5 rounded-full bg-muted/60 overflow-hidden ems-shimmer-progress">
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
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
            <Badge
              variant="secondary"
              className="text-xs bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 gap-1"
            >
              <Zap className="h-3 w-3" />
              Daily
            </Badge>
          </div>
          <CardTitle className="text-base mt-2 leading-relaxed">
            {currentQ.question}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {/* Answer Options */}
          <div className="space-y-2">
            {currentQ.options.map((option, index) => {
              const letter = String.fromCharCode(65 + index);
              const isSelected = currentAnswer === index;
              const isCorrectOption = index === currentQ.correctAnswer;
              const showFeedback = hasAnsweredCurrent;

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
                optionClass += ' border-amber-500 bg-amber-50 dark:bg-amber-950/20 ems-answer-glow';
              } else {
                optionClass += ' border-transparent bg-muted/50 hover:bg-amber-50/30 hover:border-amber-200 dark:hover:bg-amber-950/10 hover:shadow-md hover:shadow-amber-500/5';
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
                        ? 'bg-amber-600 text-white'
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

          {/* Explanation */}
          {showExplanation && hasAnsweredCurrent && (
            <Card className="border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/10">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {currentQ.explanation}
                </p>
              </CardContent>
            </Card>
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
          {t.assessment.previous}
        </Button>

        <Button
          onClick={handleNext}
          disabled={!hasAnsweredCurrent}
          className="gap-1 bg-amber-500 hover:bg-amber-600 text-white"
        >
          {currentIndex === totalQuestions - 1 ? 'Finish' : 'Next'}
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

// ========== MAIN COMPONENT ==========
export function DailyChallenge() {
  return <DailyChallengeSetup />;
}
