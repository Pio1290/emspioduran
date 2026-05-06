'use client';

import {
  BarChart3,
  CheckCircle2,
  XCircle,
  Clock,
  Flame,
  Target,
  BookOpen,
  Activity,
  RotateCcw,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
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
    questionAttempts,
    scenarioAttempts,
    bookmarkedQuestionIds,
    resetProgress,
  } = useProgressStore();

  const [showResetDialog, setShowResetDialog] = useState(false);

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

  return (
    <div className="p-4 md:p-6 max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <BarChart3 className="h-6 w-6 text-teal-600" />
          Progress
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Track your study progress and performance
        </p>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 rounded-md bg-teal-50 dark:bg-teal-900/30">
              <CheckCircle2 className="h-4 w-4 text-teal-600 dark:text-teal-400" />
            </div>
          </div>
          <p className="text-2xl font-bold">{totalQuestionsAnswered}</p>
          <p className="text-xs text-muted-foreground">Questions answered</p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 rounded-md bg-emerald-50 dark:bg-emerald-900/30">
              <Target className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>
          <p className="text-2xl font-bold">{accuracy}%</p>
          <p className="text-xs text-muted-foreground">Accuracy</p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 rounded-md bg-orange-50 dark:bg-orange-900/30">
              <Flame className="h-4 w-4 text-orange-500 dark:text-orange-400" />
            </div>
          </div>
          <p className="text-2xl font-bold">{streakDays}</p>
          <p className="text-xs text-muted-foreground">Day streak</p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 rounded-md bg-blue-50 dark:bg-blue-900/30">
              <Clock className="h-4 w-4 text-blue-500 dark:text-blue-400" />
            </div>
          </div>
          <p className="text-2xl font-bold">{studyDisplay}</p>
          <p className="text-xs text-muted-foreground">Study time</p>
        </Card>
      </div>

      {/* Category Breakdown */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-teal-600" />
            Performance by Category
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {questionCategories.map((category) => {
            const stats = categoryStats[category] || { total: 0, correct: 0 };
            const pct = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
            return (
              <div key={category}>
                <div className="flex items-center justify-between mb-1">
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
                <Progress value={pct} className="h-2" />
                <Separator className="mt-3 last:hidden" />
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Scenario Attempts */}
      <Card>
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
            <ScrollArea className="max-h-64">
              <div className="space-y-2">
                {scenarioAttempts.slice(-10).reverse().map((attempt, index) => (
                  <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
                    <div>
                      <p className="text-sm font-medium">{attempt.scenarioId}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(attempt.completedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-semibold ${getScoreColor(
                        attempt.totalChoices > 0
                          ? Math.round((attempt.correctChoices / attempt.totalChoices) * 100)
                          : 0
                      )}`}>
                        {attempt.correctChoices}/{attempt.totalChoices}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          )}
        </CardContent>
      </Card>

      {/* Reset Progress */}
      <Card className="border-red-200 dark:border-red-800">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-sm text-red-600 dark:text-red-400">Reset Progress</p>
              <p className="text-xs text-muted-foreground">
                Clear all study data and start fresh
              </p>
            </div>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => setShowResetDialog(true)}
              className="gap-1"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Reset Dialog */}
      <Dialog open={showResetDialog} onOpenChange={setShowResetDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reset All Progress?</DialogTitle>
            <DialogDescription>
              This will permanently delete all your study progress, including question attempts,
              scenario results, bookmarks, and study time. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setShowResetDialog(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                resetProgress();
                setShowResetDialog(false);
              }}
            >
              Reset Everything
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
