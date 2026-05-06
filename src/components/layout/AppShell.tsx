'use client';

import { useEffect } from 'react';
import { useTheme } from 'next-themes';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  ClipboardCheck,
  Activity,
  BookOpen,
  Radio,
  BarChart3,
  Settings,
  Download,
  Wifi,
  WifiOff,
  Menu,
  X,
  MoreHorizontal,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useAppStore, type Page } from '@/lib/store/app-store';
import { usePWA } from '@/hooks/use-pwa';
import { useIsMobile } from '@/hooks/use-mobile';
import { HomePage } from '@/components/modules/HomePage';
import { SelfAssessment } from '@/components/modules/SelfAssessment';
import { PreHospitalScenarios } from '@/components/modules/PreHospitalScenarios';
import { AcronymsDatabase } from '@/components/modules/AcronymsDatabase';
import { RadioGuide } from '@/components/modules/RadioGuide';
import { ProgressPage } from '@/components/modules/ProgressPage';
import { SettingsPage } from '@/components/modules/SettingsPage';

const mainNavItems: { page: Page; label: string; icon: React.ElementType }[] = [
  { page: 'home', label: 'Home', icon: Home },
  { page: 'assessment', label: 'Assess', icon: ClipboardCheck },
  { page: 'scenarios', label: 'Scenarios', icon: Activity },
  { page: 'acronyms', label: 'Acronyms', icon: BookOpen },
  { page: 'radio', label: 'Radio', icon: Radio },
];

const moreNavItems: { page: Page; label: string; icon: React.ElementType }[] = [
  { page: 'progress', label: 'Progress', icon: BarChart3 },
  { page: 'settings', label: 'Settings', icon: Settings },
];

const allNavItems = [...mainNavItems, ...moreNavItems];

function PageRenderer({ page }: { page: Page }) {
  switch (page) {
    case 'home':
      return <HomePage />;
    case 'assessment':
      return <SelfAssessment />;
    case 'scenarios':
      return <PreHospitalScenarios />;
    case 'acronyms':
      return <AcronymsDatabase />;
    case 'radio':
      return <RadioGuide />;
    case 'progress':
      return <ProgressPage />;
    case 'settings':
      return <SettingsPage />;
    default:
      return <HomePage />;
  }
}

export function AppShell() {
  const { currentPage, setCurrentPage, sidebarOpen, setSidebarOpen } = useAppStore();
  const { isOnline, isInstallable, install } = usePWA();
  const { theme, setTheme } = useTheme();
  const isMobile = useIsMobile();

  // Close sidebar on page change
  useEffect(() => {
    setSidebarOpen(false);
  }, [currentPage, setSidebarOpen]);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const handleNavClick = (page: Page) => {
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
        <div className="flex h-14 items-center justify-between px-4">
          {/* Left: Menu (desktop) + Title */}
          <div className="flex items-center gap-2">
            {currentPage !== 'home' && (
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden h-9 w-9"
                onClick={() => setCurrentPage('home')}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
            <span className="flex items-center gap-2 font-bold text-base md:text-lg">
              <span className="text-xl">🚑</span>
              <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
                EMS NC II Reviewer
              </span>
            </span>
          </div>

          {/* Right: Online status + Theme toggle + More (mobile) */}
          <div className="flex items-center gap-1">
            {/* Online/Offline indicator */}
            <Badge
              variant={isOnline ? 'default' : 'destructive'}
              className={`text-xs gap-1 px-2 py-0.5 ${
                isOnline
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                  : ''
              }`}
            >
              {isOnline ? (
                <Wifi className="h-3 w-3" />
              ) : (
                <WifiOff className="h-3 w-3" />
              )}
              <span className="hidden sm:inline">
                {isOnline ? 'Online' : 'Offline'}
              </span>
            </Badge>

            {/* Theme toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              <span className="text-base">
                {theme === 'dark' ? '☀️' : '🌙'}
              </span>
            </Button>

            {/* Mobile more menu */}
            {isMobile && (
              <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-9 w-9">
                    <Menu className="h-4 w-4" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-72 p-0">
                  <SheetHeader className="p-4 border-b">
                    <SheetTitle className="flex items-center gap-2">
                      <span>🚑</span>
                      <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
                        EMS NC II Reviewer
                      </span>
                    </SheetTitle>
                  </SheetHeader>
                  <nav className="p-2">
                    {allNavItems.map((item) => (
                      <button
                        key={item.page}
                        onClick={() => handleNavClick(item.page)}
                        className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-left transition-colors ${
                          currentPage === item.page
                            ? 'bg-teal-50 text-teal-700 dark:bg-teal-900/20 dark:text-teal-400'
                            : 'text-muted-foreground hover:bg-muted'
                        }`}
                      >
                        <item.icon className="h-5 w-5" />
                        <span className="font-medium">{item.label}</span>
                      </button>
                    ))}
                  </nav>
                  {isInstallable && (
                    <div className="p-4 border-t">
                      <Button
                        onClick={install}
                        className="w-full bg-teal-600 hover:bg-teal-700 text-white gap-2"
                      >
                        <Download className="h-4 w-4" />
                        Install App
                      </Button>
                    </div>
                  )}
                </SheetContent>
              </Sheet>
            )}
          </div>
        </div>
      </header>

      {/* Desktop Layout: Sidebar + Content */}
      <div className="flex flex-1">
        {/* Desktop Sidebar */}
        {!isMobile && (
          <aside className="sticky top-14 h-[calc(100vh-3.5rem)] w-56 border-r bg-card overflow-y-auto hidden md:block">
            <nav className="p-3 space-y-1">
              {allNavItems.map((item) => (
                <button
                  key={item.page}
                  onClick={() => handleNavClick(item.page)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                    currentPage === item.page
                      ? 'bg-teal-50 text-teal-700 dark:bg-teal-900/20 dark:text-teal-400 font-medium'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
            {isInstallable && (
              <div className="p-3 mt-4">
                <Button
                  onClick={install}
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white gap-2"
                  size="sm"
                >
                  <Download className="h-4 w-4" />
                  Install App
                </Button>
              </div>
            )}
          </aside>
        )}

        {/* Main Content */}
        <main className="flex-1 min-h-0 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="pb-20 md:pb-6"
            >
              <PageRenderer page={currentPage} />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      {isMobile && (
        <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80 safe-area-bottom">
          <div className="flex items-center justify-around h-16 px-2">
            {mainNavItems.map((item) => (
              <button
                key={item.page}
                onClick={() => handleNavClick(item.page)}
                className={`flex flex-col items-center justify-center gap-0.5 px-2 py-1 rounded-lg min-w-[52px] transition-colors ${
                  currentPage === item.page
                    ? 'text-teal-600 dark:text-teal-400'
                    : 'text-muted-foreground'
                }`}
              >
                <item.icon className="h-5 w-5" />
                <span className="text-[10px] font-medium leading-tight">
                  {item.label}
                </span>
              </button>
            ))}
            {/* More button */}
            <Sheet>
              <SheetTrigger asChild>
                <button
                  className={`flex flex-col items-center justify-center gap-0.5 px-2 py-1 rounded-lg min-w-[52px] transition-colors ${
                    moreNavItems.some((i) => i.page === currentPage)
                      ? 'text-teal-600 dark:text-teal-400'
                      : 'text-muted-foreground'
                  }`}
                >
                  <MoreHorizontal className="h-5 w-5" />
                  <span className="text-[10px] font-medium leading-tight">
                    More
                  </span>
                </button>
              </SheetTrigger>
              <SheetContent side="bottom" className="rounded-t-2xl">
                <div className="p-4 space-y-2">
                  {moreNavItems.map((item) => (
                    <button
                      key={item.page}
                      onClick={() => {
                        handleNavClick(item.page);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors ${
                        currentPage === item.page
                          ? 'bg-teal-50 text-teal-700 dark:bg-teal-900/20 dark:text-teal-400'
                          : 'text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      <item.icon className="h-5 w-5" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      )}

      {/* PWA Install Banner */}
      {isInstallable && !isMobile && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
          <Button
            onClick={install}
            className="bg-teal-600 hover:bg-teal-700 text-white gap-2 shadow-lg"
          >
            <Download className="h-4 w-4" />
            Install EMS NC II Reviewer
          </Button>
        </div>
      )}
    </div>
  );
}
