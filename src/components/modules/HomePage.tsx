'use client';

import { useMemo } from 'react';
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
  Quote,
  PlayCircle,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { useAppStore } from '@/lib/store/app-store';
import { useProgressStore } from '@/lib/store/progress-store';
import { useDailyChallengeStore } from '@/lib/store/daily-challenge-store';
import { useAchievementStore } from '@/lib/store/achievement-store';
import { usePWA } from '@/hooks/use-pwa';
import { useMounted } from '@/hooks/use-mounted';
import { questionCategories } from '@/lib/data';
import { QuickQuiz } from '@/components/modules/QuickQuiz';
import { DailyTip } from '@/components/modules/DailyTip';
import { useTranslation } from '@/lib/i18n';
import type { Translations } from '@/lib/i18n';

// EMS Motivational Quotes - date-based selection
const motivationalQuotes = [
  { text: "The best EMTs are not those who know everything, but those who never stop learning.", author: "EMS Wisdom" },
  { text: "In an emergency, your training kicks in — make sure you've trained enough.", author: "Paramedic Proverb" },
  { text: "Every patient deserves a provider who has studied when no one was watching.", author: "EMS Instructor" },
  { text: "Knowledge in EMS isn't just about passing exams — it's about saving lives.", author: "Field Medic" },
  { text: "The difference between a good EMT and a great one is 15 minutes of study every day.", author: "EMS Chief" },
  { text: "When seconds count, your preparation determines the outcome.", author: "Emergency Medicine Principle" },
  { text: "Stay ready so you don't have to get ready.", author: "First Responder Motto" },
  { text: "Your competence is someone's lifeline. Never stop improving.", author: "EMS Educator" },
  { text: "The call comes at 3 AM. Will you be ready?", author: "Night Shift Wisdom" },
  { text: "Train hard, study harder — because patients don't get practice runs.", author: "EMS Training Academy" },
  { text: "Today's review is tomorrow's confident response.", author: "EMS Reviewer" },
  { text: "Competence builds confidence; confidence builds calm; calm saves lives.", author: "Emergency Care Principle" },
];

function getGreeting(t: Translations['home'], mounted: boolean): string {
  // During SSR/hydration, return a fixed greeting to avoid server/client mismatch
  // from timezone differences between server and client
  if (!mounted) return t.goodMorning;
  const hour = new Date().getHours();
  if (hour < 12) return t.goodMorning;
  if (hour < 18) return t.goodAfternoon;
  return t.goodEvening;
}

function getDailyQuote(): { text: string; author: string } {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24)
  );
  return motivationalQuotes[dayOfYear % motivationalQuotes.length];
}

// Generate particle positions for the hero background
function generateParticles(count: number): { x: number; y: number; delay: number; size: number }[] {
  const particles: { x: number; y: number; delay: number; size: number }[] = [];
  let seed = 42;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
  for (let i = 0; i < count; i++) {
    particles.push({
      x: nextRand() * 100,
      y: nextRand() * 100,
      delay: nextRand() * 5,
      size: nextRand() * 3 + 1,
    });
  }
  return particles;
}

export function HomePage() {
  const { setCurrentPage } = useAppStore();
  const mounted = useMounted();
  const { t, mounted: i18nMounted } = useTranslation();
  const {
    totalQuestionsAnswered,
    correctAnswers,
    streakDays,
    totalStudyTimeSeconds,
    bookmarkedQuestionIds,
    getOverallPercentage,
    getQuestionsByCategory,
    questionAttempts,
    lastStudyDate,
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

  // Daily quote
  const dailyQuote = useMemo(() => getDailyQuote(), []);

  // Particles for hero background
  const particles = useMemo(() => generateParticles(15), []);

  // Find last studied category for "Continue where you left off"
  const lastStudiedCategory = useMemo(() => {
    if (questionAttempts.length === 0) return null;
    const lastAttempt = questionAttempts[questionAttempts.length - 1];
    const category = lastAttempt.questionId.split('-')[0];
    return questionCategories.find((c) => c === category) || null;
  }, [questionAttempts, questionCategories]);

  const hasRecentActivity = lastStudyDate !== null && lastStudiedCategory !== null;

  const quickActions = [
    {
      label: t.home.startAssessment,
      description: t.home.testYourKnowledge,
      icon: ClipboardCheck,
      page: 'assessment' as const,
      color: 'from-teal-500 to-emerald-600',
    },
    {
      label: t.home.preHospitalScenarios,
      description: t.home.practiceDecisionMaking,
      icon: Activity,
      page: 'scenarios' as const,
      color: 'from-red-500 to-rose-600',
    },
    {
      label: t.home.emsAcronyms,
      description: t.home.learnKeyAbbreviations,
      icon: BookOpen,
      page: 'acronyms' as const,
      color: 'from-amber-500 to-orange-600',
    },
    {
      label: t.home.radioComms,
      description: t.home.communicationProtocols,
      icon: Radio,
      page: 'radio' as const,
      color: 'from-violet-500 to-purple-600',
    },
  ];

  // Progress arc for Continue Learning
  const continueProgress = useMemo(() => {
    if (!hasRecentActivity) return 0;
    const catStats = categoryStats[lastStudiedCategory || ''];
    if (!catStats || catStats.total === 0) return 0;
    return Math.round((catStats.correct / catStats.total) * 100);
  }, [hasRecentActivity, lastStudiedCategory, categoryStats]);

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto space-y-6">
      {/* Welcome Hero with Particle Animation + ECG Line + Dot Pattern */}
      <Card className="border-0 bg-gradient-to-br from-teal-600 to-emerald-700 text-white overflow-hidden relative ems-pattern-overlay">
        {/* Particle animation layer */}
        <div className="absolute inset-0 overflow-hidden">
          {particles.map((p, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white/20 animate-ems-particle"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: `${p.size}px`,
                height: `${p.size}px`,
                animationDelay: `${p.delay}s`,
              }}
            />
          ))}
        </div>
        {/* Animated ECG/heartbeat line SVG */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.12]">
          <svg className="w-full h-full" viewBox="0 0 800 200" preserveAspectRatio="none">
            <path
              d="M0,100 L100,100 L120,100 L130,60 L140,140 L150,40 L160,160 L170,100 L200,100 L300,100 L320,100 L330,70 L340,130 L350,50 L360,150 L370,100 L400,100 L500,100 L520,100 L530,65 L540,135 L550,45 L560,155 L570,100 L600,100 L700,100 L720,100 L730,55 L740,145 L750,35 L760,165 L770,100 L800,100"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="ems-ecg-line"
            />
          </svg>
        </div>
        {/* Enhanced dot pattern overlay */}
        <div className="absolute inset-0 ems-dot-pattern opacity-60" />
        <CardContent className="p-6 relative z-10">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-1 ems-hero-text">
                🚑 {getGreeting(t.home, mounted)}, {t.home.greeting}
              </h1>
              <p className="text-teal-100 text-sm md:text-base">
                {t.home.subtitle}
              </p>
            </div>
          </div>
          {!isOnline && (
            <div className="mt-3 flex items-center gap-2 bg-white/10 rounded-lg px-3 py-2 text-sm">
              <WifiOff className="h-4 w-4" />
              <span>{t.home.offlineNotice}</span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Continue Where You Left Off - with Progress Arc */}
      {hasRecentActivity && (
        <Card
          className="cursor-pointer hover:shadow-md transition-all duration-200 active:scale-[0.98] overflow-hidden group border-teal-200 dark:border-teal-800 bg-gradient-to-r from-teal-50/50 to-emerald-50/50 dark:from-teal-950/20 dark:to-emerald-950/20 animate-ems-slide-up ems-conic-border"
          onClick={() => setCurrentPage('assessment')}
        >
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              {/* Progress arc/ring */}
              <div className="relative shrink-0">
                <svg className="h-12 w-12 -rotate-90" viewBox="0 0 48 48">
                  <circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" strokeWidth="3" className="text-teal-100 dark:text-teal-900/40" />
                  <circle
                    cx="24" cy="24" r="20" fill="none"
                    stroke="url(#continueGrad)"
                    strokeWidth="3"
                    strokeDasharray={`${(continueProgress / 100) * 125.6} 125.6`}
                    strokeLinecap="round"
                    className="transition-all duration-700"
                  />
                  <defs>
                    <linearGradient id="continueGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#0d9488" />
                      <stop offset="100%" stopColor="#059669" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <PlayCircle className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm">{t.home.continueWhereLeftOff}</h3>
                <p className="text-xs text-muted-foreground">
                  {t.home.lastStudied}: <span className="font-medium text-teal-700 dark:text-teal-400">{lastStudiedCategory}</span>
                  {lastStudyDate && (
                    <span> — {new Date(lastStudyDate).toLocaleDateString()}</span>
                  )}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-teal-600 dark:text-teal-400">{continueProgress}%</span>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Stats with Aurora Background + Hover Lift + Animated Background Pattern */}
      <div className="rounded-xl ems-aurora-bg p-1">
        {!mounted ? (
          /* Skeleton loading for stats cards */
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="p-4 ems-card-inner-shadow">
                <div className="flex items-center gap-2 mb-2">
                  <Skeleton className="h-7 w-7 rounded-md" />
                  <Skeleton className="h-3 w-14" />
                </div>
                <Skeleton className="h-8 w-16 mb-1" />
                <Skeleton className="h-3 w-20" />
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Card className="p-4 ems-card-hover-lift ems-card-depth ems-corner-accent group relative overflow-hidden">
              <div className="absolute inset-0 ems-dot-pattern opacity-40 pointer-events-none" />
              <div className="relative flex items-center gap-2 mb-2">
                <div className="p-1.5 rounded-md bg-teal-50 dark:bg-teal-900/30 group-hover:scale-110 transition-transform">
                  <CheckCircle2 className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                </div>
                <span className="text-xs text-muted-foreground font-medium">{t.home.answered}</span>
              </div>
              <p className="text-2xl font-bold ems-stat-gradient relative">{totalQuestionsAnswered}</p>
              <p className="text-xs text-muted-foreground relative">{t.home.questionsTotal}</p>
            </Card>

            <Card className="p-4 ems-card-hover-lift ems-card-depth ems-corner-accent group relative overflow-hidden">
              <div className="absolute inset-0 ems-dot-pattern opacity-40 pointer-events-none" />
              <div className="relative flex items-center gap-2 mb-2">
                <div className="p-1.5 rounded-md bg-emerald-50 dark:bg-emerald-900/30 group-hover:scale-110 transition-transform">
                  <Target className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                </div>
                <span className="text-xs text-muted-foreground font-medium">{t.home.accuracy}</span>
              </div>
              <p className="text-2xl font-bold ems-stat-gradient relative">{accuracy}%</p>
              <p className="text-xs text-muted-foreground relative">
                {correctAnswers}/{totalQuestionsAnswered} {t.home.correct}
              </p>
            </Card>

            <Card className="p-4 ems-card-hover-lift ems-card-depth ems-corner-accent group relative overflow-hidden">
              <div className="absolute inset-0 ems-dot-pattern opacity-40 pointer-events-none" />
              <div className="relative flex items-center gap-2 mb-2">
                <div className="p-1.5 rounded-md bg-orange-50 dark:bg-orange-900/30 group-hover:scale-110 transition-transform">
                  <Flame className="h-4 w-4 text-orange-500 dark:text-orange-400" />
                </div>
                <span className="text-xs text-muted-foreground font-medium">{t.home.streak}</span>
              </div>
              <p className="text-2xl font-bold ems-stat-gradient relative">{streakDays}</p>
              <p className="text-xs text-muted-foreground relative">{streakDays !== 1 ? t.home.days : t.home.day}</p>
            </Card>

            <Card className="p-4 ems-card-hover-lift ems-card-depth ems-corner-accent group relative overflow-hidden">
              <div className="absolute inset-0 ems-dot-pattern opacity-40 pointer-events-none" />
              <div className="relative flex items-center gap-2 mb-2">
                <div className="p-1.5 rounded-md bg-sky-50 dark:bg-sky-900/30 group-hover:scale-110 transition-transform">
                  <Clock className="h-4 w-4 text-sky-500 dark:text-sky-400" />
                </div>
                <span className="text-xs text-muted-foreground font-medium">{t.home.studyTime}</span>
              </div>
              <p className="text-2xl font-bold ems-stat-gradient relative">{studyDisplay}</p>
              <p className="text-xs text-muted-foreground relative">{t.home.totalTime}</p>
            </Card>
          </div>
        )}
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
                  {t.home.dailyChallenge}
                  {dailyCompleted && (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  )}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {dailyCompleted
                    ? t.home.todayCompleted
                    : t.home.todayAwaits}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
            </div>
            {currentStreak > 0 && (
              <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                <Flame className={`h-3.5 w-3.5 text-orange-500 ${currentStreak >= 3 ? 'animate-ems-fire' : ''}`} />
                <span>{currentStreak} {t.home.dayStreak}</span>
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
                <h3 className="font-semibold text-sm">{t.home.bookmarkedQuestions}</h3>
                <p className="text-xs text-muted-foreground">
                  {bookmarkedQuestionIds.length > 0
                    ? `${bookmarkedQuestionIds.length} ${t.home.questionsSaved}`
                    : t.home.saveQuestionsLater}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions - Glass-morphism cards with group hover dim */}
      <div>
        <h2 className="text-lg font-semibold mb-3 flex items-center gap-2 ems-section-heading">
          <TrendingUp className="h-5 w-5 ems-gradient-text" />
          {t.home.quickActions}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 ems-card-group">
          {quickActions.map((action) => (
            <Card
              key={action.page}
              className="cursor-pointer transition-all duration-200 active:scale-[0.98] overflow-hidden group ems-glass-card ems-card-group-item ems-press-down ems-focus-ring"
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

      {/* Readiness Score + Today's Progress Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Readiness Score Gauge */}
        <Card className="ems-glow-hover ems-card-depth overflow-hidden">
          <CardContent className="p-5">
            <div className="flex items-center gap-4">
              {/* Readiness gauge arc */}
              <div className="relative shrink-0 ems-readiness-gauge">
                <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80">
                  <circle cx="40" cy="40" r="34" fill="none" stroke="currentColor" strokeWidth="6" className="text-muted/20" />
                  <circle
                    cx="40" cy="40" r="34" fill="none"
                    stroke="url(#readinessGrad)"
                    strokeWidth="6"
                    strokeDasharray={`${(accuracy / 100) * 213.6} 213.6`}
                    strokeLinecap="round"
                    className="ems-readiness-gauge-arc"
                  />
                  <defs>
                    <linearGradient id="readinessGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#0d9488" />
                      <stop offset="100%" stopColor="#059669" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-bold ems-stat-gradient">{accuracy}%</span>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm flex items-center gap-1.5">
                  <Target className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                  {t.home.examReadiness}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {accuracy >= 80 ? t.home.wellPrepared : accuracy >= 60 ? t.home.almostThere : accuracy >= 40 ? t.home.morePracticeNeeded : t.home.justGettingStarted}
                </p>
                <div className="mt-2">
                  <Badge
                    className={`text-xs border-0 ${
                      accuracy >= 80 ? 'ems-grade-outstanding' : accuracy >= 60 ? 'ems-grade-very-good' : accuracy >= 40 ? 'ems-grade-good' : accuracy >= 20 ? 'ems-grade-fair' : 'ems-grade-needs-improvement'
                    }`}
                  >
                    {accuracy >= 80 ? t.home.outstanding : accuracy >= 60 ? t.home.veryGood : accuracy >= 40 ? t.home.good : accuracy >= 20 ? t.home.fair : t.home.needsWork}
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Today's Progress Ring */}
        <Card className="ems-glow-hover ems-card-depth overflow-hidden">
          <CardContent className="p-5">
            <div className="flex items-center gap-4">
              {/* Circular progress ring for daily goal */}
              <div className="relative shrink-0">
                <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80">
                  <circle cx="40" cy="40" r="34" fill="none" stroke="currentColor" strokeWidth="6" className="text-muted/20" />
                  <circle
                    cx="40" cy="40" r="34" fill="none"
                    stroke="url(#dailyGoalGrad)"
                    strokeWidth="6"
                    strokeDasharray={`${Math.min(((totalQuestionsAnswered % 10) / 10), 1) * 213.6} 213.6`}
                    strokeLinecap="round"
                    className="transition-all duration-700"
                  />
                  <defs>
                    <linearGradient id="dailyGoalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#f59e0b" />
                      <stop offset="100%" stopColor="#f97316" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-bold text-amber-600 dark:text-amber-400">{totalQuestionsAnswered % 10}/10</span>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm flex items-center gap-1.5">
                  <Zap className="h-4 w-4 text-amber-500 dark:text-amber-400" />
                  {t.home.todaysProgress}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {t.home.dailyGoal}
                </p>
                <div className="mt-2">
                  <Progress
                    value={Math.min(((totalQuestionsAnswered % 10) / 10) * 100, 100)}
                    className="h-2 ems-shimmer-progress"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Quiz & Daily Tip Row - Skeleton while mounting */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {!mounted ? (
          <>
            <Card className="p-5 space-y-3">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-10 w-full rounded-xl" />
            </Card>
            <Card className="p-5 space-y-3">
              <Skeleton className="h-5 w-28" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </Card>
          </>
        ) : (
          <>
            <QuickQuiz />
            <DailyTip />
          </>
        )}
      </div>

      {/* Achievements Section */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Trophy className="h-5 w-5 text-amber-500" />
            {t.home.achievements}
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCurrentPage('achievements')}
            className="text-xs gap-1 text-teal-600 dark:text-teal-400"
          >
            {t.home.viewAll}
            <ArrowRight className="h-3 w-3" />
          </Button>
        </div>

        {/* Achievement Progress Bar */}
        <Card className="mb-3">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">
                {unlockedAchievements}/{totalAchievements} {t.home.unlocked}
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
                {t.home.startAnswering}
              </p>
              <Button
                variant="link"
                onClick={() => setCurrentPage('assessment')}
                className="text-teal-600 dark:text-teal-400 text-sm mt-1"
              >
                {t.home.startAssessment}
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Category Progress */}
      <div>
        <h2 className="text-lg font-semibold mb-3 flex items-center gap-2 ems-section-heading ems-gradient-text">
          📊 {t.home.categoryProgress}
        </h2>
        <Card className="overflow-hidden ems-glow-hover">
          <div className="absolute inset-0 ems-dot-pattern opacity-30 pointer-events-none" />
          <CardContent className="p-4 space-y-3 relative">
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
                        {stats.total} {t.home.attempted}
                      </Badge>
                      <span className="text-xs font-semibold text-teal-600 dark:text-teal-400 w-10 text-right">
                        {stats.total > 0 ? `${percentage}%` : '—'}
                      </span>
                    </div>
                  </div>
                  <Progress
                    value={percentage}
                    className="h-2 ems-shimmer-progress"
                  />
                  <Separator className="mt-3 last:hidden" />
                </div>
              );
            })}
            {Object.keys(categoryStats).length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">
                {t.home.noQuestionsYet}
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Motivational Quote - Daily selection with gradient divider + left border gradient */}
      <div className="ems-gradient-divider" />
      <Card className="border-teal-200/50 dark:border-teal-800/50 bg-gradient-to-r from-teal-50/30 to-emerald-50/30 dark:from-teal-950/10 dark:to-emerald-950/10 ems-card-inner-shadow ems-left-border-gradient">
        <CardContent className="p-5">
          <div className="flex items-start gap-3">
            <Quote className="h-5 w-5 text-teal-500 dark:text-teal-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm italic text-foreground/80 leading-relaxed">
                &ldquo;{dailyQuote.text}&rdquo;
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                — {dailyQuote.author}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* PWA Install Prompt */}
      {isInstallable && (
        <Card className="border-teal-200 dark:border-teal-800 bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-950/30 dark:to-emerald-950/30 ems-glow-hover ems-corner-accent">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-teal-100 dark:bg-teal-900/50">
                <Download className="h-5 w-5 text-teal-600 dark:text-teal-400" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-sm">{t.home.installOffline}</h3>
                <p className="text-xs text-muted-foreground">
                  {t.home.studyAnywhere}
                </p>
              </div>
              <Button
                onClick={install}
                size="sm"
                className="bg-teal-600 hover:bg-teal-700 text-white ems-press-down ems-focus-ring"
              >
                {t.home.install}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
