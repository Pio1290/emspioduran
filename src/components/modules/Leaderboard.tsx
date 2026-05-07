'use client';

import { useState, useMemo, useCallback } from 'react';
import { useSyncExternalStore } from 'react';
import {
  Trophy,
  Medal,
  Clock,
  Target,
  Star,
  TrendingUp,
  Calendar,
  Award,
  Zap,
  BarChart3,
  Crown,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useTranslation } from '@/lib/i18n';

// Hydration-safe mount check
function useMounted() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

// ============ TYPES ============
export interface LeaderboardEntry {
  id: string;
  date: number;
  score: number; // percentage 0-100
  timeTakenSeconds: number;
  questionsAnswered: number;
  correctAnswers: number;
  category: string;
  mode: 'practice' | 'timed' | 'review';
}

// ============ LOCALSTORAGE HELPERS ============
function getLeaderboard(): LeaderboardEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem('ems-leaderboard');
    if (data) return JSON.parse(data);
  } catch {
    // ignore
  }
  return [];
}

function saveLeaderboard(entries: LeaderboardEntry[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('ems-leaderboard', JSON.stringify(entries));
  } catch {
    // ignore
  }
}

export function saveLeaderboardEntry(entry: LeaderboardEntry) {
  const entries = getLeaderboard();
  entries.push(entry);
  // Keep only last 100 entries
  if (entries.length > 100) entries.splice(0, entries.length - 100);
  saveLeaderboard(entries);
}

// ============ HELPERS ============
function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

// ============ COMPONENT ============
export function Leaderboard() {
  const { t } = useTranslation();
  const mounted = useMounted();
  const [refreshKey, setRefreshKey] = useState(0);
  const [isNewBest, setIsNewBest] = useState(false);

  // Load entries derived from localStorage + refreshKey
  const entries = useMemo(() => {
    if (!mounted) return [];
    return getLeaderboard();
  }, [mounted, refreshKey]);

  const refreshEntries = useCallback(() => {
    setRefreshKey((k) => k + 1);
  }, []);

  // ========= TOP SCORES: Fastest perfect scores (100% accuracy, fastest time) =========
  const topPerfectScores = useMemo(() => {
    return entries
      .filter((e) => e.score === 100)
      .sort((a, b) => a.timeTakenSeconds - b.timeTakenSeconds)
      .slice(0, 10);
  }, [entries]);

  // ========= PERSONAL BEST =========
  const personalBest = useMemo(() => {
    if (entries.length === 0) return null;
    return entries.reduce((best, e) =>
      e.score > best.score || (e.score === best.score && e.timeTakenSeconds < best.timeTakenSeconds)
        ? e
        : best
    , entries[0]);
  }, [entries]);

  // ========= AVERAGE STATS =========
  const averageStats = useMemo(() => {
    if (entries.length === 0) return { avgScore: 0, avgTimePerQ: 0, totalEntries: 0 };
    const totalScore = entries.reduce((sum, e) => sum + e.score, 0);
    const totalQuestions = entries.reduce((sum, e) => sum + e.questionsAnswered, 0);
    const totalTime = entries.reduce((sum, e) => sum + e.timeTakenSeconds, 0);
    return {
      avgScore: Math.round(totalScore / entries.length),
      avgTimePerQ: totalQuestions > 0 ? Math.round(totalTime / totalQuestions) : 0,
      totalEntries: entries.length,
    };
  }, [entries]);

  // ========= CATEGORY LEADERS =========
  const categoryLeaders = useMemo(() => {
    const leaders: Record<string, LeaderboardEntry> = {};
    entries.forEach((e) => {
      if (!leaders[e.category] || e.score > leaders[e.category].score) {
        leaders[e.category] = e;
      }
    });
    return Object.entries(leaders).sort((a, b) => b[1].score - a[1].score);
  }, [entries]);

  // ========= ALL SCORES SORTED =========
  const allScoresSorted = useMemo(() => {
    return [...entries].sort((a, b) => b.score - a.score || a.timeTakenSeconds - b.timeTakenSeconds);
  }, [entries]);

  // ========= RANK BADGE =========
  const getRankBadge = (rank: number) => {
    if (rank === 1) return { icon: <Crown className="h-5 w-5 text-yellow-500" />, color: 'from-yellow-400 to-amber-500', label: 'Gold' };
    if (rank === 2) return { icon: <Medal className="h-5 w-5 text-gray-400" />, color: 'from-gray-300 to-gray-400', label: 'Silver' };
    if (rank === 3) return { icon: <Award className="h-5 w-5 text-amber-700" />, color: 'from-amber-600 to-orange-700', label: 'Bronze' };
    return null;
  };

  if (!mounted) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-pulse text-muted-foreground">{t.common.loading}</div>
      </div>
    );
  }

  if (entries.length === 0) {
    return (
      <div className="p-4 md:p-6 max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="animate-ems-slide-up">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-gradient-to-br from-amber-500 to-yellow-600 shadow-lg shadow-amber-500/25">
              <Trophy className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-500 to-yellow-600 bg-clip-text text-transparent">
                {t.leaderboard.title}
              </h1>
              <p className="text-sm text-muted-foreground">
                {t.leaderboard.subtitle}
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Trophy className="h-16 w-16 text-muted-foreground/20 mb-4" />
          <h2 className="text-lg font-semibold text-muted-foreground">{t.common.noResults}</h2>
          <p className="text-sm text-muted-foreground/70 mt-1">
            {t.leaderboard.subtitle}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="animate-ems-slide-up">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-amber-500 to-yellow-600 shadow-lg shadow-amber-500/25">
            <Trophy className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-500 to-yellow-600 bg-clip-text text-transparent">
              {t.leaderboard.title}
            </h1>
            <p className="text-sm text-muted-foreground">
              {t.leaderboard.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Personal Best Card */}
      {personalBest && (
        <Card className={`animate-ems-slide-up border-2 ${isNewBest ? 'border-amber-400 dark:border-amber-600' : 'border-amber-200/50 dark:border-amber-800/50'}`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-500 shadow-lg shadow-amber-500/30">
                <Star className="h-8 w-8 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-amber-600 dark:text-amber-400 uppercase tracking-wide">
                  {t.leaderboard.personalBest}
                </p>
                <p className="text-3xl font-bold">{personalBest.score}%</p>
                <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {formatTime(personalBest.timeTakenSeconds)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Target className="h-3.5 w-3.5" />
                    {personalBest.correctAnswers}/{personalBest.questionsAnswered}
                  </span>
                  <span>{personalBest.category}</span>
                </div>
              </div>
              <Badge className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white border-0">
                <Crown className="h-3 w-3 mr-1" />
                Best
              </Badge>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Average Stats */}
      <div className="grid grid-cols-3 gap-3 animate-ems-slide-up stagger-1">
        <Card className="ems-card-hover-lift">
          <CardContent className="p-4 text-center">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 shadow-md mb-2">
              <BarChart3 className="h-5 w-5 text-white" />
            </div>
            <p className="text-xl font-bold">{averageStats.avgScore}%</p>
            <p className="text-xs text-muted-foreground">Avg Score</p>
          </CardContent>
        </Card>
        <Card className="ems-card-hover-lift">
          <CardContent className="p-4 text-center">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 shadow-md mb-2">
              <Clock className="h-5 w-5 text-white" />
            </div>
            <p className="text-xl font-bold">{averageStats.avgTimePerQ}s</p>
            <p className="text-xs text-muted-foreground">Avg Time/Q</p>
          </CardContent>
        </Card>
        <Card className="ems-card-hover-lift">
          <CardContent className="p-4 text-center">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 shadow-md mb-2">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <p className="text-xl font-bold">{averageStats.totalEntries}</p>
            <p className="text-xs text-muted-foreground">Total Quizzes</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs: Top Scores / Category Leaders / All Scores */}
      <Tabs defaultValue="top-scores" className="animate-ems-slide-up stagger-2">
        <TabsList className="w-full grid grid-cols-3">
          <TabsTrigger value="top-scores" className="gap-1.5 text-xs">
            <Crown className="h-3.5 w-3.5" />
            Top Perfect
          </TabsTrigger>
          <TabsTrigger value="category" className="gap-1.5 text-xs">
            <Target className="h-3.5 w-3.5" />
            By Category
          </TabsTrigger>
          <TabsTrigger value="all" className="gap-1.5 text-xs">
            <BarChart3 className="h-3.5 w-3.5" />
            All Scores
          </TabsTrigger>
        </TabsList>

        {/* Top Perfect Scores Tab */}
        <TabsContent value="top-scores" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Crown className="h-4 w-4 text-yellow-500" />
                Fastest Perfect Scores (100%)
              </CardTitle>
            </CardHeader>
            <CardContent>
              {topPerfectScores.length === 0 ? (
                <div className="text-center py-8">
                  <Trophy className="h-10 w-10 text-muted-foreground/20 mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">No perfect scores yet</p>
                  <p className="text-xs text-muted-foreground/70">Score 100% on a timed quiz to appear here!</p>
                </div>
              ) : (
                <div className="space-y-2 max-h-96 overflow-y-auto custom-scrollbar">
                  {topPerfectScores.map((entry, idx) => {
                    const rank = idx + 1;
                    const badge = getRankBadge(rank);
                    return (
                      <div
                        key={entry.id}
                        className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
                          rank <= 3
                            ? 'bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-950/20 dark:to-yellow-950/20 border border-amber-200/30 dark:border-amber-800/30'
                            : 'bg-muted/30'
                        }`}
                      >
                        {/* Rank */}
                        <div className="flex items-center justify-center w-8 h-8 shrink-0">
                          {badge ? (
                            badge.icon
                          ) : (
                            <span className="text-sm font-bold text-muted-foreground">{rank}</span>
                          )}
                        </div>
                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs capitalize">
                              {entry.category}
                            </Badge>
                            <Badge variant="secondary" className="text-xs capitalize">
                              {entry.mode}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {formatTime(entry.timeTakenSeconds)}
                            </span>
                            <span>{entry.questionsAnswered} questions</span>
                          </div>
                        </div>
                        {/* Score */}
                        <div className="text-right shrink-0">
                          <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">100%</p>
                          <p className="text-[10px] text-muted-foreground">{formatDate(entry.date)}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Category Leaders Tab */}
        <TabsContent value="category" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Target className="h-4 w-4 text-teal-600" />
                Best Score per Category
              </CardTitle>
            </CardHeader>
            <CardContent>
              {categoryLeaders.length === 0 ? (
                <div className="text-center py-8">
                  <Target className="h-10 w-10 text-muted-foreground/20 mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">No category data yet</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {categoryLeaders.map(([category, entry]) => (
                    <div
                      key={category}
                      className="flex items-center gap-3 p-3 rounded-xl bg-muted/30"
                    >
                      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-500 text-white text-sm font-bold shrink-0">
                        {category[0].toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{category}</p>
                        <div className="flex items-center gap-2 mt-0.5 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {formatTime(entry.timeTakenSeconds)}
                          </span>
                          <span>{entry.questionsAnswered} Q</span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-lg font-bold text-teal-600 dark:text-teal-400">{entry.score}%</p>
                        <p className="text-[10px] text-muted-foreground">{formatDate(entry.date)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* All Scores Tab */}
        <TabsContent value="all" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-teal-600" />
                  All Quiz Results
                </CardTitle>
                <Badge variant="outline" className="text-xs">
                  {entries.length} entries
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-96 overflow-y-auto custom-scrollbar">
                {allScoresSorted.map((entry, idx) => {
                  const rank = idx + 1;
                  const badge = getRankBadge(rank);
                  return (
                    <div
                      key={entry.id}
                      className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
                        rank <= 3 && entry.score >= 80
                          ? 'bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-950/20 dark:to-emerald-950/20 border border-teal-200/30 dark:border-teal-800/30'
                          : 'bg-muted/30'
                      }`}
                    >
                      {/* Rank */}
                      <div className="flex items-center justify-center w-7 h-7 shrink-0">
                        {badge && entry.score >= 80 ? (
                          badge.icon
                        ) : (
                          <span className="text-xs font-bold text-muted-foreground">{rank}</span>
                        )}
                      </div>
                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs capitalize">
                            {entry.category}
                          </Badge>
                          <Badge variant="secondary" className="text-xs">
                            {entry.mode}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 mt-0.5 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {formatTime(entry.timeTakenSeconds)}
                          </span>
                          <span>{entry.correctAnswers}/{entry.questionsAnswered}</span>
                        </div>
                      </div>
                      {/* Score */}
                      <div className="text-right shrink-0">
                        <p className={`text-lg font-bold ${
                          entry.score >= 80
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : entry.score >= 60
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-red-600 dark:text-red-400'
                        }`}>
                          {entry.score}%
                        </p>
                        <p className="text-[10px] text-muted-foreground">{formatDate(entry.date)}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Score Distribution */}
      <Card className="animate-ems-slide-up stagger-3">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-teal-600" />
            Score Distribution
          </CardTitle>
        </CardHeader>
        <CardContent>
          {(() => {
            const ranges = [
              { label: '90-100%', min: 90, max: 100, color: 'bg-emerald-500' },
              { label: '70-89%', min: 70, max: 89, color: 'bg-teal-500' },
              { label: '50-69%', min: 50, max: 69, color: 'bg-amber-500' },
              { label: '0-49%', min: 0, max: 49, color: 'bg-red-500' },
            ];
            const distribution = ranges.map((range) => ({
              ...range,
              count: entries.filter((e) => e.score >= range.min && e.score <= range.max).length,
            }));
            const maxCount = Math.max(...distribution.map((d) => d.count), 1);
            return (
              <div className="space-y-3">
                {distribution.map((range) => (
                  <div key={range.label} className="flex items-center gap-3">
                    <span className="w-16 text-xs font-medium text-muted-foreground">{range.label}</span>
                    <div className="flex-1 h-6 rounded-lg bg-muted/30 overflow-hidden relative">
                      <div
                        className={`h-full rounded-lg ${range.color} transition-all duration-700 ease-out`}
                        style={{ width: `${(range.count / maxCount) * 100}%` }}
                      />
                      {range.count > 0 && (
                        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-medium text-foreground/70">
                          {range.count}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            );
          })()}
        </CardContent>
      </Card>
    </div>
  );
}
