'use client';

import { useState } from 'react';
import {
  Settings,
  Moon,
  Sun,
  Download,
  Wifi,
  WifiOff,
  Smartphone,
  Shield,
  Info,
  Heart,
  Bell,
  Type,
  RotateCcw,
  Trash2,
  BookOpen,
  Code,
  Users,
  ClipboardCheck,
  Activity,
  Clock,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { useTheme } from 'next-themes';
import { usePWA } from '@/hooks/use-pwa';
import { useProgressStore } from '@/lib/store/progress-store';
import { useAchievementStore } from '@/lib/store/achievement-store';

type FontSize = 'small' | 'medium' | 'large';

const fontSizeMap: Record<FontSize, string> = {
  small: 'text-sm',
  medium: 'text-base',
  large: 'text-lg',
};

export function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { isInstallable, isInstalled, isOnline, install, offlineReady } = usePWA();
  const { totalQuestionsAnswered, scenarioAttempts, totalStudyTimeSeconds } = useProgressStore();
  const { achievements, resetAchievements: resetAchievementsStore } = useAchievementStore();

  const isDark = theme === 'dark';

  // Study Reminder toggle (localStorage) - lazy init from localStorage
  const [studyReminder, setStudyReminder] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('ems-study-reminder') === 'true';
  });
  const [reminderTime, setReminderTime] = useState(() => {
    if (typeof window === 'undefined') return '09:00';
    return localStorage.getItem('ems-reminder-time') || '09:00';
  });

  // Question Font Size (localStorage) - lazy init
  const [questionFontSize, setQuestionFontSize] = useState<FontSize>(() => {
    if (typeof window === 'undefined') return 'medium';
    const saved = localStorage.getItem('ems-question-font-size');
    if (saved && ['small', 'medium', 'large'].includes(saved)) return saved as FontSize;
    return 'medium';
  });

  // Reset Achievements dialog
  const [showResetAchievementsDialog, setShowResetAchievementsDialog] = useState(false);

  const handleReminderToggle = (checked: boolean) => {
    setStudyReminder(checked);
    localStorage.setItem('ems-study-reminder', String(checked));
  };

  const handleReminderTimeChange = (time: string) => {
    setReminderTime(time);
    localStorage.setItem('ems-reminder-time', time);
  };

  const handleFontSizeChange = (size: FontSize) => {
    setQuestionFontSize(size);
    localStorage.setItem('ems-question-font-size', size);
  };

  const handleResetAchievements = () => {
    resetAchievementsStore();
    setShowResetAchievementsDialog(false);
  };

  const unlockedCount = achievements.filter((a) => a.unlockedAt !== null).length;

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto space-y-6">
      <div className="animate-ems-slide-up">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Settings className="h-6 w-6 text-muted-foreground" />
          Settings
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Customize your study experience
        </p>
      </div>

      {/* Appearance */}
      <Card className="animate-ems-slide-up stagger-1 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-amber-100 to-orange-100 dark:from-indigo-900/40 dark:to-purple-900/40">
              {isDark ? (
                <Moon className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              ) : (
                <Sun className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              )}
            </div>
            Appearance
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-amber-50/50 to-orange-50/50 dark:from-indigo-950/20 dark:to-purple-950/20 transition-all duration-500">
            <div className="flex items-center gap-3">
              <div className={`relative flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-500 ${isDark ? 'bg-indigo-100 dark:bg-indigo-900/40' : 'bg-amber-100 dark:bg-amber-900/40'}`}>
                <span className="text-lg transition-all duration-500" style={{ transform: isDark ? 'rotate(360deg)' : 'rotate(0deg)' }}>
                  {isDark ? '🌙' : '☀️'}
                </span>
              </div>
              <div>
                <Label htmlFor="dark-mode" className="cursor-pointer font-medium">
                  Dark Mode
                </Label>
                <p className="text-xs text-muted-foreground">
                  {isDark ? 'Easy on the eyes' : 'Bright and clear'}
                </p>
              </div>
            </div>
            <Switch
              id="dark-mode"
              checked={isDark}
              onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
            />
          </div>

          <Separator />

          {/* Question Font Size */}
          <div className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/30 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-teal-100 to-emerald-100 dark:from-teal-900/40 dark:to-emerald-900/40">
                <Type className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              </div>
              <div>
                <p className="text-sm font-medium">Question Font Size</p>
                <p className="text-xs text-muted-foreground">
                  Adjust text size for questions
                </p>
              </div>
            </div>
            <div className="flex gap-1">
              {(['small', 'medium', 'large'] as FontSize[]).map((size) => (
                <Button
                  key={size}
                  variant={questionFontSize === size ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleFontSizeChange(size)}
                  className={`text-xs capitalize min-w-[60px] ${
                    questionFontSize === size
                      ? 'bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white'
                      : ''
                  }`}
                >
                  {size === 'small' ? 'S' : size === 'medium' ? 'M' : 'L'}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Study Preferences */}
      <Card className="animate-ems-slide-up stagger-2 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-amber-100 to-yellow-100 dark:from-amber-900/40 dark:to-yellow-900/40">
              <Bell className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            </div>
            Study Preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Study Reminder Toggle */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-amber-50/50 to-yellow-50/50 dark:from-amber-950/20 dark:to-yellow-950/20 transition-all duration-300">
            <div className="flex items-center gap-3">
              <div className="p-1.5 rounded-lg bg-amber-100 dark:bg-amber-900/40">
                <Bell className={`h-4 w-4 ${studyReminder ? 'text-amber-600 dark:text-amber-400' : 'text-muted-foreground'}`} />
              </div>
              <div>
                <Label htmlFor="study-reminder" className="cursor-pointer font-medium">
                  Study Reminder
                </Label>
                <p className="text-xs text-muted-foreground">
                  {studyReminder ? `Daily reminder at ${reminderTime}` : 'Get reminded to study daily'}
                </p>
              </div>
            </div>
            <Switch
              id="study-reminder"
              checked={studyReminder}
              onCheckedChange={handleReminderToggle}
            />
          </div>

          {/* Reminder Time (visible when reminder is on) */}
          {studyReminder && (
            <div className="flex items-center justify-between p-2 rounded-xl animate-ems-slide-up">
              <span className="text-sm text-muted-foreground">Reminder Time</span>
              <input
                type="time"
                value={reminderTime}
                onChange={(e) => handleReminderTimeChange(e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-border bg-background text-sm font-mono"
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* PWA / Offline */}
      <Card className="animate-ems-slide-up stagger-3 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-teal-100 to-emerald-100 dark:from-teal-900/40 dark:to-emerald-900/40">
              <Smartphone className="h-4 w-4 text-teal-600 dark:text-teal-400" />
            </div>
            App Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-2 rounded-xl hover:bg-muted/30 transition-colors">
            <div className="flex items-center gap-2">
              {isOnline ? (
                <div className="p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
                  <Wifi className="h-4 w-4 text-emerald-500" />
                </div>
              ) : (
                <div className="p-1.5 rounded-lg bg-red-100 dark:bg-red-900/30">
                  <WifiOff className="h-4 w-4 text-red-500" />
                </div>
              )}
              <div>
                <p className="text-sm font-medium">Connection Status</p>
                <p className="text-xs text-muted-foreground">
                  {isOnline ? 'Online — all features available' : 'Offline — using cached content'}
                </p>
              </div>
            </div>
            <Badge variant={isOnline ? 'default' : 'destructive'} className={`text-xs ${isOnline ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-0' : ''}`}>
              {isOnline ? 'Online' : 'Offline'}
            </Badge>
          </div>

          <Separator />

          <div className="flex items-center justify-between p-2 rounded-xl hover:bg-muted/30 transition-colors">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-teal-100 dark:bg-teal-900/30">
                <Shield className="h-4 w-4 text-teal-500" />
              </div>
              <div>
                <p className="text-sm font-medium">Offline Support</p>
                <p className="text-xs text-muted-foreground">
                  {offlineReady
                    ? 'Content cached for offline use'
                    : 'Caching in progress...'}
                </p>
              </div>
            </div>
            <Badge variant="secondary" className={`text-xs ${offlineReady ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-0' : ''}`}>
              {offlineReady ? 'Ready' : 'Pending'}
            </Badge>
          </div>

          <Separator />

          {/* Install button */}
          <div className="flex items-center justify-between p-2 rounded-xl hover:bg-muted/30 transition-colors">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-teal-100 to-emerald-100 dark:from-teal-900/30 dark:to-emerald-900/30">
                <Download className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              </div>
              <div>
                <p className="text-sm font-medium">Install App</p>
                <p className="text-xs text-muted-foreground">
                  {isInstalled
                    ? 'App is installed on your device'
                    : isInstallable
                    ? 'Install for offline access'
                    : 'Open in a supported browser to install'}
                </p>
              </div>
            </div>
            {isInstallable && !isInstalled && (
              <Button
                onClick={install}
                size="sm"
                className="bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white shadow-lg shadow-teal-500/20 gap-1"
              >
                <Download className="h-3.5 w-3.5 animate-bounce" />
                Install
              </Button>
            )}
            {isInstalled && (
              <Badge className="text-xs bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-0">
                ✓ Installed
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Data Management */}
      <Card className="animate-ems-slide-up shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-red-100 to-rose-100 dark:from-red-900/40 dark:to-rose-900/40">
              <RotateCcw className="h-4 w-4 text-red-600 dark:text-red-400" />
            </div>
            Data Management
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {/* Reset Achievements */}
          <div className="flex items-center justify-between p-3 rounded-xl hover:bg-red-50/50 dark:hover:bg-red-950/10 transition-colors border border-red-100 dark:border-red-900/30">
            <div className="flex items-center gap-3">
              <div className="p-1.5 rounded-lg bg-red-100 dark:bg-red-900/30">
                <Trash2 className="h-4 w-4 text-red-500" />
              </div>
              <div>
                <p className="text-sm font-medium">Reset Achievements</p>
                <p className="text-xs text-muted-foreground">
                  {unlockedCount} of {achievements.length} unlocked — clear all progress
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowResetAchievementsDialog(true)}
              className="text-red-600 dark:text-red-400 border-red-200 dark:border-red-800 hover:bg-red-50 dark:hover:bg-red-950/20 gap-1"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* About Section */}
      <Card className="animate-ems-slide-up shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-slate-100 to-gray-100 dark:from-slate-800/40 dark:to-gray-800/40">
              <Info className="h-4 w-4 text-slate-600 dark:text-slate-400" />
            </div>
            About
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/30 transition-colors">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">App Name</span>
            </div>
            <span className="text-sm font-medium">EMS NC II Reviewer</span>
          </div>
          <Separator />
          <div className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/30 transition-colors">
            <div className="flex items-center gap-2">
              <Code className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Version</span>
            </div>
            <Badge variant="secondary" className="text-xs">1.2.0</Badge>
          </div>
          <Separator />
          <div className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/30 transition-colors">
            <div className="flex items-center gap-2">
              <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Questions</span>
            </div>
            <span className="text-sm font-medium">{totalQuestionsAnswered} answered</span>
          </div>
          <Separator />
          <div className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/30 transition-colors">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Scenarios</span>
            </div>
            <span className="text-sm font-medium">{scenarioAttempts.length} completed</span>
          </div>
          <Separator />
          <div className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/30 transition-colors">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Study Time</span>
            </div>
            <span className="text-sm font-medium">
              {Math.floor(totalStudyTimeSeconds / 60)} minutes
            </span>
          </div>
          <Separator />
          <div className="p-3 rounded-xl bg-muted/30">
            <p className="text-xs text-muted-foreground leading-relaxed">
              A comprehensive study tool designed for aspiring Emergency Medical Services professionals
              preparing for the TESDA NC II certification exam. Features 200+ questions across 10 categories,
              interactive scenarios, acronym flashcards, radio communication guides, and daily challenges.
            </p>
          </div>
          <Separator />
          <div className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/30 transition-colors">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Credits</span>
            </div>
            <span className="text-xs text-muted-foreground">Built for Filipino EMS students</span>
          </div>
        </CardContent>
      </Card>

      {/* Medical-themed footer */}
      <div className="pt-2 pb-6 animate-ems-fade-in">
        <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-gradient-to-br from-teal-50/50 to-emerald-50/50 dark:from-teal-950/10 dark:to-emerald-950/10 border border-teal-200/30 dark:border-teal-800/30">
          <div className="flex items-center gap-2">
            <svg width="28" height="28" viewBox="0 0 28 28" className="text-teal-600 dark:text-teal-400">
              <rect x="10" y="2" width="8" height="24" rx="2" fill="currentColor" opacity="0.8" />
              <rect x="2" y="10" width="24" height="8" rx="2" fill="currentColor" opacity="0.8" />
            </svg>
            <span className="font-bold text-sm bg-gradient-to-r from-teal-700 to-emerald-700 dark:from-teal-400 dark:to-emerald-400 bg-clip-text text-transparent">
              TESDA EMS NC II Assessment Reviewer
            </span>
          </div>
          <p className="text-xs text-muted-foreground text-center max-w-xs">
            Built for offline-capable study and review. Designed to help aspiring Emergency Medical Services professionals prepare for TESDA NC II certification.
          </p>
          <div className="flex items-center gap-1 text-xs text-muted-foreground/60">
            <Heart className="h-3 w-3 text-red-400 fill-red-400" />
            Made for Filipino EMS students
          </div>
        </div>
      </div>

      {/* Reset Achievements Dialog */}
      <Dialog open={showResetAchievementsDialog} onOpenChange={setShowResetAchievementsDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-red-600 dark:text-red-400 flex items-center gap-2">
              <Trash2 className="h-5 w-5" />
              Reset All Achievements?
            </DialogTitle>
            <DialogDescription>
              This will lock all {unlockedCount} unlocked achievements and clear your progress.
              You will need to earn them again through normal use. This cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setShowResetAchievementsDialog(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleResetAchievements} className="gap-1">
              <Trash2 className="h-4 w-4" />
              Reset Achievements
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
