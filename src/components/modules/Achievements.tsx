'use client';

import { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import {
  Trophy,
  Lock,
  Home,
  Calendar,
  Sparkles,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { useAppStore } from '@/lib/store/app-store';
import { useAchievementStore, type Achievement } from '@/lib/store/achievement-store';
import { useTranslation } from '@/lib/i18n';
import { useProgressStore } from '@/lib/store/progress-store';

const categoryLabels: Record<string, string> = {
  learning: '📚 Learning',
  consistency: '🔥 Consistency',
  exploration: '🧭 Exploration',
  mastery: '⭐ Mastery',
};

const categoryOrder = ['learning', 'consistency', 'exploration', 'mastery'];

// Achievement condition thresholds for progress tracking
const achievementThresholds: Record<string, { current: (progress: ReturnType<typeof useProgressStore>) => number; target: number; label: string }> = {
  'first-steps': { current: (p) => p.totalQuestionsAnswered, target: 1, label: 'questions answered' },
  'bookworm': { current: (p) => p.totalQuestionsAnswered, target: 50, label: 'questions answered' },
  'centurion': { current: (p) => p.totalQuestionsAnswered, target: 100, label: 'questions answered' },
  'perfectionist': { current: (p) => p.perfectAssessments || 0, target: 1, label: 'perfect assessments' },
  'on-fire': { current: (p) => p.currentStreak, target: 3, label: 'day streak' },
  'unstoppable': { current: (p) => p.currentStreak, target: 7, label: 'day streak' },
  'early-bird': { current: (p) => p.dailyChallengeStreak || 0, target: 1, label: 'daily challenges' },
  'dedicated': { current: (p) => Math.floor(p.totalStudyTime / 3600), target: 1, label: 'hours studied' },
  'ems-ready': { current: (p) => p.scenariosCompleted, target: 1, label: 'scenarios completed' },
  'field-expert': { current: (p) => p.scenariosCompleted, target: 5, label: 'scenarios completed' },
  'radio-pro': { current: () => 0, target: 1, label: 'visits (auto-unlock)' },
  'acronym-master': { current: () => 0, target: 1, label: 'visits (auto-unlock)' },
  'home-base': { current: () => 0, target: 1, label: 'sections (auto-unlock)' },
  'scholar': { current: (p) => p.perfectAssessments || 0, target: 10, label: '80%+ assessments' },
  'all-rounder': { current: (p) => p.categoriesAttempted?.length || 0, target: 10, label: 'categories attempted' },
};

// ========== Animated Counter ==========
function AnimatedCounter({ target, duration = 800 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const startTime = useRef<number | null>(null);

  useEffect(() => {
    startTime.current = null;
    let rafId: number;
    const animate = (timestamp: number) => {
      if (!startTime.current) startTime.current = timestamp;
      const elapsed = timestamp - startTime.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      }
    };
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration]);

  return <span>{count}</span>;
}

// ========== ACHIEVEMENT CARD ==========
function AchievementCard({
  achievement,
  onClick,
  progress,
}: {
  achievement: Achievement;
  onClick: () => void;
  progress: ReturnType<typeof useProgressStore>;
}) {
  const isUnlocked = achievement.unlockedAt !== null;
  const isRecentlyUnlocked = achievement.unlockedAt !== null && (Date.now() - achievement.unlockedAt) < 86400000; // 24h

  // Calculate progress for this achievement
  const threshold = achievementThresholds[achievement.id];
  const currentProgress = threshold ? Math.min(threshold.current(progress), threshold.target) : 0;
  const targetProgress = threshold?.target ?? 1;
  const progressPct = isUnlocked ? 100 : targetProgress > 0 ? Math.round((currentProgress / targetProgress) * 100) : 0;

  return (
    <button
      onClick={onClick}
      className={`w-full text-left rounded-xl border-2 p-4 transition-all micro-hover-scale ${
        isUnlocked
          ? `border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 hover:shadow-md ${isRecentlyUnlocked ? 'animate-ems-glow-pulse' : ''}`
          : 'border-dashed border-muted-foreground/20 bg-muted/30 opacity-70 hover:opacity-90 locked-stripe-overlay'
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`text-3xl ${
            isUnlocked ? '' : 'grayscale opacity-50'
          }`}
        >
          {achievement.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3
              className={`font-semibold text-sm ${
                isUnlocked
                  ? 'text-foreground'
                  : 'text-muted-foreground'
              }`}
            >
              {achievement.title}
            </h3>
            {/* NEW badge with shimmer */}
            {isRecentlyUnlocked && (
              <span className="relative inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-amber-400 to-orange-400 text-white overflow-hidden">
                <span className="animate-ems-shimmer absolute inset-0" />
                <span className="relative">NEW</span>
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground line-clamp-1">
            {isUnlocked ? achievement.description : achievement.condition}
          </p>
          {/* Progress bar under each achievement */}
          {!isUnlocked && threshold && (
            <div className="mt-2">
              <div className="flex items-center justify-between text-[10px] text-muted-foreground mb-1">
                <span>{currentProgress}/{targetProgress} {threshold.label}</span>
                <span>{progressPct}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-muted/60 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-400 animate-ems-progress-fill transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}
        </div>
        {isUnlocked ? (
          <Trophy className="h-5 w-5 text-amber-500 shrink-0" />
        ) : (
          <Lock className="h-5 w-5 text-muted-foreground/40 shrink-0" />
        )}
      </div>
    </button>
  );
}

// ========== ACHIEVEMENT DETAIL DIALOG ==========
function AchievementDetail({
  achievement,
  open,
  onOpenChange,
  progress,
}: {
  achievement: Achievement | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  progress: ReturnType<typeof useProgressStore>;
}) {
  if (!achievement) return null;
  const isUnlocked = achievement.unlockedAt !== null;
  const isRecentlyUnlocked = achievement.unlockedAt !== null && (Date.now() - achievement.unlockedAt) < 86400000;

  // Calculate progress
  const threshold = achievementThresholds[achievement.id];
  const currentProgress = threshold ? Math.min(threshold.current(progress), threshold.target) : 0;
  const targetProgress = threshold?.target ?? 1;
  const progressPct = isUnlocked ? 100 : targetProgress > 0 ? Math.round((currentProgress / targetProgress) * 100) : 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={`max-w-sm ${isRecentlyUnlocked ? 'gradient-border-dialog' : ''}`}>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <span className={`text-4xl ${isUnlocked ? '' : 'grayscale opacity-50'}`}>
              {achievement.icon}
            </span>
            <div>
              <span>{achievement.title}</span>
              {isRecentlyUnlocked && (
                <div className="mt-1">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-amber-400 to-orange-400 text-white">
                    <Sparkles className="h-3 w-3 mr-1" />
                    Just Unlocked!
                  </span>
                </div>
              )}
            </div>
          </DialogTitle>
          <DialogDescription>{achievement.description}</DialogDescription>
        </DialogHeader>
        <div className="space-y-3 mt-2">
          <div className="flex items-center gap-2">
            <Badge
              variant={isUnlocked ? 'default' : 'secondary'}
              className={
                isUnlocked
                  ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                  : ''
              }
            >
              {isUnlocked ? t.achievements.unlocked : t.achievements.locked}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {categoryLabels[achievement.category]}
            </Badge>
          </div>

          {/* Progress bar in detail dialog */}
          {!isUnlocked && threshold && (
            <div className="bg-muted/50 rounded-lg p-3">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-medium">Progress</span>
                <span className="text-muted-foreground">{currentProgress}/{targetProgress} {threshold.label}</span>
              </div>
              <div className="h-2.5 rounded-full bg-muted/60 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 animate-ems-progress-fill transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}

          <div className="bg-muted/50 rounded-lg p-3">
            <p className="text-sm text-muted-foreground">
              <span className="font-medium">How to earn:</span> {achievement.condition}
            </p>
          </div>

          {isUnlocked && achievement.unlockedAt && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              Unlocked on{' '}
              {new Date(achievement.unlockedAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ========== MAIN ACHIEVEMENTS COMPONENT ==========
export function Achievements() {
  const { setCurrentPage } = useAppStore();
  const { achievements, unlockedCount, totalCount } = useAchievementStore();
  const progressStore = useProgressStore();
  const { t } = useTranslation();
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const unlocked = unlockedCount();
  const total = totalCount();
  const percentage = total > 0 ? Math.round((unlocked / total) * 100) : 0;

  const handleAchievementClick = (achievement: Achievement) => {
    setSelectedAchievement(achievement);
    setDialogOpen(true);
  };

  // Group by category
  const grouped = categoryOrder.map((cat) => ({
    category: cat,
    label: categoryLabels[cat],
    achievements: achievements.filter((a) => a.category === cat),
  }));

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="animate-ems-slide-up">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Trophy className="h-6 w-6 text-amber-500" />
          {t.achievements.title}
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          {t.achievements.subtitle}
        </p>
      </div>

      {/* Overall Progress with animated counter */}
      <Card className="border-0 bg-gradient-to-br from-amber-500 to-orange-600 text-white overflow-hidden relative animate-ems-scale-in">
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="trophy-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <text x="10" y="25" fontSize="16">🏆</text>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#trophy-pattern)" />
          </svg>
        </div>
        <CardContent className="p-6 relative z-10">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm text-amber-100">{t.achievements.unlocked}</p>
              <p className="text-4xl font-bold">
                {mounted ? <AnimatedCounter target={unlocked} /> : unlocked}
                <span className="text-lg text-amber-200">/{total}</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold">
                {mounted ? <AnimatedCounter target={percentage} /> : percentage}%
              </p>
              <p className="text-sm text-amber-100">{t.achievements.progress}</p>
            </div>
          </div>
          <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
            <div
              className="bg-white rounded-full h-3 transition-all duration-1000 animate-ems-progress-fill"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Achievement Categories */}
      {grouped.map((group) => {
        const groupUnlocked = group.achievements.filter((a) => a.unlockedAt !== null).length;
        return (
          <div key={group.category} className="animate-ems-slide-up">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold">{group.label}</h2>
              <Badge variant="secondary" className="text-xs">
                {groupUnlocked}/{group.achievements.length}
              </Badge>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {group.achievements.map((achievement) => (
                <AchievementCard
                  key={achievement.id}
                  achievement={achievement}
                  onClick={() => handleAchievementClick(achievement)}
                  progress={progressStore}
                />
              ))}
            </div>
          </div>
        );
      })}

      <Button
        variant="outline"
        onClick={() => setCurrentPage('home')}
        className="w-full gap-2 micro-hover-scale"
      >
        <Home className="h-4 w-4" />
        {t.assessment.backToHome}
      </Button>

      {/* Achievement Detail Dialog */}
      <AchievementDetail
        achievement={selectedAchievement}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        progress={progressStore}
      />
    </div>
  );
}
