'use client';

import { Settings, Moon, Sun, Download, Wifi, WifiOff, Smartphone, Shield, Info, Heart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useTheme } from 'next-themes';
import { usePWA } from '@/hooks/use-pwa';
import { useProgressStore } from '@/lib/store/progress-store';

export function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { isInstallable, isInstalled, isOnline, install, offlineReady } = usePWA();
  const { totalQuestionsAnswered, scenarioAttempts, totalStudyTimeSeconds } = useProgressStore();

  const isDark = theme === 'dark';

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

      {/* Appearance - Section icon with gradient background + smooth day/night toggle */}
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
        </CardContent>
      </Card>

      {/* PWA / Offline - Section icon with gradient */}
      <Card className="animate-ems-slide-up stagger-2 shadow-sm">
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

          {/* Install button with gradient and download animation */}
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

      {/* About - Version info with clean card design */}
      <Card className="animate-ems-slide-up stagger-3 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-slate-100 to-gray-100 dark:from-slate-800/40 dark:to-gray-800/40">
              <Info className="h-4 w-4 text-slate-600 dark:text-slate-400" />
            </div>
            About
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-center justify-between p-1.5 rounded-lg hover:bg-muted/30 transition-colors">
            <span className="text-sm text-muted-foreground">App Name</span>
            <span className="text-sm font-medium">EMS NC II Reviewer</span>
          </div>
          <div className="flex items-center justify-between p-1.5 rounded-lg hover:bg-muted/30 transition-colors">
            <span className="text-sm text-muted-foreground">Version</span>
            <Badge variant="secondary" className="text-xs">1.0.0</Badge>
          </div>
          <div className="flex items-center justify-between p-1.5 rounded-lg hover:bg-muted/30 transition-colors">
            <span className="text-sm text-muted-foreground">Questions</span>
            <span className="text-sm font-medium">{totalQuestionsAnswered} answered</span>
          </div>
          <div className="flex items-center justify-between p-1.5 rounded-lg hover:bg-muted/30 transition-colors">
            <span className="text-sm text-muted-foreground">Scenarios</span>
            <span className="text-sm font-medium">{scenarioAttempts.length} completed</span>
          </div>
          <div className="flex items-center justify-between p-1.5 rounded-lg hover:bg-muted/30 transition-colors">
            <span className="text-sm text-muted-foreground">Study Time</span>
            <span className="text-sm font-medium">
              {Math.floor(totalStudyTimeSeconds / 60)} minutes
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Medical-themed footer/about section */}
      <div className="pt-2 pb-6 animate-ems-fade-in">
        <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-gradient-to-br from-teal-50/50 to-emerald-50/50 dark:from-teal-950/10 dark:to-emerald-950/10 border border-teal-200/30 dark:border-teal-800/30">
          <div className="flex items-center gap-2">
            {/* Medical cross SVG */}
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
    </div>
  );
}
