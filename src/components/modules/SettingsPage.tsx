'use client';

import { Settings, Moon, Sun, Download, Wifi, WifiOff, Smartphone, Shield, Info } from 'lucide-react';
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
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Settings className="h-6 w-6 text-muted-foreground" />
          Settings
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Customize your study experience
        </p>
      </div>

      {/* Appearance */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Sun className="h-4 w-4" />
            Appearance
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {isDark ? (
                <Moon className="h-4 w-4 text-muted-foreground" />
              ) : (
                <Sun className="h-4 w-4 text-muted-foreground" />
              )}
              <Label htmlFor="dark-mode" className="cursor-pointer">
                Dark Mode
              </Label>
            </div>
            <Switch
              id="dark-mode"
              checked={isDark}
              onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
            />
          </div>
        </CardContent>
      </Card>

      {/* PWA / Offline */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Smartphone className="h-4 w-4" />
            App Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {isOnline ? (
                <Wifi className="h-4 w-4 text-emerald-500" />
              ) : (
                <WifiOff className="h-4 w-4 text-red-500" />
              )}
              <div>
                <p className="text-sm font-medium">Connection Status</p>
                <p className="text-xs text-muted-foreground">
                  {isOnline ? 'Online — all features available' : 'Offline — using cached content'}
                </p>
              </div>
            </div>
            <Badge variant={isOnline ? 'default' : 'destructive'} className="text-xs">
              {isOnline ? 'Online' : 'Offline'}
            </Badge>
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-teal-500" />
              <div>
                <p className="text-sm font-medium">Offline Support</p>
                <p className="text-xs text-muted-foreground">
                  {offlineReady
                    ? 'Content cached for offline use'
                    : 'Caching in progress...'}
                </p>
              </div>
            </div>
            <Badge variant="secondary" className="text-xs">
              {offlineReady ? 'Ready' : 'Pending'}
            </Badge>
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Download className="h-4 w-4 text-muted-foreground" />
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
                className="bg-teal-600 hover:bg-teal-700 text-white"
              >
                Install
              </Button>
            )}
            {isInstalled && (
              <Badge className="text-xs bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                Installed
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      {/* About */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Info className="h-4 w-4" />
            About
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">App Name</span>
            <span className="text-sm font-medium">EMS NC II Reviewer</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Version</span>
            <span className="text-sm font-medium">1.0.0</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Questions</span>
            <span className="text-sm font-medium">{totalQuestionsAnswered} answered</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Scenarios</span>
            <span className="text-sm font-medium">{scenarioAttempts.length} completed</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Study Time</span>
            <span className="text-sm font-medium">
              {Math.floor(totalStudyTimeSeconds / 60)} minutes
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Footer */}
      <p className="text-center text-xs text-muted-foreground pb-4">
        TESDA EMS NC II Assessment Reviewer PWA
        <br />
        Built for offline-capable study and review
      </p>
    </div>
  );
}
