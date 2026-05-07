'use client';

import { useMemo } from 'react';
import { useSyncExternalStore } from 'react';
import {
  BarChart3,
  Clock,
  Target,
  Flame,
  Calendar,
  TrendingUp,
  TrendingDown,
  Minus,
  Brain,
  Zap,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useProgressStore } from '@/lib/store/progress-store';
import { questionCategories } from '@/lib/data';
import { useTranslation } from '@/lib/i18n';

// Hydration-safe mount check
function useMounted() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

// Helper: format seconds into readable time
function formatStudyTime(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const mins = Math.floor(seconds / 60);
  if (mins < 60) return `${mins}m`;
  const hours = Math.floor(mins / 60);
  const remMins = mins % 60;
  return `${hours}h ${remMins}m`;
}

// Helper: get date string for a given offset from today
function getDateString(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().split('T')[0];
}

// Helper: get day of week (0=Sun, 1=Mon, ..., 6=Sat)
function getDayOfWeek(dateStr: string): number {
  return new Date(dateStr).getDay();
}

export function StudyStats() {
  const { t } = useTranslation();
  const mounted = useMounted();
  const {
    questionAttempts,
    totalStudyTimeSeconds,
    totalQuestionsAnswered,
    correctAnswers,
    streakDays,
    scenarioAttempts,
    examHistory,
    quickQuizCorrect,
    quickQuizTotal,
  } = useProgressStore();

  // ========= KEY METRICS =========
  const overallAccuracy = totalQuestionsAnswered > 0
    ? Math.round((correctAnswers / totalQuestionsAnswered) * 100)
    : 0;

  // Count unique study days from question attempts
  const studyDaysSet = useMemo(() => {
    const days = new Set<string>();
    questionAttempts.forEach((a) => {
      days.add(new Date(a.timestamp).toISOString().split('T')[0]);
    });
    scenarioAttempts.forEach((a) => {
      days.add(new Date(a.completedAt).toISOString().split('T')[0]);
    });
    return days;
  }, [questionAttempts, scenarioAttempts]);

  const totalSessions = studyDaysSet.size;

  // Calculate longest streak from attempts
  const longestStreak = useMemo(() => {
    if (studyDaysSet.size === 0) return 0;
    const sortedDays = Array.from(studyDaysSet).sort();
    let maxStreak = 1;
    let currentStreak = 1;
    for (let i = 1; i < sortedDays.length; i++) {
      const prev = new Date(sortedDays[i - 1]);
      const curr = new Date(sortedDays[i]);
      const diffDays = Math.round(
        (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24)
      );
      if (diffDays === 1) {
        currentStreak++;
        maxStreak = Math.max(maxStreak, currentStreak);
      } else {
        currentStreak = 1;
      }
    }
    return maxStreak;
  }, [studyDaysSet]);

  // ========= HEAT MAP DATA (365 days) =========
  const heatMapData = useMemo(() => {
    const data: { date: string; count: number; dayOfWeek: number }[] = [];
    for (let i = 364; i >= 0; i--) {
      const dateStr = getDateString(i);
      const count = questionAttempts.filter(
        (a) => new Date(a.timestamp).toISOString().split('T')[0] === dateStr
      ).length;
      data.push({ date: dateStr, count, dayOfWeek: getDayOfWeek(dateStr) });
    }
    return data;
  }, [questionAttempts]);

  const maxHeatCount = useMemo(
    () => Math.max(...heatMapData.map((d) => d.count), 1),
    [heatMapData]
  );

  // ========= ACCURACY TREND (30 days) =========
  const accuracyTrend = useMemo(() => {
    const trend: { date: string; accuracy: number }[] = [];
    for (let i = 29; i >= 0; i--) {
      const dateStr = getDateString(i);
      const dayAttempts = questionAttempts.filter(
        (a) => new Date(a.timestamp).toISOString().split('T')[0] === dateStr
      );
      const total = dayAttempts.length;
      const correct = dayAttempts.filter((a) => a.isCorrect).length;
      trend.push({
        date: dateStr,
        accuracy: total > 0 ? Math.round((correct / total) * 100) : 0,
      });
    }
    return trend;
  }, [questionAttempts]);

  // ========= CATEGORY RADAR CHART =========
  const categoryRadarData = useMemo(() => {
    const catMap: Record<string, { total: number; correct: number }> = {};
    questionAttempts.forEach((a) => {
      const cat = a.questionId.split('-')[0];
      if (!catMap[cat]) catMap[cat] = { total: 0, correct: 0 };
      catMap[cat].total += 1;
      if (a.isCorrect) catMap[cat].correct += 1;
    });
    return questionCategories.map((cat) => ({
      category: cat,
      accuracy: catMap[cat] && catMap[cat].total > 0
        ? Math.round((catMap[cat].correct / catMap[cat].total) * 100)
        : 0,
    }));
  }, [questionAttempts]);

  // ========= STUDY TIME BY DAY OF WEEK =========
  const studyTimeByDay = useMemo(() => {
    const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const daySeconds = [0, 0, 0, 0, 0, 0, 0];
    // Distribute total study time proportionally based on activity per day
    const dayActivity = [0, 0, 0, 0, 0, 0, 0];
    questionAttempts.forEach((a) => {
      const dow = new Date(a.timestamp).getDay();
      dayActivity[dow] += 1;
    });
    const totalActivity = dayActivity.reduce((s, v) => s + v, 0) || 1;
    dayActivity.forEach((act, idx) => {
      daySeconds[idx] = Math.round((act / totalActivity) * totalStudyTimeSeconds);
    });
    return dayLabels.map((label, idx) => ({
      day: label,
      seconds: daySeconds[idx],
      activity: dayActivity[idx],
    }));
  }, [questionAttempts, totalStudyTimeSeconds]);

  const maxDaySeconds = Math.max(...studyTimeByDay.map((d) => d.seconds), 1);

  // ========= WEEKLY COMPARISON =========
  const weeklyComparison = useMemo(() => {
    const thisWeekStart = new Date();
    thisWeekStart.setDate(thisWeekStart.getDate() - thisWeekStart.getDay());
    thisWeekStart.setHours(0, 0, 0, 0);

    const lastWeekStart = new Date(thisWeekStart);
    lastWeekStart.setDate(lastWeekStart.getDate() - 7);

    const thisWeekAttempts = questionAttempts.filter(
      (a) => new Date(a.timestamp) >= thisWeekStart
    );
    const lastWeekAttempts = questionAttempts.filter((a) => {
      const t = new Date(a.timestamp);
      return t >= lastWeekStart && t < thisWeekStart;
    });

    const thisAccuracy = thisWeekAttempts.length > 0
      ? Math.round((thisWeekAttempts.filter((a) => a.isCorrect).length / thisWeekAttempts.length) * 100)
      : 0;
    const lastAccuracy = lastWeekAttempts.length > 0
      ? Math.round((lastWeekAttempts.filter((a) => a.isCorrect).length / lastWeekAttempts.length) * 100)
      : 0;

    return {
      thisWeek: { questions: thisWeekAttempts.length, accuracy: thisAccuracy },
      lastWeek: { questions: lastWeekAttempts.length, accuracy: lastAccuracy },
      questionDiff: thisWeekAttempts.length - lastWeekAttempts.length,
      accuracyDiff: thisAccuracy - lastAccuracy,
    };
  }, [questionAttempts]);

  // ========= SVG Radar Chart Helper =========
  const radarPoints = useMemo(() => {
    const numAxes = categoryRadarData.length;
    const angleStep = (2 * Math.PI) / numAxes;
    const center = 100;
    const maxRadius = 80;
    const points = categoryRadarData.map((d, i) => {
      const angle = i * angleStep - Math.PI / 2;
      const r = (d.accuracy / 100) * maxRadius;
      return {
        x: center + r * Math.cos(angle),
        y: center + r * Math.sin(angle),
        labelX: center + (maxRadius + 18) * Math.cos(angle),
        labelY: center + (maxRadius + 18) * Math.sin(angle),
        accuracy: d.accuracy,
        category: d.category,
      };
    });
    return points;
  }, [categoryRadarData]);

  if (!mounted) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-pulse text-muted-foreground">{t.common.loading}</div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="animate-ems-slide-up">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 shadow-lg shadow-teal-500/25">
            <BarChart3 className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
              {t.stats.title}
            </h1>
            <p className="text-sm text-muted-foreground">
              {t.stats.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Key Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 animate-ems-slide-up">
        {[
          { icon: Clock, label: 'Study Time', value: formatStudyTime(totalStudyTimeSeconds), color: 'from-teal-500 to-emerald-500' },
          { icon: Target, label: 'Questions', value: String(totalQuestionsAnswered), color: 'from-emerald-500 to-green-500' },
          { icon: Brain, label: 'Avg Accuracy', value: `${overallAccuracy}%`, color: 'from-cyan-500 to-teal-500' },
          { icon: Flame, label: 'Longest Streak', value: `${longestStreak}d`, color: 'from-orange-500 to-amber-500' },
          { icon: Calendar, label: 'Total Sessions', value: String(totalSessions), color: 'from-amber-500 to-yellow-500' },
        ].map((metric) => (
          <Card key={metric.label} className="ems-card-hover-lift">
            <CardContent className="p-4 text-center">
              <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${metric.color} shadow-md mb-2`}>
                <metric.icon className="h-5 w-5 text-white" />
              </div>
              <p className="text-xl font-bold">{metric.value}</p>
              <p className="text-xs text-muted-foreground">{metric.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Weekly Comparison */}
      <Card className="animate-ems-slide-up stagger-1">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-teal-600" />
            Weekly Comparison
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-gradient-to-br from-teal-50 to-emerald-50 dark:from-teal-950/20 dark:to-emerald-950/20 border border-teal-200/30 dark:border-teal-800/30">
              <p className="text-xs text-muted-foreground mb-1">This Week</p>
              <p className="text-2xl font-bold">{weeklyComparison.thisWeek.questions} <span className="text-sm font-normal text-muted-foreground">questions</span></p>
              <p className="text-sm font-medium text-teal-600 dark:text-teal-400">{weeklyComparison.thisWeek.accuracy}% accuracy</p>
            </div>
            <div className="p-4 rounded-xl bg-muted/50 border border-border/30">
              <p className="text-xs text-muted-foreground mb-1">Last Week</p>
              <p className="text-2xl font-bold">{weeklyComparison.lastWeek.questions} <span className="text-sm font-normal text-muted-foreground">questions</span></p>
              <p className="text-sm font-medium text-muted-foreground">{weeklyComparison.lastWeek.accuracy}% accuracy</p>
            </div>
          </div>
          <div className="flex items-center gap-4 mt-3 pt-3 border-t border-border/30">
            <div className="flex items-center gap-1.5">
              {weeklyComparison.questionDiff >= 0 ? (
                <TrendingUp className="h-4 w-4 text-emerald-500" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-500" />
              )}
              <span className={`text-sm font-medium ${weeklyComparison.questionDiff >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                {weeklyComparison.questionDiff >= 0 ? '+' : ''}{weeklyComparison.questionDiff} questions
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              {weeklyComparison.accuracyDiff >= 0 ? (
                <TrendingUp className="h-4 w-4 text-emerald-500" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-500" />
              )}
              <span className={`text-sm font-medium ${weeklyComparison.accuracyDiff >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                {weeklyComparison.accuracyDiff >= 0 ? '+' : ''}{weeklyComparison.accuracyDiff}% accuracy
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Study Heat Map */}
      <Card className="animate-ems-slide-up stagger-2">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Calendar className="h-4 w-4 text-teal-600" />
            Study Activity (365 Days)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto custom-scrollbar">
            <div className="inline-flex flex-col gap-[3px] min-w-[700px]">
              {/* Day labels */}
              <div className="flex gap-[3px] items-start">
                <div className="w-8 shrink-0" />
                {Array.from({ length: 53 }, (_, weekIdx) => (
                  <div key={weekIdx} className="w-[13px] shrink-0 text-[9px] text-muted-foreground/60 text-center">
                    {weekIdx % 4 === 0 ? getDateString(364 - weekIdx * 7).slice(5) : ''}
                  </div>
                ))}
              </div>
              {/* Heat map rows (7 rows = 7 days) */}
              {[0, 1, 2, 3, 4, 5, 6].map((dow) => (
                <div key={dow} className="flex gap-[3px] items-center">
                  <div className="w-8 shrink-0 text-[9px] text-muted-foreground/60">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][dow]}
                  </div>
                  {heatMapData
                    .filter((d) => d.dayOfWeek === dow)
                    .map((d, idx) => {
                      const intensity = d.count === 0 ? 0 : Math.ceil((d.count / maxHeatCount) * 4);
                      const colors = [
                        'bg-muted/30 dark:bg-muted/20',
                        'bg-teal-200 dark:bg-teal-900/60',
                        'bg-teal-400 dark:bg-teal-700',
                        'bg-emerald-500 dark:bg-emerald-600',
                        'bg-emerald-700 dark:bg-emerald-500',
                      ];
                      return (
                        <div
                          key={`${dow}-${idx}`}
                          className={`w-[13px] h-[13px] rounded-[2px] transition-colors duration-200 ${colors[intensity]}`}
                          title={`${d.date}: ${d.count} questions`}
                        />
                      );
                    })}
                </div>
              ))}
            </div>
          </div>
          {/* Legend */}
          <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
            <span>Less</span>
            {[0, 1, 2, 3, 4].map((level) => {
              const colors = [
                'bg-muted/30 dark:bg-muted/20',
                'bg-teal-200 dark:bg-teal-900/60',
                'bg-teal-400 dark:bg-teal-700',
                'bg-emerald-500 dark:bg-emerald-600',
                'bg-emerald-700 dark:bg-emerald-500',
              ];
              return <div key={level} className={`w-[13px] h-[13px] rounded-[2px] ${colors[level]}`} />;
            })}
            <span>More</span>
          </div>
        </CardContent>
      </Card>

      {/* Accuracy Trend + Category Radar side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Accuracy Trend Chart (30 days) */}
        <Card className="animate-ems-slide-up stagger-3">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Target className="h-4 w-4 text-teal-600" />
              Accuracy Trend (30 Days)
            </CardTitle>
          </CardHeader>
          <CardContent>
            {accuracyTrend.every((d) => d.accuracy === 0) ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <Target className="h-8 w-8 text-muted-foreground/30 mb-2" />
                <p className="text-sm text-muted-foreground">No accuracy data yet</p>
                <p className="text-xs text-muted-foreground/70">Complete assessments to see your trend</p>
              </div>
            ) : (
              <div className="relative h-40">
                {/* Y-axis labels */}
                <div className="absolute left-0 top-0 bottom-4 w-8 flex flex-col justify-between text-[9px] text-muted-foreground/60">
                  <span>100%</span>
                  <span>75%</span>
                  <span>50%</span>
                  <span>25%</span>
                  <span>0%</span>
                </div>
                {/* Chart area */}
                <div className="ml-9 h-full relative">
                  {/* Grid lines */}
                  {[0, 25, 50, 75, 100].map((pct) => (
                    <div
                      key={pct}
                      className="absolute left-0 right-0 border-t border-dashed border-muted-foreground/10"
                      style={{ bottom: `${(pct / 100) * 100}%` }}
                    />
                  ))}
                  {/* Bars */}
                  <div className="flex items-end gap-[2px] h-[calc(100%-16px)]">
                    {accuracyTrend.map((d, idx) => {
                      const barHeight = d.accuracy > 0 ? Math.max(d.accuracy, 4) : 2;
                      const barColor = d.accuracy >= 80
                        ? 'bg-gradient-to-t from-emerald-500 to-emerald-400'
                        : d.accuracy >= 60
                        ? 'bg-gradient-to-t from-teal-500 to-teal-400'
                        : d.accuracy >= 40
                        ? 'bg-gradient-to-t from-amber-500 to-amber-400'
                        : d.accuracy > 0
                        ? 'bg-gradient-to-t from-red-500 to-red-400'
                        : 'bg-muted/20';
                      return (
                        <div
                          key={idx}
                          className="flex-1 min-w-[5px] rounded-t-sm transition-all duration-300"
                          style={{ height: `${barHeight}%` }}
                          title={`${d.date}: ${d.accuracy}%`}
                        >
                          <div className={`w-full h-full rounded-t-sm ${barColor}`} />
                        </div>
                      );
                    })}
                  </div>
                  {/* X-axis: show every 5th label */}
                  <div className="flex gap-[2px] mt-1">
                    {accuracyTrend.map((d, idx) => (
                      <div key={idx} className="flex-1 text-center min-w-[5px]">
                        {idx % 7 === 0 && (
                          <span className="text-[8px] text-muted-foreground/60">{d.date.slice(8)}</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Category Radar Chart */}
        <Card className="animate-ems-slide-up stagger-4">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Zap className="h-4 w-4 text-teal-600" />
              Category Strength
            </CardTitle>
          </CardHeader>
          <CardContent>
            {categoryRadarData.every((d) => d.accuracy === 0) ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <Zap className="h-8 w-8 text-muted-foreground/30 mb-2" />
                <p className="text-sm text-muted-foreground">No category data yet</p>
                <p className="text-xs text-muted-foreground/70">Answer questions to see your strengths</p>
              </div>
            ) : (
              <div className="flex justify-center">
                <svg viewBox="0 0 200 200" className="w-full max-w-[280px] h-auto">
                  {/* Grid circles */}
                  {[20, 40, 60, 80, 100].map((pct) => {
                    const r = (pct / 100) * 80;
                    const points = categoryRadarData.map((_, i) => {
                      const angle = (i * 2 * Math.PI) / categoryRadarData.length - Math.PI / 2;
                      return `${100 + r * Math.cos(angle)},${100 + r * Math.sin(angle)}`;
                    }).join(' ');
                    return (
                      <polygon
                        key={pct}
                        points={points}
                        fill="none"
                        stroke="currentColor"
                        className="text-muted-foreground/10"
                        strokeWidth="0.5"
                      />
                    );
                  })}
                  {/* Axis lines */}
                  {categoryRadarData.map((_, i) => {
                    const angle = (i * 2 * Math.PI) / categoryRadarData.length - Math.PI / 2;
                    return (
                      <line
                        key={i}
                        x1="100" y1="100"
                        x2={100 + 80 * Math.cos(angle)}
                        y2={100 + 80 * Math.sin(angle)}
                        stroke="currentColor"
                        className="text-muted-foreground/10"
                        strokeWidth="0.5"
                      />
                    );
                  })}
                  {/* Data polygon */}
                  <polygon
                    points={radarPoints.map((p) => `${p.x},${p.y}`).join(' ')}
                    fill="url(#radarGradient)"
                    stroke="url(#radarStroke)"
                    strokeWidth="1.5"
                    opacity="0.8"
                  />
                  <defs>
                    <linearGradient id="radarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#0d9488" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#059669" stopOpacity="0.3" />
                    </linearGradient>
                    <linearGradient id="radarStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#0d9488" />
                      <stop offset="100%" stopColor="#059669" />
                    </linearGradient>
                  </defs>
                  {/* Data points */}
                  {radarPoints.map((p, i) => (
                    <circle key={i} cx={p.x} cy={p.y} r="2.5" fill="#0d9488" stroke="white" strokeWidth="0.5" />
                  ))}
                  {/* Labels */}
                  {radarPoints.map((p, i) => {
                    const shortLabel = p.category.length > 10
                      ? p.category.slice(0, 8) + '...'
                      : p.category;
                    return (
                      <text
                        key={i}
                        x={p.labelX}
                        y={p.labelY}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="fill-muted-foreground text-[7px] font-medium"
                      >
                        {shortLabel}
                      </text>
                    );
                  })}
                </svg>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Study Time by Day of Week */}
      <Card className="animate-ems-slide-up stagger-5">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Clock className="h-4 w-4 text-teal-600" />
            Study Time by Day of Week
          </CardTitle>
        </CardHeader>
        <CardContent>
          {studyTimeByDay.every((d) => d.seconds === 0) ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <Clock className="h-8 w-8 text-muted-foreground/30 mb-2" />
              <p className="text-sm text-muted-foreground">No study time recorded yet</p>
              <p className="text-xs text-muted-foreground/70">Start studying to see your patterns</p>
            </div>
          ) : (
            <div className="space-y-2">
              {studyTimeByDay.map((d) => {
                const pct = maxDaySeconds > 0 ? (d.seconds / maxDaySeconds) * 100 : 0;
                return (
                  <div key={d.day} className="flex items-center gap-3">
                    <span className="w-8 text-xs font-medium text-muted-foreground">{d.day}</span>
                    <div className="flex-1 h-6 rounded-lg bg-muted/30 overflow-hidden relative">
                      <div
                        className="h-full rounded-lg bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-700 ease-out"
                        style={{ width: `${Math.max(pct, 2)}%` }}
                      />
                      {d.seconds > 0 && (
                        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-medium text-foreground/70">
                          {formatStudyTime(d.seconds)}
                        </span>
                      )}
                    </div>
                    <Badge variant="outline" className="text-[10px] min-w-[40px] justify-center">
                      {d.activity} Q
                    </Badge>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Additional stats summary */}
      <Card className="animate-ems-slide-up stagger-6">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Detailed Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="text-center p-3 rounded-xl bg-muted/30">
              <p className="text-lg font-bold text-teal-600 dark:text-teal-400">{scenarioAttempts.length}</p>
              <p className="text-xs text-muted-foreground">Scenarios Completed</p>
            </div>
            <div className="text-center p-3 rounded-xl bg-muted/30">
              <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{examHistory.length}</p>
              <p className="text-xs text-muted-foreground">Practice Exams</p>
            </div>
            <div className="text-center p-3 rounded-xl bg-muted/30">
              <p className="text-lg font-bold text-amber-600 dark:text-amber-400">{quickQuizTotal}</p>
              <p className="text-xs text-muted-foreground">Quick Quiz Answers</p>
            </div>
            <div className="text-center p-3 rounded-xl bg-muted/30">
              <p className="text-lg font-bold text-cyan-600 dark:text-cyan-400">
                {quickQuizTotal > 0 ? Math.round((quickQuizCorrect / quickQuizTotal) * 100) : 0}%
              </p>
              <p className="text-xs text-muted-foreground">Quick Quiz Accuracy</p>
            </div>
          </div>
          {/* Category accuracy breakdown */}
          <div className="mt-4 space-y-2">
            <p className="text-sm font-semibold text-muted-foreground">Per-Category Accuracy</p>
            {categoryRadarData.map((cat) => (
              <div key={cat.category} className="flex items-center gap-3">
                <span className="text-xs w-28 truncate text-muted-foreground">{cat.category}</span>
                <div className="flex-1">
                  <Progress value={cat.accuracy} className="h-2" />
                </div>
                <span className="text-xs font-medium w-10 text-right">
                  {cat.accuracy}%
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
