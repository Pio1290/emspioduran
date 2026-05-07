'use client';

import { useState } from 'react';
import {
  Settings,
  Moon,
  Sun,
  Download,
  Upload,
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
  Compass,
  Database,
  AlertTriangle,
  CheckCircle2,
  Flame,
  Sparkles,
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
import { useToast } from '@/hooks/use-toast';
import { useProgressStore } from '@/lib/store/progress-store';
import { useAchievementStore } from '@/lib/store/achievement-store';
import { useAppStore } from '@/lib/store/app-store';
import { useTranslation } from '@/lib/i18n';
import type { Language } from '@/lib/i18n/types';

type FontSize = 'small' | 'medium' | 'large';

const fontSizeMap: Record<FontSize, string> = {
  small: 'text-sm',
  medium: 'text-base',
  large: 'text-lg',
};

export function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { isInstallable, isInstalled, isOnline, install, offlineReady } = usePWA();
  const { totalQuestionsAnswered, scenarioAttempts, totalStudyTimeSeconds, streakDays } = useProgressStore();
  const { achievements, resetAchievements: resetAchievementsStore } = useAchievementStore();
  const { setHasCompletedOnboarding } = useAppStore();
  const { toast } = useToast();
  const { t, language, setLanguage, isFilipino } = useTranslation();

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

  // Data Import confirmation dialog
  const [showImportDialog, setShowImportDialog] = useState(false);
  const [pendingImportData, setPendingImportData] = useState<Record<string, string> | null>(null);

  // Last backup date
  const [lastBackupDate, setLastBackupDate] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('ems-last-backup-date');
  });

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

  // Data Export
  const backupKeys = [
    'ems-progress',
    'ems-daily-challenge',
    'ems-achievements',
    'ems-flashcard-state',
    'ems-study-reminder',
    'ems-reminder-time',
    'ems-question-font-size',
  ];

  const handleExportData = () => {
    try {
      const backupData: Record<string, string> = {};
      for (const key of backupKeys) {
        const value = localStorage.getItem(key);
        if (value !== null) {
          backupData[key] = value;
        }
      }
      // Also collect any other ems- prefixed keys that might exist
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('ems-') && !(key in backupData)) {
          const value = localStorage.getItem(key);
          if (value !== null) {
            backupData[key] = value;
          }
        }
      }

      const dateStr = new Date().toISOString().split('T')[0];
      const json = JSON.stringify({
        version: '1.0',
        exportDate: new Date().toISOString(),
        app: 'ems-nc2-reviewer',
        data: backupData,
      }, null, 2);

      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ems-nc2-backup-${dateStr}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      // Save backup date
      const now = new Date().toISOString();
      localStorage.setItem('ems-last-backup-date', now);
      setLastBackupDate(now);

      toast({
        title: 'Backup Successful',
        description: 'Your study data has been exported successfully.',
      });
    } catch {
      toast({
        title: 'Export Failed',
        description: 'Could not create backup file. Please try again.',
        variant: 'destructive',
      });
    }
  };

  // Data Import - file selection
  const handleImportFileSelect = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target?.result as string);

          // Validate backup structure
          if (!parsed || typeof parsed !== 'object') {
            toast({ title: 'Invalid File', description: 'This is not a valid backup file.', variant: 'destructive' });
            return;
          }
          if (parsed.app !== 'ems-nc2-reviewer' || !parsed.data || typeof parsed.data !== 'object') {
            toast({ title: 'Invalid Backup', description: 'This file was not created by EMS NC II Reviewer.', variant: 'destructive' });
            return;
          }

          // Store pending data and show confirmation dialog
          setPendingImportData(parsed.data as Record<string, string>);
          setShowImportDialog(true);
        } catch {
          toast({ title: 'Read Error', description: 'Could not read the backup file. Make sure it is valid JSON.', variant: 'destructive' });
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  // Data Import - confirmed
  const handleConfirmImport = () => {
    if (!pendingImportData) return;

    try {
      // Clear existing ems- data first
      const keysToRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('ems-')) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach((key) => localStorage.removeItem(key));

      // Write imported data
      for (const [key, value] of Object.entries(pendingImportData)) {
        localStorage.setItem(key, value);
      }

      // Reload to re-initialize Zustand stores from localStorage
      toast({
        title: 'Import Successful',
        description: 'Your study data has been restored. The app will reload to apply changes.',
      });

      // Delay reload slightly so toast is visible
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    } catch {
      toast({
        title: 'Import Failed',
        description: 'Could not restore backup data. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setShowImportDialog(false);
      setPendingImportData(null);
    }
  };

  const unlockedCount = achievements.filter((a) => a.unlockedAt !== null).length;

  const studyMinutes = Math.floor(totalStudyTimeSeconds / 60);

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto space-y-6">
      <div className="animate-ems-slide-up">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Settings className="h-6 w-6 text-muted-foreground" />
          {t.settings.title}
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          {t.settings.subtitle}
        </p>
      </div>

      {/* Profile / Study Stats Summary */}
      <Card className="animate-ems-slide-up border-0 bg-gradient-to-br from-teal-600 to-emerald-700 text-white overflow-hidden relative">
        <div className="absolute inset-0 ems-dot-pattern opacity-30" />
        <CardContent className="p-5 relative z-10">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-white/20 shrink-0">
              <svg width="40" height="40" viewBox="0 0 28 28" className="text-white">
                <rect x="10" y="2" width="8" height="24" rx="2" fill="currentColor" opacity="0.9" />
                <rect x="2" y="10" width="24" height="8" rx="2" fill="currentColor" opacity="0.9" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-bold">{t.settings.futureEmt}</h2>
              <p className="text-teal-100 text-xs">{t.settings.appSubtitle}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 mt-4">
            <div className="p-2.5 rounded-xl bg-white/15 text-center">
              <p className="text-xl font-bold">{totalQuestionsAnswered}</p>
              <p className="text-[10px] text-teal-100">{t.settings.questions}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-white/15 text-center">
              <p className="text-xl font-bold flex items-center justify-center gap-1">
                {streakDays}<Flame className="h-4 w-4" />
              </p>
              <p className="text-[10px] text-teal-100">{t.settings.dayStreak}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-white/15 text-center">
              <p className="text-xl font-bold">{studyMinutes >= 60 ? `${Math.floor(studyMinutes / 60)}h` : `${studyMinutes}m`}</p>
              <p className="text-[10px] text-teal-100">{t.settings.studyTime}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Language */}
      <Card className="animate-ems-slide-up stagger-1 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-rose-100 to-red-100 dark:from-rose-900/40 dark:to-red-900/40">
              <svg className="h-4 w-4 text-rose-600 dark:text-rose-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </div>
            {t.settings.language}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            {([
              { code: 'en' as Language, label: t.settings.english, flag: '🇺🇸', desc: 'English' },
              { code: 'fil' as Language, label: t.settings.filipinoTagalog, flag: '🇵🇭', desc: 'Filipino' },
            ]).map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`flex-1 p-3 rounded-xl border-2 transition-all duration-200 text-center ${
                  language === lang.code
                    ? 'border-teal-500 bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-950/20 dark:to-emerald-950/20 shadow-md shadow-teal-500/10'
                    : 'border-transparent bg-muted/50 hover:border-teal-200 dark:hover:border-teal-800'
                }`}
              >
                <span className="text-2xl block mb-1">{lang.flag}</span>
                <span className={`font-medium text-sm block ${language === lang.code ? 'ems-gradient-text' : 'text-muted-foreground'}`}>
                  {lang.label}
                </span>
                <span className="text-[10px] text-muted-foreground block mt-0.5">{lang.desc}</span>
              </button>
            ))}
          </div>
          {isFilipino && (
            <div className="p-2.5 rounded-xl bg-gradient-to-r from-rose-50/50 to-red-50/50 dark:from-rose-950/20 dark:to-red-950/20 border border-rose-200/50 dark:border-rose-800/30">
              <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                <span>🇵🇭</span>
                Ang interface ay naka-set sa Filipino/Tagalog. Ang ilang terminong medikal ay mananatili sa English.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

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
            {t.settings.appearance}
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
                  {t.settings.darkMode}
                </Label>
                <p className="text-xs text-muted-foreground">
                  {isDark ? t.settings.easyOnEyes : t.settings.brightAndClear}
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

          {/* Question Font Size - with visual preview */}
          <div className="p-3 rounded-xl hover:bg-muted/30 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="p-1.5 rounded-lg bg-gradient-to-br from-teal-100 to-emerald-100 dark:from-teal-900/40 dark:to-emerald-900/40">
                  <Type className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                </div>
                <div>
                  <p className="text-sm font-medium">{t.settings.questionFontSize}</p>
                  <p className="text-xs text-muted-foreground">
                    {t.settings.adjustTextSize}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              {(['small', 'medium', 'large'] as FontSize[]).map((size) => (
                <button
                  key={size}
                  onClick={() => handleFontSizeChange(size)}
                  className={`flex-1 p-2.5 rounded-xl border-2 transition-all duration-200 text-center ${
                    questionFontSize === size
                      ? 'border-teal-500 bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-950/20 dark:to-emerald-950/20 shadow-md shadow-teal-500/10'
                      : 'border-transparent bg-muted/50 hover:border-teal-200 dark:hover:border-teal-800'
                  }`}
                >
                  <span className={`font-medium ${fontSizeMap[size]} leading-tight block ${questionFontSize === size ? 'ems-gradient-text' : 'text-muted-foreground'}`}>
                    Aa
                  </span>
                  <span className="text-[10px] text-muted-foreground mt-0.5 block capitalize">{size}</span>
                </button>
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
            {t.settings.studyPreferences}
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
                  {t.settings.studyReminder}
                </Label>
                <p className="text-xs text-muted-foreground">
                  {studyReminder ? `${t.settings.dailyReminderAt} ${reminderTime}` : t.settings.getReminded}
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
              <span className="text-sm text-muted-foreground">{t.settings.reminderTime}</span>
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
            {t.settings.appSettings}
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
                <p className="text-sm font-medium">{t.settings.connectionStatus}</p>
                <p className="text-xs text-muted-foreground">
                  {isOnline ? t.settings.onlineAllFeatures : t.settings.offlineCached}
                </p>
              </div>
            </div>
            <Badge variant={isOnline ? 'default' : 'destructive'} className={`text-xs ${isOnline ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-0' : ''}`}>
              {isOnline ? t.app.online : t.app.offline}
            </Badge>
          </div>

          <Separator />

          <div className="flex items-center justify-between p-2 rounded-xl hover:bg-muted/30 transition-colors">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-teal-100 dark:bg-teal-900/30">
                <Shield className="h-4 w-4 text-teal-500" />
              </div>
              <div>
                <p className="text-sm font-medium">{t.settings.offlineSupport}</p>
                <p className="text-xs text-muted-foreground">
                  {offlineReady
                    ? t.settings.contentCached
                    : t.settings.cachingInProgress}
                </p>
              </div>
            </div>
            <Badge variant="secondary" className={`text-xs ${offlineReady ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-0' : ''}`}>
              {offlineReady ? t.settings.ready : t.settings.pending}
            </Badge>
          </div>

          <Separator />

          {/* Restart Tour */}
          <div className="flex items-center justify-between p-2 rounded-xl hover:bg-muted/30 transition-colors">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-teal-100 to-emerald-100 dark:from-teal-900/30 dark:to-emerald-900/30">
                <Compass className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              </div>
              <div>
                <p className="text-sm font-medium">{t.settings.restartTour}</p>
                <p className="text-xs text-muted-foreground">
                  {t.settings.replayOnboarding}
                </p>
              </div>
            </div>
            <Button
              onClick={() => setHasCompletedOnboarding(false)}
              size="sm"
              className="bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white shadow-lg shadow-teal-500/20 gap-1"
            >
              <Compass className="h-3.5 w-3.5" />
              {t.settings.restart}
            </Button>
          </div>

          <Separator />

          {/* Install button */}
          <div className="flex items-center justify-between p-2 rounded-xl hover:bg-muted/30 transition-colors">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-teal-100 to-emerald-100 dark:from-teal-900/30 dark:to-emerald-900/30">
                <Download className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              </div>
              <div>
                <p className="text-sm font-medium">{t.settings.installApp}</p>
                <p className="text-xs text-muted-foreground">
                  {isInstalled
                    ? t.settings.installedOnDevice
                    : isInstallable
                    ? t.settings.installForOffline
                    : t.settings.openSupportedBrowser}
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
                ✓ {t.settings.ready}
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Data Management */}
      <Card className="animate-ems-slide-up shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-teal-100 to-emerald-100 dark:from-teal-900/40 dark:to-emerald-900/40">
              <Database className="h-4 w-4 text-teal-600 dark:text-teal-400" />
            </div>
            {t.settings.dataManagement}
          </CardTitle>
          {lastBackupDate && (
            <CardDescription className="text-xs">
              {t.settings.lastBackup}: {new Date(lastBackupDate).toLocaleDateString()} at {new Date(lastBackupDate).toLocaleTimeString()}
            </CardDescription>
          )}
        </CardHeader>
        <CardContent className="space-y-3">
          {/* Export Data */}
          <div className="flex items-center justify-between p-3 rounded-xl hover:bg-teal-50/50 dark:hover:bg-teal-950/10 transition-colors border border-teal-100 dark:border-teal-900/30">
            <div className="flex items-center gap-3">
              <div className="p-1.5 rounded-lg bg-teal-100 dark:bg-teal-900/30">
                <Download className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              </div>
              <div>
                <p className="text-sm font-medium">{t.settings.exportData}</p>
                <p className="text-xs text-muted-foreground">
                  {t.settings.downloadBackup}
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportData}
              className="text-teal-600 dark:text-teal-400 border-teal-200 dark:border-teal-800 hover:bg-teal-50 dark:hover:bg-teal-950/20 gap-1"
            >
              <Download className="h-3.5 w-3.5" />
              {t.settings.export}
            </Button>
          </div>

          {/* Import Data */}
          <div className="flex items-center justify-between p-3 rounded-xl hover:bg-amber-50/50 dark:hover:bg-amber-950/10 transition-colors border border-amber-100 dark:border-amber-900/30">
            <div className="flex items-center gap-3">
              <div className="p-1.5 rounded-lg bg-amber-100 dark:bg-amber-900/30">
                <Upload className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <p className="text-sm font-medium">{t.settings.importData}</p>
                <p className="text-xs text-muted-foreground">
                  {t.settings.restoreBackup}
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleImportFileSelect}
              className="text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800 hover:bg-amber-50 dark:hover:bg-amber-950/20 gap-1"
            >
              <Upload className="h-3.5 w-3.5" />
              {t.settings.import}
            </Button>
          </div>

          <Separator />

          {/* Reset Achievements */}
          <div className="flex items-center justify-between p-3 rounded-xl hover:bg-red-50/50 dark:hover:bg-red-950/10 transition-colors border border-red-100 dark:border-red-900/30">
            <div className="flex items-center gap-3">
              <div className="p-1.5 rounded-lg bg-red-100 dark:bg-red-900/30">
                <Trash2 className="h-4 w-4 text-red-500" />
              </div>
              <div>
                <p className="text-sm font-medium">{t.settings.resetAchievements}</p>
                <p className="text-xs text-muted-foreground">
                  {unlockedCount} of {achievements.length} {t.settings.unlocked} — {t.settings.clearAllProgress}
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
              {t.settings.reset}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Theme Preview Card - when toggling theme */}
      <Card className="animate-ems-slide-up shadow-sm overflow-hidden">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-amber-100 to-orange-100 dark:from-indigo-900/40 dark:to-purple-900/40">
              {isDark ? <Moon className="h-4 w-4 text-indigo-400" /> : <Sun className="h-4 w-4 text-amber-600" />}
            </div>
            {t.settings.themePreview}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            <div
              className={`ems-theme-preview rounded-xl p-3 cursor-pointer ${!isDark ? 'border-teal-500 shadow-md shadow-teal-500/10' : ''}`}
              onClick={() => setTheme('light')}
            >
              <div className="bg-white rounded-lg p-2.5 border border-gray-200 shadow-sm">
                <div className="h-2 w-12 bg-gray-200 rounded mb-1.5" />
                <div className="h-1.5 w-20 bg-gray-100 rounded mb-2" />
                <div className="flex gap-1">
                  <div className="h-1.5 flex-1 bg-teal-400 rounded" />
                  <div className="h-1.5 flex-1 bg-gray-100 rounded" />
                </div>
              </div>
              <p className="text-xs text-center mt-1.5 font-medium">{t.settings.light}</p>
            </div>
            <div
              className={`ems-theme-preview rounded-xl p-3 cursor-pointer ${isDark ? 'border-teal-500 shadow-md shadow-teal-500/10' : ''}`}
              onClick={() => setTheme('dark')}
            >
              <div className="bg-gray-900 rounded-lg p-2.5 border border-gray-700 shadow-sm">
                <div className="h-2 w-12 bg-gray-700 rounded mb-1.5" />
                <div className="h-1.5 w-20 bg-gray-800 rounded mb-2" />
                <div className="flex gap-1">
                  <div className="h-1.5 flex-1 bg-teal-500 rounded" />
                  <div className="h-1.5 flex-1 bg-gray-800 rounded" />
                </div>
              </div>
              <p className="text-xs text-center mt-1.5 font-medium">{t.settings.dark}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* What's New Section */}
      <Card className="animate-ems-slide-up shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-teal-100 to-emerald-100 dark:from-teal-900/40 dark:to-emerald-900/40">
              <Sparkles className="h-4 w-4 text-teal-600 dark:text-teal-400" />
            </div>
            {t.settings.whatsNew}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5">
          {[
            { label: 'ECG Heartbeat Animation', desc: 'Animated heartbeat line in hero card', badge: 'New' },
            { label: 'Exam Readiness Gauge', desc: 'Visual readiness score on home page', badge: 'New' },
            { label: 'Confidence Self-Rating', desc: 'Rate your confidence after each answer', badge: 'New' },
            { label: 'Grade Performance Card', desc: 'TESDA-style performance level on Progress', badge: 'New' },
            { label: 'Study Recommendations', desc: 'Smart suggestions for what to study next', badge: 'New' },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted/30 transition-colors">
              <Badge className={`text-[10px] border-0 shrink-0 mt-0.5 ${i < 3 ? 'ems-new-badge-pulse ems-grade-outstanding' : 'bg-muted text-muted-foreground'}`}>{item.badge}</Badge>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* About Section */}
      <Card className="animate-ems-slide-up shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-slate-100 to-gray-100 dark:from-slate-800/40 dark:to-gray-800/40">
              <Info className="h-4 w-4 text-slate-600 dark:text-slate-400" />
            </div>
            {t.settings.about}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/30 transition-colors">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{t.settings.appName}</span>
            </div>
            <span className="text-sm font-medium">EMS NC II Reviewer</span>
          </div>
          <Separator />
          <div className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/30 transition-colors">
            <div className="flex items-center gap-2">
              <Code className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{t.settings.version}</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-xs">2.0.0</Badge>
              <a
                href="https://github.com/ems-nc2-reviewer/changelog"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-teal-600 dark:text-teal-400 hover:underline"
              >
                Changelog
              </a>
            </div>
          </div>
          <Separator />
          <div className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/30 transition-colors">
            <div className="flex items-center gap-2">
              <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{t.settings.questions}</span>
            </div>
            <span className="text-sm font-medium">{totalQuestionsAnswered} {t.settings.answeredCount}</span>
          </div>
          <Separator />
          <div className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/30 transition-colors">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{t.nav.scenarios}</span>
            </div>
            <span className="text-sm font-medium">{scenarioAttempts.length} {t.settings.scenariosCompleted}</span>
          </div>
          <Separator />
          <div className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/30 transition-colors">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{t.settings.studyTimeMinutes}</span>
            </div>
            <span className="text-sm font-medium">
              {Math.floor(totalStudyTimeSeconds / 60)} {t.settings.minutes}
            </span>
          </div>
          <Separator />
          <div className="p-3 rounded-xl bg-muted/30">
            <p className="text-xs text-muted-foreground leading-relaxed">
              {t.settings.appDescription}
            </p>
          </div>
          <Separator />
          <div className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/30 transition-colors">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{t.settings.credits}</span>
            </div>
            <span className="text-xs text-muted-foreground">{t.settings.builtForFilipino}</span>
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
            {isFilipino
              ? 'Ginawa para sa offline-capable na pag-aaral at pagsuri. Dinisenyo upang tulungan ang mga nangangarap na maging Emergency Medical Services professionals na maghanda sa TESDA NC II certification.'
              : 'Built for offline-capable study and review. Designed to help aspiring Emergency Medical Services professionals prepare for TESDA NC II certification.'}
          </p>
          <div className="flex items-center gap-1 text-xs text-muted-foreground/60">
            <Heart className="h-3 w-3 text-red-400 fill-red-400" />
            {isFilipino ? 'Ginawa para sa mga Pilipinong EMS estudyante' : 'Made for Filipino EMS students'}
          </div>
        </div>
      </div>

      {/* Reset Achievements Dialog */}
      <Dialog open={showResetAchievementsDialog} onOpenChange={setShowResetAchievementsDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-red-600 dark:text-red-400 flex items-center gap-2">
              <Trash2 className="h-5 w-5" />
              {t.settings.resetAllAchievements}
            </DialogTitle>
            <DialogDescription>
              {t.settings.resetWarning}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setShowResetAchievementsDialog(false)}>
              {t.settings.cancel}
            </Button>
            <Button variant="destructive" onClick={handleResetAchievements} className="gap-1">
              <Trash2 className="h-4 w-4" />
              {t.settings.resetAchievementsBtn}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Import Data Confirmation Dialog */}
      <Dialog open={showImportDialog} onOpenChange={setShowImportDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-amber-600 dark:text-amber-400 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              {t.settings.restoreBackupData}
            </DialogTitle>
            <DialogDescription>
              {t.settings.restoreWarning}
            </DialogDescription>
          </DialogHeader>
          {pendingImportData && (
            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800">
              <p className="text-xs font-medium text-amber-800 dark:text-amber-300 mb-1">
                {t.settings.backupContains}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {Object.keys(pendingImportData).map((key) => (
                  <Badge key={key} variant="secondary" className="text-xs bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border-0">
                    <CheckCircle2 className="h-2.5 w-2.5 mr-1" />
                    {key.replace('ems-', '').replace(/-/g, ' ')}
                  </Badge>
                ))}
              </div>
            </div>
          )}
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => { setShowImportDialog(false); setPendingImportData(null); }}>
              {t.settings.cancel}
            </Button>
            <Button
              onClick={handleConfirmImport}
              className="gap-1 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white"
            >
              <Upload className="h-4 w-4" />
              {t.settings.restoreBackupBtn}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
