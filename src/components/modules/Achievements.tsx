'use client';

import { useState } from 'react';
import {
  Trophy,
  Lock,
  Home,
  Calendar,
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

const categoryLabels: Record<string, string> = {
  learning: '📚 Learning',
  consistency: '🔥 Consistency',
  exploration: '🧭 Exploration',
  mastery: '⭐ Mastery',
};

const categoryOrder = ['learning', 'consistency', 'exploration', 'mastery'];

// ========== ACHIEVEMENT CARD ==========
function AchievementCard({
  achievement,
  onClick,
}: {
  achievement: Achievement;
  onClick: () => void;
}) {
  const isUnlocked = achievement.unlockedAt !== null;

  return (
    <button
      onClick={onClick}
      className={`w-full text-left rounded-xl border-2 p-4 transition-all ${
        isUnlocked
          ? 'border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 hover:shadow-md'
          : 'border-dashed border-muted-foreground/20 bg-muted/30 opacity-60 hover:opacity-80'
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
          <h3
            className={`font-semibold text-sm ${
              isUnlocked
                ? 'text-foreground'
                : 'text-muted-foreground'
            }`}
          >
            {achievement.title}
          </h3>
          <p className="text-xs text-muted-foreground line-clamp-1">
            {isUnlocked ? achievement.description : achievement.condition}
          </p>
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
}: {
  achievement: Achievement | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  if (!achievement) return null;
  const isUnlocked = achievement.unlockedAt !== null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <span className={`text-4xl ${isUnlocked ? '' : 'grayscale opacity-50'}`}>
              {achievement.icon}
            </span>
            <span>{achievement.title}</span>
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
              {isUnlocked ? 'Unlocked' : 'Locked'}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {categoryLabels[achievement.category]}
            </Badge>
          </div>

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
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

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
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Trophy className="h-6 w-6 text-amber-500" />
          Achievements
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Track your progress and earn rewards
        </p>
      </div>

      {/* Overall Progress */}
      <Card className="border-0 bg-gradient-to-br from-amber-500 to-orange-600 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm text-amber-100">Overall Progress</p>
              <p className="text-3xl font-bold">
                {unlocked}/{total}
              </p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold">{percentage}%</p>
              <p className="text-sm text-amber-100">complete</p>
            </div>
          </div>
          <div className="w-full bg-white/20 rounded-full h-3">
            <div
              className="bg-white rounded-full h-3 transition-all duration-500"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Achievement Categories */}
      {grouped.map((group) => {
        const groupUnlocked = group.achievements.filter((a) => a.unlockedAt !== null).length;
        return (
          <div key={group.category}>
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
                />
              ))}
            </div>
          </div>
        );
      })}

      <Button
        variant="outline"
        onClick={() => setCurrentPage('home')}
        className="w-full gap-2"
      >
        <Home className="h-4 w-4" />
        Back to Home
      </Button>

      {/* Achievement Detail Dialog */}
      <AchievementDetail
        achievement={selectedAchievement}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </div>
  );
}
