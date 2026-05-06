'use client';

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
import { useState } from 'react';
import { useProgressStore } from '@/lib/store/progress-store';
import { questionCategories } from '@/lib/data';

export function ProgressPage() {
  const {
    totalQuestionsAnswered,
    correctAnswers,
    streakDays,
    totalStudyTimeSeconds,
    getOverallPercentage,
    getQuestionsByCategory,
    scenarioAttempts,
    resetProgress,
  } = useProgressStore();

  const [showResetDialog, setShowResetDialog] = useState(false);
  const [resetConfirmStep, setResetConfirmStep] = useState(0);

  const accuracy = getOverallPercentage();
  const studyMinutes = Math.floor(totalStudyTimeSeconds / 60);
  const studyHours = Math.floor(studyMinutes / 60);
  const studyDisplay =
    studyHours > 0 ? `${studyHours}h ${studyMinutes % 60}m` : `${studyMinutes}m`;

  const categoryStats = getQuestionsByCategory();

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

  return (
    <div className="p-4 md:p-6 max-w-3xl mx-auto space-y-6">
      <div className="animate-ems-slide-up">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <BarChart3 className="h-6 w-6 text-teal-600" />
          Progress
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Track your study progress and performance
        </p>
      </div>

      {/* Overall Stats - Gradient backgrounds, each different color */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Card className="p-4 border-0 bg-gradient-to-br from-teal-50 to-emerald-50 dark:from-teal-950/30 dark:to-emerald-950/30 shadow-sm hover:shadow-md transition-all duration-300 animate-ems-slide-up stagger-1">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-xl bg-gradient-to-br from-teal-100 to-emerald-100 dark:from-teal-900/40 dark:to-emerald-900/40">
              <CheckCircle2 className="h-4 w-4 text-teal-600 dark:text-teal-400" />
            </div>
          </div>
          <p className="text-2xl font-bold">{totalQuestionsAnswered}</p>
          <p className="text-xs text-muted-foreground">Questions answered</p>
        </Card>

        <Card className="p-4 border-0 bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-950/30 dark:to-green-950/30 shadow-sm hover:shadow-md transition-all duration-300 animate-ems-slide-up stagger-2">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-100 to-green-100 dark:from-emerald-900/40 dark:to-green-900/40">
              <Target className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            </div>
            {/* Trophy/medal for high accuracy */}
            {accuracy >= 80 && (
              <Trophy className="h-4 w-4 text-amber-500 animate-ems-float" />
            )}
          </div>
          <p className={`text-2xl font-bold ${getScoreColor(accuracy)}`}>{accuracy}%</p>
          <p className="text-xs text-muted-foreground">Accuracy</p>
        </Card>

        <Card className="p-4 border-0 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/30 dark:to-amber-950/30 shadow-sm hover:shadow-md transition-all duration-300 animate-ems-slide-up stagger-3">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-xl bg-gradient-to-br from-orange-100 to-amber-100 dark:from-orange-900/40 dark:to-amber-900/40">
              <Flame className={`h-4 w-4 text-orange-500 dark:text-orange-400 ${streakDays > 0 ? 'animate-ems-fire' : ''}`} />
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <p className="text-2xl font-bold">{streakDays}</p>
            {streakDays >= 3 && (
              <Zap className="h-5 w-5 text-amber-500 fill-amber-500 animate-ems-fire" />
            )}
          </div>
          <p className="text-xs text-muted-foreground">Day streak 🔥</p>
        </Card>

        <Card className="p-4 border-0 bg-gradient-to-br from-sky-50 to-cyan-50 dark:from-sky-950/30 dark:to-cyan-950/30 shadow-sm hover:shadow-md transition-all duration-300 animate-ems-slide-up stagger-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-xl bg-gradient-to-br from-sky-100 to-cyan-100 dark:from-sky-900/40 dark:to-cyan-900/40">
              <Clock className="h-4 w-4 text-sky-600 dark:text-sky-400" />
            </div>
          </div>
          <p className="text-2xl font-bold">{studyDisplay}</p>
          <p className="text-xs text-muted-foreground">Study time</p>
        </Card>
      </div>

      {/* Overall Accuracy Gauge */}
      <Card className="animate-ems-scale-in shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-center gap-6">
            {/* Circular progress indicator */}
            <div className="relative flex items-center justify-center shrink-0">
              <svg className="h-28 w-28 -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="8" className="text-muted/20" />
                <circle
                  cx="50" cy="50" r="42" fill="none"
                  stroke="url(#accuracyGrad)"
                  strokeWidth="8"
                  strokeDasharray={`${accuracy * 2.64} 264`}
                  strokeLinecap="round"
                  className="transition-all duration-1000"
                />
                <defs>
                  <linearGradient id="accuracyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0d9488" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute text-center">
                <p className={`text-2xl font-bold ${getScoreColor(accuracy)}`}>{accuracy}%</p>
                <p className="text-[10px] text-muted-foreground">Accuracy</p>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm mb-1">Overall Performance</h3>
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
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Category Breakdown - Gradient fills with animated progress */}
      <Card className="animate-ems-slide-up shadow-sm">
        <CardHeader className="pb-3">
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
              <div key={category} className={`animate-ems-slide-in-left stagger-${Math.min(idx + 1, 6)}`}>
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

      {/* Reset Progress - Warning colors */}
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

      {/* Reset Dialog - Confirmation step with animation */}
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
