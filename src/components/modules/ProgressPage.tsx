'use client';

import { useMemo, useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  Clock,
  Flame,
  Target,
  BookOpen,
  Activity,
  RotateCcw,
  Trophy,
  Zap,
  TrendingUp,
  TrendingDown,
  Minus,
  Calendar,
  Milestone,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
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
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useProgressStore } from '@/lib/store/progress-store';
import { useTranslation } from '@/lib/i18n';
import { useDailyChallengeStore } from '@/lib/store/daily-challenge-store';
import { questionCategories, questions } from '@/lib/data';
import { useMounted } from '@/hooks/use-mounted';
import { Skeleton } from '@/components/ui/skeleton';

// Study Streak Calendar - GitHub-style contribution graph with month navigation
function StudyStreakCalendar() {
  const { questionAttempts } = useProgressStore();
  const { t } = useTranslation();
  const { completedChallenges } = useDailyChallengeStore();
  const [calendarOffset, setCalendarOffset] = useState(0);
  const today = new Date();

  // Build activity map: date -> count of questions answered
  const activityMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const attempt of questionAttempts) {
      const date = new Date(attempt.timestamp).toISOString().split('T')[0];
      map[date] = (map[date] || 0) + 1;
    }
    for (const c of completedChallenges) {
      map[c.date] = (map[c.date] || 0) + c.totalQuestions;
    }
    return map;
  }, [questionAttempts, completedChallenges]);

  // Max activity for intensity calculation
  const maxActivity = useMemo(() => {
    const vals = Object.values(activityMap);
    return vals.length > 0 ? Math.max(...vals) : 1;
  }, [activityMap]);

  // Calculate base date from offset
  const baseDate = useMemo(() => {
    const now = new Date();
    now.setMonth(now.getMonth() + calendarOffset);
    return now;
  }, [calendarOffset]);

  const monthLabel = baseDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  // Generate last 30 days
  const days = useMemo(() => {
    const result: { date: string; dayLabel: string; count: number; isToday: boolean }[] = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date(baseDate);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      result.push({
        date: dateStr,
        dayLabel: d.toLocaleDateString('en-US', { weekday: 'narrow' }),
        count: activityMap[dateStr] || 0,
        isToday: d.toDateString() === today.toDateString(),
      });
    }
    return result;
  }, [baseDate, activityMap, calendarOffset, questionAttempts, completedChallenges]);

  const getIntensityClass = (count: number, isToday: boolean) => {
    if (count === 0) {
      return isToday
        ? 'bg-teal-100 dark:bg-teal-900/30 border-2 border-teal-400 dark:border-teal-600'
        : 'bg-muted/30 dark:bg-muted/20';
    }
    const intensity = count / maxActivity;
    if (intensity <= 0.25) return 'bg-teal-200 dark:bg-teal-900/50';
    if (intensity <= 0.5) return 'bg-teal-300 dark:bg-teal-700/60';
    if (intensity <= 0.75) return 'bg-teal-400 dark:bg-teal-600/70';
    return 'bg-teal-500 dark:bg-teal-500';
  };

  return (
    <TooltipProvider delayDuration={200}>
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <button
            onClick={() => setCalendarOffset(prev => Math.max(prev - 1, -6))}
            className="ems-calendar-nav-btn p-1 rounded-md"
            disabled={calendarOffset <= -6}
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <span className="font-medium">{monthLabel}</span>
          <button
            onClick={() => setCalendarOffset(prev => Math.min(prev + 1, 0))}
            className="ems-calendar-nav-btn p-1 rounded-md"
            disabled={calendarOffset >= 0}
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Last 30 days</span>
          <div className="flex items-center gap-1.5">
            <span>Less</span>
            <div className="flex gap-0.5">
              <div className="w-3 h-3 rounded-sm bg-muted/30 dark:bg-muted/20" />
              <div className="w-3 h-3 rounded-sm bg-teal-200 dark:bg-teal-900/50" />
              <div className="w-3 h-3 rounded-sm bg-teal-300 dark:bg-teal-700/60" />
              <div className="w-3 h-3 rounded-sm bg-teal-500 dark:bg-teal-500" />
            </div>
            <span>More</span>
          </div>
        </div>
        <div className="grid grid-cols-10 gap-1 sm:grid-cols-15">
          {days.map((day) => (
            <Tooltip key={day.date}>
              <TooltipTrigger asChild>
                <div
                  className={`heatmap-cell aspect-square ${getIntensityClass(day.count, day.isToday)}`}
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
                  {day.count > 0 ? `${day.count} question${day.count !== 1 ? 's' : ''} answered` : 'No activity'}
                </p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </div>
    </TooltipProvider>
  );
}

// Weekly Activity Bar Chart
function WeeklyActivityChart() {
  const { questionAttempts } = useProgressStore();
  const today = new Date();

  const weeklyData = useMemo(() => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const result: { day: string; count: number; isToday: boolean }[] = [];

    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const dayName = days[d.getDay()];
      const count = questionAttempts.filter((a) => {
        const aDate = new Date(a.timestamp).toISOString().split('T')[0];
        return aDate === dateStr;
      }).length;
      result.push({ day: dayName, count, isToday: i === 0 });
    }
    return result;
  }, [today, questionAttempts]);

  const maxCount = Math.max(...weeklyData.map((d) => d.count), 1);

  return (
    <div className="space-y-2">
      <div className="flex items-end justify-between gap-1.5 h-24">
        {weeklyData.map((d, idx) => {
          const heightPct = d.count > 0 ? Math.max((d.count / maxCount) * 100, 8) : 4;
          return (
            <div key={idx} className="flex-1 flex flex-col items-center gap-1">
              <span className="text-[10px] font-medium text-muted-foreground">
                {d.count > 0 ? d.count : ''}
              </span>
              <div className="w-full relative" style={{ height: '72px' }}>
                <div
                  className={`absolute bottom-0 w-full rounded-t-md transition-all duration-500 animate-ems-bar-grow ${
                    d.isToday
                      ? 'bg-gradient-to-t from-teal-600 to-emerald-500'
                      : d.count > 0
                      ? 'bg-gradient-to-t from-teal-400 to-emerald-400 dark:from-teal-700 dark:to-emerald-600'
                      : 'bg-muted/30'
                  }`}
                  style={{
                    height: `${heightPct}%`,
                    animationDelay: `${idx * 0.08}s`,
                  }}
                />
              </div>
              <span className={`text-[10px] ${d.isToday ? 'font-bold text-teal-600 dark:text-teal-400' : 'text-muted-foreground'}`}>
                {d.day}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Performance Trend Indicator
function PerformanceTrend() {
  const { questionAttempts } = useProgressStore();
  const { t } = useTranslation();

  const trend = useMemo(() => {
    if (questionAttempts.length < 10) return { direction: 'stable' as const, label: t.progress.stable, detail: 'Answer 10+ questions to see trends' };

    // Split attempts into older and newer halves
    const mid = Math.floor(questionAttempts.length / 2);
    const older = questionAttempts.slice(0, mid);
    const newer = questionAttempts.slice(mid);

    const olderAccuracy = older.filter((a) => a.isCorrect).length / older.length * 100;
    const newerAccuracy = newer.filter((a) => a.isCorrect).length / newer.length * 100;
    const diff = newerAccuracy - olderAccuracy;

    if (diff > 5) return { direction: 'up' as const, label: t.progress.improving, detail: `+${Math.round(diff)}% accuracy in recent attempts`, olderAccuracy, newerAccuracy };
    if (diff < -5) return { direction: 'down' as const, label: t.progress.declining, detail: `${Math.round(diff)}% accuracy in recent attempts`, olderAccuracy, newerAccuracy };
    return { direction: 'stable' as const, label: t.progress.stable, detail: 'Consistent performance', olderAccuracy, newerAccuracy };
  }, [questionAttempts, t]);

  const trendConfig = {
    up: { icon: TrendingUp, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-950/20', border: 'border-emerald-200 dark:border-emerald-800' },
    down: { icon: TrendingDown, color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-950/20', border: 'border-red-200 dark:border-red-800' },
    stable: { icon: Minus, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-950/20', border: 'border-amber-200 dark:border-amber-800' },
  };

  const config = trendConfig[trend.direction];
  const Icon = config.icon;

  return (
    <div className={`flex items-center gap-3 p-3 rounded-xl ${config.bg} border ${config.border}`}>
      <Icon className={`h-5 w-5 ${config.color} shrink-0`} />
      <div className="flex-1 min-w-0">
        <p className={`font-semibold text-sm ${config.color}`}>{trend.label}</p>
        <p className="text-xs text-muted-foreground">{trend.detail}</p>
      </div>
      {trend.olderAccuracy !== undefined && (
        <div className="text-right shrink-0">
          <p className="text-xs text-muted-foreground">
            {Math.round(trend.olderAccuracy)}% → {Math.round(trend.newerAccuracy)}%
          </p>
        </div>
      )}
    </div>
  );
}

// Milestones Section
function Milestones() {
  const { totalQuestionsAnswered, correctAnswers, getOverallPercentage } = useProgressStore();
  const accuracy = getOverallPercentage();

  const milestones = useMemo(() => {
    const items: { label: string; current: number; target: number; unit: string; icon: React.ElementType }[] = [];

    // Questions milestones
    const questionTargets = [50, 100, 200, 500];
    const nextQTarget = questionTargets.find((t) => t > totalQuestionsAnswered);
    if (nextQTarget) {
      items.push({
        label: `${nextQTarget - totalQuestionsAnswered} more questions to ${nextQTarget} total`,
        current: totalQuestionsAnswered,
        target: nextQTarget,
        unit: 'questions',
        icon: BookOpen,
      });
    }

    // Accuracy milestones
    const accuracyTargets = [70, 80, 90];
    const nextATarget = accuracyTargets.find((t) => t > accuracy);
    if (nextATarget && totalQuestionsAnswered > 0) {
      items.push({
        label: `${nextATarget - accuracy}% accuracy improvement to reach ${nextATarget}%`,
        current: accuracy,
        target: nextATarget,
        unit: '%',
        icon: Target,
      });
    }

    // Study time milestones (in minutes)
    const studyMinutes = Math.floor(useProgressStore.getState().totalStudyTimeSeconds / 60);
    const timeTargets = [30, 60, 120, 300]; // minutes
    const nextTTarget = timeTargets.find((t) => t > studyMinutes);
    if (nextTTarget) {
      items.push({
        label: `${nextTTarget - studyMinutes} more minutes to ${nextTTarget >= 60 ? `${nextTTarget / 60}h` : `${nextTTarget}m`} study time`,
        current: studyMinutes,
        target: nextTTarget,
        unit: 'min',
        icon: Clock,
      });
    }

    return items.slice(0, 3); // Show max 3 milestones
  }, [totalQuestionsAnswered, accuracy]);

  if (milestones.length === 0) return null;

  return (
    <div className="space-y-2">
      {milestones.map((milestone, idx) => {
        const progressPct = Math.min((milestone.current / milestone.target) * 100, 100);
        const Icon = milestone.icon;
        return (
          <div key={idx} className="flex items-center gap-3 p-2.5 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
            <div className="p-1.5 rounded-lg bg-teal-100 dark:bg-teal-900/30 shrink-0">
              <Icon className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium truncate">{milestone.label}</p>
              <div className="flex items-center gap-2 mt-1">
                <Progress value={progressPct} className="h-1.5 flex-1" />
                <span className="text-[10px] text-muted-foreground shrink-0">
                  {milestone.current}/{milestone.target} {milestone.unit}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function ProgressPage() {
  const {
    totalQuestionsAnswered,
    correctAnswers,
    streakDays,
    totalStudyTimeSeconds,
    getOverallPercentage,
    getQuestionsByCategory,
    scenarioAttempts,
    questionAttempts,
    resetProgress,
  } = useProgressStore();
  const { completedChallenges } = useDailyChallengeStore();
  const mounted = useMounted();
  const { t } = useTranslation();

  const [showResetDialog, setShowResetDialog] = useState(false);
  const [resetConfirmStep, setResetConfirmStep] = useState(0);

  const accuracy = getOverallPercentage();
  const studyMinutes = Math.floor(totalStudyTimeSeconds / 60);
  const studyHours = Math.floor(studyMinutes / 60);
  const studyDisplay =
    studyHours > 0 ? `${studyHours}h ${studyMinutes % 60}m` : `${studyMinutes}m`;

  const categoryStats = getQuestionsByCategory();

  // Build a questionId -> difficulty map for lookup
  const questionDifficultyMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const q of questions) {
      map[q.id] = q.difficulty;
    }
    return map;
  }, []);

  // Difficulty breakdown stats
  const difficultyStats = useMemo(() => {
    const levels = [
      { key: 'easy', label: 'Easy', color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-100 dark:bg-emerald-900/30', barGradient: 'from-emerald-500 to-green-400', barBg: 'bg-emerald-100 dark:bg-emerald-900/20' },
      { key: 'medium', label: 'Medium', color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-100 dark:bg-amber-900/30', barGradient: 'from-amber-500 to-orange-400', barBg: 'bg-amber-100 dark:bg-amber-900/20' },
      { key: 'hard', label: 'Hard', color: 'text-red-600 dark:text-red-400', bg: 'bg-red-100 dark:bg-red-900/30', barGradient: 'from-red-500 to-rose-400', barBg: 'bg-red-100 dark:bg-red-900/20' },
    ];

    return levels.map((level) => {
      const attempts = questionAttempts.filter((a) => {
        const diff = questionDifficultyMap[a.questionId];
        return diff === level.key;
      });
      const total = attempts.length;
      const correct = attempts.filter((a) => a.isCorrect).length;
      const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
      return { ...level, total, correct, accuracy };
    });
  }, [questionAttempts, questionDifficultyMap]);

  // Time studied this week
  const weeklyStudyMinutes = useMemo(() => {
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    return questionAttempts.filter((a) => a.timestamp >= weekAgo.getTime()).length;
  }, [questionAttempts]);

  const getScoreColor = (pct: number) => {
    if (pct >= 80) return 'text-emerald-600 dark:text-emerald-400';
    if (pct >= 60) return 'text-amber-600 dark:text-amber-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getProgressGradient = (pct: number) => {
    if (pct >= 80) return 'from-emerald-500 to-green-500';
    if (pct >= 60) return 'from-amber-500 to-orange-500';
    return 'from-red-500 to-rose-500';
  };

  // Dynamic gradient for accuracy gauge based on score
  const getGaugeGradient = (pct: number) => {
    if (pct < 50) return { start: '#ef4444', end: '#f97316' }; // red to orange
    if (pct < 70) return { start: '#f59e0b', end: '#eab308' }; // amber to yellow
    return { start: '#0d9488', end: '#059669' }; // teal to emerald
  };

  const gaugeColors = getGaugeGradient(accuracy);

  return (
    <div className="p-4 md:p-6 max-w-3xl mx-auto space-y-6">
      <div className="animate-ems-slide-up">
        <h1 className="text-2xl font-bold flex items-center gap-2 ems-hero-text">
          <BarChart3 className="h-6 w-6 text-teal-600" />
          {t.progress.title}
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          {t.progress.subtitle}
        </p>
      </div>

      {/* Overall Stats */}
      {!mounted ? (
        /* Skeleton loading for stats cards */
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="p-4 ems-card-inner-shadow">
              <div className="flex items-center gap-2 mb-2">
                <Skeleton className="h-8 w-8 rounded-xl" />
              </div>
              <Skeleton className="h-8 w-16 mb-1" />
              <Skeleton className="h-3 w-24" />
            </Card>
          ))}
        </div>
      ) : (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Card className="p-4 border-0 bg-gradient-to-br from-teal-50 to-emerald-50 dark:from-teal-950/30 dark:to-emerald-950/30 shadow-sm hover-lift transition-all duration-300 animate-ems-slide-up ems-stagger-1 ems-card-depth ems-corner-accent">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-xl bg-gradient-to-br from-teal-100 to-emerald-100 dark:from-teal-900/40 dark:to-emerald-900/40">
              <CheckCircle2 className="h-4 w-4 text-teal-600 dark:text-teal-400" />
            </div>
          </div>
          <p className="text-3xl font-extrabold ems-stat-gradient">{totalQuestionsAnswered}</p>
          <p className="text-xs text-muted-foreground">{t.progress.questionsAnswered}</p>
        </Card>

        <Card className="p-4 border-0 bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-950/30 dark:to-green-950/30 shadow-sm hover-lift transition-all duration-300 animate-ems-slide-up ems-stagger-2 ems-card-depth ems-corner-accent">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-100 to-green-100 dark:from-emerald-900/40 dark:to-green-900/40">
              <Target className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            </div>
            {accuracy >= 80 && (
              <Trophy className="h-4 w-4 text-amber-500 animate-ems-float" />
            )}
          </div>
          <p className={`text-3xl font-extrabold ${getScoreColor(accuracy)}`}>{accuracy}%</p>
          <p className="text-xs text-muted-foreground">{t.progress.overallAccuracy}</p>
        </Card>

        <Card className="p-4 border-0 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/30 dark:to-amber-950/30 shadow-sm hover-lift transition-all duration-300 animate-ems-slide-up ems-stagger-3 ems-card-depth ems-corner-accent">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-xl bg-gradient-to-br from-orange-100 to-amber-100 dark:from-orange-900/40 dark:to-amber-900/40">
              <Flame className={`h-4 w-4 text-orange-500 dark:text-orange-400 ${streakDays > 0 ? 'animate-ems-fire' : ''}`} />
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <p className="text-3xl font-extrabold ems-stat-gradient">{streakDays}</p>
            {streakDays >= 3 && (
              <Zap className="h-5 w-5 text-amber-500 fill-amber-500 animate-ems-fire" />
            )}
          </div>
          <p className="text-xs text-muted-foreground">{t.progress.studyStreak} 🔥</p>
        </Card>

        <Card className="p-4 border-0 bg-gradient-to-br from-sky-50 to-cyan-50 dark:from-sky-950/30 dark:to-cyan-950/30 shadow-sm hover-lift transition-all duration-300 animate-ems-slide-up ems-stagger-4 ems-card-depth ems-corner-accent">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-xl bg-gradient-to-br from-sky-100 to-cyan-100 dark:from-sky-900/40 dark:to-cyan-900/40">
              <Clock className="h-4 w-4 text-sky-600 dark:text-sky-400" />
            </div>
          </div>
          <p className="text-3xl font-extrabold ems-stat-gradient">{studyDisplay}</p>
          <p className="text-xs text-muted-foreground">{t.progress.totalStudyTime}</p>
        </Card>
      </div>
      )}

      {/* Overall Accuracy Gauge - Dynamic color */}
      <Card className="animate-ems-scale-in shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-center gap-6">
            {/* Circular progress indicator with dynamic gradient */}
            <div className="relative flex items-center justify-center shrink-0">
              <svg className="h-28 w-28 -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="8" className="text-muted/20" />
                <circle
                  cx="50" cy="50" r="42" fill="none"
                  stroke="url(#accuracyGradDynamic)"
                  strokeWidth="8"
                  strokeDasharray={`${accuracy * 2.64} 264`}
                  strokeLinecap="round"
                  className="transition-all duration-1000"
                />
                <defs>
                  <linearGradient id="accuracyGradDynamic" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor={gaugeColors.start} />
                    <stop offset="100%" stopColor={gaugeColors.end} />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute text-center">
                <p className={`text-2xl font-bold ${getScoreColor(accuracy)}`}>{accuracy}%</p>
                <p className="text-[10px] text-muted-foreground">{t.progress.overallAccuracy}</p>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm mb-1">{t.progress.overallAccuracy}</h3>
              <p className="text-xs text-muted-foreground mb-3">
                {correctAnswers} correct out of {totalQuestionsAnswered} questions answered
              </p>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs">
                  <div className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="text-muted-foreground">{correctAnswers} correct</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="h-2 w-2 rounded-full bg-red-500" />
                  <span className="text-muted-foreground">{totalQuestionsAnswered - correctAnswers} incorrect</span>
                </div>
                <div className="flex items-center gap-2 text-xs mt-2">
                  <div className={`h-2 w-2 rounded-full ${accuracy < 50 ? 'bg-red-500' : accuracy < 70 ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                  <span className="text-muted-foreground">
                    {accuracy < 50 ? 'Needs improvement' : accuracy < 70 ? 'Getting there' : 'Great performance'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Grade Card - Estimated TESDA Performance Level */}
      <Card className="animate-ems-slide-up shadow-sm ems-glow-hover overflow-hidden">
        <CardContent className="p-5">
          <div className="flex items-center gap-4">
            <div className={`px-4 py-2 rounded-xl text-white font-bold text-lg shrink-0 ${
              accuracy >= 90 ? 'ems-grade-outstanding' : accuracy >= 80 ? 'ems-grade-very-good' : accuracy >= 70 ? 'ems-grade-good' : accuracy >= 60 ? 'ems-grade-fair' : 'ems-grade-needs-improvement'
            }`}>
              {accuracy >= 90 ? '⭐' : accuracy >= 80 ? '🎯' : accuracy >= 70 ? '✅' : accuracy >= 60 ? '📖' : '💪'}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm">TESDA Performance Level</h3>
              <p className={`text-lg font-bold ${
                accuracy >= 90 ? 'text-emerald-600 dark:text-emerald-400' : accuracy >= 80 ? 'text-teal-600 dark:text-teal-400' : accuracy >= 70 ? 'text-amber-600 dark:text-amber-400' : accuracy >= 60 ? 'text-orange-600 dark:text-orange-400' : 'text-red-600 dark:text-red-400'
              }`}>
                {accuracy >= 90 ? t.progress.outstanding : accuracy >= 80 ? t.progress.veryGood : accuracy >= 70 ? t.progress.good : accuracy >= 60 ? t.progress.fair : t.progress.needsImprovement}
              </p>
              <p className="text-xs text-muted-foreground">
                {accuracy >= 70 ? 'You meet TESDA competency standards' : 'Continue studying to meet TESDA standards'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Study Recommendations Card */}
      <Card className="animate-ems-slide-up shadow-sm ems-glow-hover">
        <CardHeader className="pb-3 ems-card-header-gradient">
          <CardTitle className="text-base flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-amber-500" />
            {t.progress.recommendations}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {totalQuestionsAnswered === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">
              Start answering questions to get personalized recommendations!
            </p>
          ) : (
            <div className="space-y-3">
              {(() => {
                const entries = Object.entries(categoryStats);
                const sorted = entries.sort((a, b) => {
                  const pctA = a[1].total > 0 ? (a[1].correct / a[1].total) * 100 : 101;
                  const pctB = b[1].total > 0 ? (b[1].correct / b[1].total) * 100 : 101;
                  return pctA - pctB;
                });
                const weakest = sorted.find(([_, s]) => s.total > 0);
                const unattempted = sorted.filter(([_, s]) => s.total === 0);
                const recommendations: { text: string; color: string; icon: React.ElementType }[] = [];
                if (weakest) {
                  const pct = Math.round((weakest[1].correct / weakest[1].total) * 100);
                  recommendations.push({
                    text: `Focus on ${weakest[0]} (${pct}% accuracy) — your weakest area`,
                    color: pct < 50 ? 'text-red-600 dark:text-red-400' : 'text-amber-600 dark:text-amber-400',
                    icon: Target,
                  });
                }
                if (unattempted.length > 0) {
                  recommendations.push({
                    text: `Try ${unattempted[0][0]} — you haven't attempted it yet`,
                    color: 'text-teal-600 dark:text-teal-400',
                    icon: BookOpen,
                  });
                }
                if (accuracy < 70) {
                  recommendations.push({
                    text: 'Review incorrect answers to identify knowledge gaps',
                    color: 'text-amber-600 dark:text-amber-400',
                    icon: Activity,
                  });
                }
                return recommendations.slice(0, 3).map((rec, i) => {
                  const Icon = rec.icon;
                  return (
                    <div key={i} className="flex items-start gap-3 p-2.5 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
                      <div className="p-1.5 rounded-lg bg-teal-100 dark:bg-teal-900/30 shrink-0 mt-0.5">
                        <Icon className={`h-3.5 w-3.5 ${rec.color}`} />
                      </div>
                      <p className="text-sm">{rec.text}</p>
                    </div>
                  );
                });
              })()}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Performance Trend */}
      <Card className="shadow-sm animate-ems-slide-up ems-glow-hover">
        <CardHeader className="pb-3 ems-card-header-gradient">
          <CardTitle className="text-base flex items-center gap-2">
            <Activity className="h-4 w-4 text-teal-600" />
            {t.progress.performanceTrend}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {mounted ? <PerformanceTrend /> : (
            <div className="space-y-2">
              <Skeleton className="h-12 w-full rounded-xl" />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Study Streak Calendar */}
      <Card className="shadow-sm animate-ems-slide-up ems-glow-hover">
        <CardHeader className="pb-3 ems-card-header-gradient">
          <CardTitle className="text-base flex items-center gap-2">
            <Calendar className="h-4 w-4 text-teal-600" />
            {t.progress.studyStreakCalendar}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {mounted ? <StudyStreakCalendar /> : (
            <div className="grid grid-cols-10 gap-1">
              {Array.from({ length: 30 }).map((_, i) => (
                <Skeleton key={i} className="aspect-square rounded-sm" />
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Weekly Activity + Time Studied This Week */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="shadow-sm animate-ems-slide-up ems-glow-hover">
          <CardHeader className="pb-3 ems-card-header-gradient">
            <CardTitle className="text-base flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-teal-600" />
              {t.progress.weeklyActivity}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {mounted ? <WeeklyActivityChart /> : (
              <div className="flex items-end justify-between gap-1.5 h-24">
                {Array.from({ length: 7 }).map((_, i) => (
                  <Skeleton key={i} className="flex-1 rounded-t-md" style={{ height: `${20 + Math.random() * 50}px` }} />
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="shadow-sm animate-ems-slide-up ems-glow-hover">
          <CardHeader className="pb-3 ems-card-header-gradient">
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="h-4 w-4 text-sky-600" />
              This Week
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="text-center p-4 rounded-xl bg-gradient-to-br from-sky-50 to-cyan-50 dark:from-sky-950/20 dark:to-cyan-950/20">
              <p className="text-3xl font-bold text-sky-700 dark:text-sky-400">{weeklyStudyMinutes}</p>
              <p className="text-sm text-muted-foreground">questions answered this week</p>
            </div>
            <div className="text-center p-3 rounded-xl bg-muted/30">
              <p className="text-lg font-semibold">{completedChallenges.length}</p>
              <p className="text-xs text-muted-foreground">daily challenges completed</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Milestones */}
      <Card className="shadow-sm animate-ems-slide-up ems-glow-hover">
        <CardHeader className="pb-3 ems-card-header-gradient">
          <CardTitle className="text-base flex items-center gap-2">
            <Milestone className="h-4 w-4 text-teal-600" />
            {t.progress.nextMilestone}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {totalQuestionsAnswered === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">
              Start answering questions to track your milestones!
            </p>
          ) : (
            <Milestones />
          )}
        </CardContent>
      </Card>

      {/* Category Breakdown */}
      <Card className="animate-ems-slide-up shadow-sm ems-glow-hover">
        <CardHeader className="pb-3 ems-card-header-gradient">
          <CardTitle className="text-base flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-teal-600" />
            Performance by Category
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {questionCategories.map((category, idx) => {
            const stats = categoryStats[category] || { total: 0, correct: 0 };
            const pct = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
            return (
              <div key={category} className={`animate-ems-slide-in-left ems-stagger-${Math.min((idx % 6) + 1, 6)}`}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium truncate mr-2">{category}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge variant="secondary" className="text-xs">
                      {stats.total}
                    </Badge>
                    <span className={`text-xs font-semibold w-10 text-right ${getScoreColor(pct)}`}>
                      {stats.total > 0 ? `${pct}%` : '—'}
                    </span>
                  </div>
                </div>
                <div className="relative h-2.5 rounded-full bg-muted/60 overflow-hidden">
                  <div
                    className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${getProgressGradient(pct)} animate-ems-progress-fill transition-all duration-500`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                {idx < questionCategories.length - 1 && <Separator className="mt-3" />}
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Difficulty Breakdown */}
      <Card className="animate-ems-slide-up shadow-sm ems-glow-hover">
        <CardHeader className="pb-3 ems-card-header-gradient">
          <CardTitle className="text-base flex items-center gap-2">
            <Target className="h-4 w-4 text-teal-600" />
            {t.progress.difficultyBreakdown}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {questionAttempts.length === 0 ? (
            <div className="text-center py-6">
              <div className="p-3 rounded-full bg-muted/30 w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                <Target className="h-5 w-5 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">Answer more questions to see breakdown</p>
              <p className="text-xs text-muted-foreground mt-1">Performance by Easy, Medium, and Hard levels</p>
            </div>
          ) : (
            <div className="space-y-4">
              {difficultyStats.map((level) => (
                <div key={level.key} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`px-2 py-0.5 rounded-md text-xs font-semibold ${level.color} ${level.bg}`}>
                        {level.label}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {level.total} question{level.total !== 1 ? 's' : ''}
                      </span>
                    </div>
                    <span className={`text-sm font-bold ${level.total > 0 ? level.color : 'text-muted-foreground'}`}>
                      {level.total > 0 ? `${level.accuracy}%` : '—'}
                    </span>
                  </div>
                  <div className={`relative h-3 rounded-full ${level.barBg} overflow-hidden`}>
                    {level.total > 0 && (
                      <div
                        className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${level.barGradient} animate-ems-progress-fill transition-all duration-500`}
                        style={{ width: `${level.accuracy}%` }}
                      />
                    )}
                  </div>
                  {level.total > 0 && (
                    <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                      <span>{level.correct} correct</span>
                      <span>{level.total - level.correct} incorrect</span>
                    </div>
                  )}
                </div>
              ))}
              {/* Summary */}
              {(() => {
                const withData = difficultyStats.filter((l) => l.total > 0);
                if (withData.length === 0) return null;
                const strongest = withData.reduce((a, b) => a.accuracy > b.accuracy ? a : b);
                return (
                  <div className="pt-2 mt-2 border-t border-border/50">
                    <p className="text-xs text-muted-foreground text-center">
                      Your strongest area: <span className={`font-semibold ${strongest.color}`}>{strongest.label}</span> ({strongest.accuracy}% accuracy)
                    </p>
                  </div>
                );
              })()}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Time Distribution Donut Chart */}
      <Card className="animate-ems-slide-up shadow-sm ems-glow-hover">
        <CardHeader className="pb-3 ems-card-header-gradient">
          <CardTitle className="text-base flex items-center gap-2">
            <Clock className="h-4 w-4 text-sky-600" />
            Time Distribution by Category
          </CardTitle>
        </CardHeader>
        <CardContent>
          {totalQuestionsAnswered === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">
              Answer questions to see your study time distribution
            </p>
          ) : (
            <div className="flex items-center gap-6">
              {/* SVG donut chart */}
              <div className="relative shrink-0">
                <svg className="h-32 w-32" viewBox="0 0 120 120">
                  {(() => {
                    const catEntries = Object.entries(categoryStats).filter(([_, s]) => s.total > 0);
                    if (catEntries.length === 0) return <circle cx="60" cy="60" r="48" fill="none" stroke="currentColor" strokeWidth="12" className="text-muted/20" />;
                    const total = catEntries.reduce((sum, [_, s]) => sum + s.total, 0);
                    const colors = ['#0d9488', '#059669', '#10b981', '#06b6d4', '#0ea5e9', '#6366f1', '#8b5cf6', '#a855f7', '#f59e0b', '#ef4444'];
                    let cumulativeOffset = 0;
                    const circumference = 2 * Math.PI * 48;
                    return catEntries.map(([cat, stats], i) => {
                      const pct = stats.total / total;
                      const dashArray = `${pct * circumference} ${(1 - pct) * circumference}`;
                      const offset = -cumulativeOffset * circumference;
                      cumulativeOffset += pct;
                      return (
                        <circle
                          key={cat}
                          cx="60" cy="60" r="48"
                          fill="none"
                          stroke={colors[i % colors.length]}
                          strokeWidth="12"
                          strokeDasharray={dashArray}
                          strokeDashoffset={offset}
                          className="ems-donut-segment"
                          transform="rotate(-90 60 60)"
                        />
                      );
                    });
                  })()}
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-sm font-bold">{totalQuestionsAnswered}</p>
                    <p className="text-[9px] text-muted-foreground">total</p>
                  </div>
                </div>
              </div>
              {/* Legend */}
              <div className="flex-1 min-w-0 space-y-1.5 max-h-36 overflow-y-auto custom-scrollbar">
                {Object.entries(categoryStats)
                  .filter(([_, s]) => s.total > 0)
                  .sort((a, b) => b[1].total - a[1].total)
                  .map(([cat, stats], i) => {
                    const colors = ['#0d9488', '#059669', '#10b981', '#06b6d4', '#0ea5e9', '#6366f1', '#8b5cf6', '#a855f7', '#f59e0b', '#ef4444'];
                    return (
                      <div key={cat} className="flex items-center gap-2">
                        <div className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: colors[i % colors.length] }} />
                        <span className="text-xs truncate flex-1">{cat}</span>
                        <span className="text-xs text-muted-foreground shrink-0">{stats.total}</span>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Scenario Attempts */}
      <Card className="animate-ems-slide-up stagger-1 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Activity className="h-4 w-4 text-red-500" />
            Scenario Attempts ({scenarioAttempts.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {scenarioAttempts.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">
              No scenarios completed yet
            </p>
          ) : (
            <ScrollArea className="max-h-64 custom-scrollbar">
              <div className="space-y-2">
                {scenarioAttempts.slice(-10).reverse().map((attempt, index) => {
                  const attemptPct = attempt.totalChoices > 0
                    ? Math.round((attempt.correctChoices / attempt.totalChoices) * 100)
                    : 0;
                  return (
                    <div key={index} className={`flex items-center justify-between p-2.5 rounded-xl bg-gradient-to-r from-muted/30 to-muted/10 hover:from-teal-50/50 hover:to-emerald-50/50 dark:hover:from-teal-950/10 dark:hover:to-emerald-950/10 transition-colors animate-ems-slide-in-left stagger-${Math.min(index + 1, 6)}`}>
                      <div>
                        <p className="text-sm font-medium">{attempt.scenarioId}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(attempt.completedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 rounded-full bg-muted/60 overflow-hidden">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${getProgressGradient(attemptPct)}`}
                            style={{ width: `${attemptPct}%` }}
                          />
                        </div>
                        <p className={`text-sm font-semibold ${getScoreColor(attemptPct)}`}>
                          {attempt.correctChoices}/{attempt.totalChoices}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          )}
        </CardContent>
      </Card>

      {/* Reset Progress */}
      <Card className="border-red-200/60 dark:border-red-800/60 bg-gradient-to-r from-red-50/50 to-rose-50/50 dark:from-red-950/10 dark:to-rose-950/10 animate-ems-slide-up stagger-2">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-sm text-red-600 dark:text-red-400 flex items-center gap-1.5">
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Progress
              </p>
              <p className="text-xs text-muted-foreground">
                Clear all study data and start fresh
              </p>
            </div>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => {
                setShowResetDialog(true);
                setResetConfirmStep(0);
              }}
              className="gap-1 shadow-lg shadow-red-500/20"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Reset Dialog */}
      <Dialog open={showResetDialog} onOpenChange={(open) => { setShowResetDialog(open); if (!open) setResetConfirmStep(0); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className={resetConfirmStep === 0 ? '' : 'text-red-600 dark:text-red-400'}>
              {resetConfirmStep === 0 ? 'Reset All Progress?' : 'Are you absolutely sure?'}
            </DialogTitle>
            <DialogDescription>
              {resetConfirmStep === 0
                ? 'This will permanently delete all your study progress, including question attempts, scenario results, bookmarks, and study time. This action cannot be undone.'
                : 'This is your last chance. All data will be permanently deleted and cannot be recovered.'}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => { setShowResetDialog(false); setResetConfirmStep(0); }}>
              Cancel
            </Button>
            {resetConfirmStep === 0 ? (
              <Button
                variant="destructive"
                onClick={() => setResetConfirmStep(1)}
                className="animate-ems-fade-in"
              >
                Continue
              </Button>
            ) : (
              <Button
                variant="destructive"
                onClick={() => {
                  resetProgress();
                  setShowResetDialog(false);
                  setResetConfirmStep(0);
                }}
                className="animate-ems-shake"
              >
                Reset Everything
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
