'use client';

import {
  ClipboardCheck,
  Activity,
  BookOpen,
  Radio,
  Download,
  WifiOff,
  Flame,
  Clock,
  Target,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Zap,
  Bookmark,
  Trophy,
  Star,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { useAppStore } from '@/lib/store/app-store';
import { useProgressStore } from '@/lib/store/progress-store';
import { useDailyChallengeStore } from '@/lib/store/daily-challenge-store';
import { useAchievementStore } from '@/lib/store/achievement-store';
import { usePWA } from '@/hooks/use-pwa';
import { questionCategories } from '@/lib/data';

export function HomePage() {
  const { setCurrentPage } = useAppStore();
  const {
    totalQuestionsAnswered,
    correctAnswers,
    streakDays,
    totalStudyTimeSeconds,
    bookmarkedQuestionIds,
    getOverallPercentage,
    getQuestionsByCategory,
  } = useProgressStore();
  const { isTodayCompleted, currentStreak } = useDailyChallengeStore();
  const { achievements, unlockedCount, totalCount } = useAchievementStore();
  const { isInstallable, install, isOnline } = usePWA();

  const accuracy = getOverallPercentage();
  const studyMinutes = Math.floor(totalStudyTimeSeconds / 60);
  const studyHours = Math.floor(studyMinutes / 60);
  const studyDisplay =
    studyHours > 0 ? `${studyHours}h ${studyMinutes % 60}m` : `${studyMinutes}m`;

  const categoryStats = getQuestionsByCategory();
  const dailyCompleted = isTodayCompleted();
  const unlockedAchievements = unlockedCount();
  const totalAchievements = totalCount();
  const achievementPct = totalAchievements > 0 ? Math.round((unlockedAchievements / totalAchievements) * 100) : 0;

  // Get recently unlocked achievements (last 3)
  const recentAchievements = [...achievements]
    .filter((a) => a.unlockedAt !== null)
    .sort((a, b) => (b.unlockedAt ?? 0) - (a.unlockedAt ?? 0))
    .slice(0, 3);

  const quickActions = [
    {
      label: 'Start Assessment',
      description: 'Test your knowledge',
      icon: ClipboardCheck,
      page: 'assessment' as const,
      color: 'from-teal-500 to-emerald-600',
    },
    {
      label: 'Pre-Hospital Scenarios',
      description: 'Practice decision-making',
      icon: Activity,
      page: 'scenarios' as const,
      color: 'from-red-500 to-rose-600',
    },
    {
      label: 'EMS Acronyms',
      description: 'Learn key abbreviations',
      icon: BookOpen,
      page: 'acronyms' as const,
      color: 'from-amber-500 to-orange-600',
    },
    {
      label: 'Radio Comms',
      description: 'Communication protocols',
      icon: Radio,
      page: 'radio' as const,
      color: 'from-violet-500 to-purple-600',
    },
  ];

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto space-y-6">
      {/* Welcome Hero */}
      <Card className="border-0 bg-gradient-to-br from-teal-600 to-emerald-700 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIi8+PC9zdmc+')] opacity-50" />
        <CardContent className="p-6 relative z-10">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-1">
                🚑 EMS NC II Reviewer
              </h1>
              <p className="text-teal-100 text-sm md:text-base">
                Prepare for your TESDA Emergency Medical Services NC II certification
                with interactive quizzes, scenarios, and study guides.
              </p>
            </div>
          </div>
          {!isOnline && (
            <div className="mt-3 flex items-center gap-2 bg-white/10 rounded-lg px-3 py-2 text-sm">
              <WifiOff className="h-4 w-4" />
              <span>You&apos;re offline — cached content still available</span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 rounded-md bg-teal-50 dark:bg-teal-900/30">
              <CheckCircle2 className="h-4 w-4 text-teal-600 dark:text-teal-400" />
            </div>
            <span className="text-xs text-muted-foreground font-medium">Answered</span>
          </div>
          <p className="text-2xl font-bold">{totalQuestionsAnswered}</p>
          <p className="text-xs text-muted-foreground">questions total</p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 rounded-md bg-emerald-50 dark:bg-emerald-900/30">
              <Target className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            </div>
            <span className="text-xs text-muted-foreground font-medium">Accuracy</span>
          </div>
          <p className="text-2xl font-bold">{accuracy}%</p>
          <p className="text-xs text-muted-foreground">
            {correctAnswers}/{totalQuestionsAnswered} correct
          </p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 rounded-md bg-orange-50 dark:bg-orange-900/30">
              <Flame className="h-4 w-4 text-orange-500 dark:text-orange-400" />
            </div>
            <span className="text-xs text-muted-foreground font-medium">Streak</span>
          </div>
          <p className="text-2xl font-bold">{streakDays}</p>
          <p className="text-xs text-muted-foreground">day{streakDays !== 1 ? 's' : ''}</p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 rounded-md bg-blue-50 dark:bg-blue-900/30">
              <Clock className="h-4 w-4 text-blue-500 dark:text-blue-400" />
            </div>
            <span className="text-xs text-muted-foreground font-medium">Study Time</span>
          </div>
          <p className="text-2xl font-bold">{studyDisplay}</p>
          <p className="text-xs text-muted-foreground">total time</p>
        </Card>
      </div>

      {/* Daily Challenge & Bookmarks Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Daily Challenge Quick Action */}
        <Card
          className={`cursor-pointer hover:shadow-md transition-all duration-200 active:scale-[0.98] overflow-hidden group ${
            dailyCompleted
              ? 'border-emerald-200 dark:border-emerald-800'
              : 'border-amber-200 dark:border-amber-800'
          }`}
          onClick={() => setCurrentPage('daily-challenge')}
        >
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div
                className={`p-2.5 rounded-xl text-white shrink-0 ${
                  dailyCompleted
                    ? 'bg-gradient-to-br from-emerald-500 to-green-600'
                    : 'bg-gradient-to-br from-amber-500 to-orange-600'
                }`}
              >
                <Zap className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm flex items-center gap-1.5">
                  Daily Challenge
                  {dailyCompleted && (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  )}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {dailyCompleted
                    ? "Today's challenge completed! ✓"
                    : "Today's challenge awaits!"}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
            </div>
            {currentStreak > 0 && (
              <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                <Flame className="h-3.5 w-3.5 text-orange-500" />
                <span>{currentStreak} day streak</span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Bookmarks Quick Action */}
        <Card
          className="cursor-pointer hover:shadow-md transition-all duration-200 active:scale-[0.98] overflow-hidden group"
          onClick={() => setCurrentPage('bookmarks')}
        >
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white shrink-0">
                <Bookmark className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm">Bookmarked Questions</h3>
                <p className="text-xs text-muted-foreground">
                  {bookmarkedQuestionIds.length > 0
                    ? `${bookmarkedQuestionIds.length} question${bookmarkedQuestionIds.length !== 1 ? 's' : ''} saved`
                    : 'Save questions for later'}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-teal-600" />
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {quickActions.map((action) => (
            <Card
              key={action.page}
              className="cursor-pointer hover:shadow-md transition-all duration-200 active:scale-[0.98] overflow-hidden group"
              onClick={() => setCurrentPage(action.page)}
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2.5 rounded-xl bg-gradient-to-br ${action.color} text-white shrink-0`}
                  >
                    <action.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm">{action.label}</h3>
                    <p className="text-xs text-muted-foreground">
                      {action.description}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Achievements Section */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Trophy className="h-5 w-5 text-amber-500" />
            Achievements
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCurrentPage('achievements')}
            className="text-xs gap-1 text-teal-600 dark:text-teal-400"
          >
            View All
            <ArrowRight className="h-3 w-3" />
          </Button>
        </div>

        {/* Achievement Progress Bar */}
        <Card className="mb-3">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">
                {unlockedAchievements}/{totalAchievements} Unlocked
              </span>
              <span className="text-sm font-semibold text-amber-600 dark:text-amber-400">
                {achievementPct}%
              </span>
            </div>
            <Progress value={achievementPct} className="h-2" />
          </CardContent>
        </Card>

        {/* Recently Unlocked */}
        {recentAchievements.length > 0 && (
          <div className="space-y-2">
            {recentAchievements.map((achievement) => (
              <Card
                key={achievement.id}
                className="cursor-pointer hover:shadow-sm transition-all"
                onClick={() => setCurrentPage('achievements')}
              >
                <CardContent className="p-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{achievement.icon}</span>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm">{achievement.title}</h3>
                      <p className="text-xs text-muted-foreground">{achievement.description}</p>
                    </div>
                    <Star className="h-4 w-4 text-amber-500 fill-amber-500 shrink-0" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {recentAchievements.length === 0 && (
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-sm text-muted-foreground">
                Start answering questions to unlock your first achievement!
              </p>
              <Button
                variant="link"
                onClick={() => setCurrentPage('assessment')}
                className="text-teal-600 dark:text-teal-400 text-sm mt-1"
              >
                Start an Assessment
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Category Progress */}
      <div>
        <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
          📊 Category Progress
        </h2>
        <Card>
          <CardContent className="p-4 space-y-3">
            {questionCategories.map((category) => {
              const stats = categoryStats[category] || { total: 0, correct: 0 };
              const percentage =
                stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
              return (
                <div key={category}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium truncate mr-2">
                      {category}
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <Badge
                        variant="secondary"
                        className="text-xs"
                      >
                        {stats.total} attempted
                      </Badge>
                      <span className="text-xs font-semibold text-teal-600 dark:text-teal-400 w-10 text-right">
                        {stats.total > 0 ? `${percentage}%` : '—'}
                      </span>
                    </div>
                  </div>
                  <Progress
                    value={percentage}
                    className="h-2"
                  />
                  <Separator className="mt-3 last:hidden" />
                </div>
              );
            })}
            {Object.keys(categoryStats).length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">
                No questions attempted yet. Start an assessment to track your progress!
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* PWA Install Prompt */}
      {isInstallable && (
        <Card className="border-teal-200 dark:border-teal-800 bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-950/30 dark:to-emerald-950/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-teal-100 dark:bg-teal-900/50">
                <Download className="h-5 w-5 text-teal-600 dark:text-teal-400" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-sm">Install for Offline Access</h3>
                <p className="text-xs text-muted-foreground">
                  Study anywhere, even without internet connection
                </p>
              </div>
              <Button
                onClick={install}
                size="sm"
                className="bg-teal-600 hover:bg-teal-700 text-white"
              >
                Install
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
