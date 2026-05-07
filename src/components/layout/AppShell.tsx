'use client';

import { useEffect, lazy, Suspense, useMemo } from 'react';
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
  Zap,
  Bookmark,
  Trophy,
  GraduationCap,
  Award,
  ClipboardList,
  Timer,
  Pill,
  Brain,
  Loader2,
  Calculator,
  FileText,
  CalendarDays,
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
import { useMounted } from '@/hooks/use-mounted';
import { useTranslation } from '@/lib/i18n';

// Eagerly load HomePage (default route)
import { HomePage } from '@/components/modules/HomePage';

// Lazy load all other modules for performance
const SelfAssessment = lazy(() => import('@/components/modules/SelfAssessment').then(m => ({ default: m.SelfAssessment })));
const PreHospitalScenarios = lazy(() => import('@/components/modules/PreHospitalScenarios').then(m => ({ default: m.PreHospitalScenarios })));
const AcronymsDatabase = lazy(() => import('@/components/modules/AcronymsDatabase').then(m => ({ default: m.AcronymsDatabase })));
const RadioGuide = lazy(() => import('@/components/modules/RadioGuide').then(m => ({ default: m.RadioGuide })));
const ProgressPage = lazy(() => import('@/components/modules/ProgressPage').then(m => ({ default: m.ProgressPage })));
const SettingsPage = lazy(() => import('@/components/modules/SettingsPage').then(m => ({ default: m.SettingsPage })));
const DailyChallenge = lazy(() => import('@/components/modules/DailyChallenge').then(m => ({ default: m.DailyChallenge })));
const BookmarkReview = lazy(() => import('@/components/modules/BookmarkReview').then(m => ({ default: m.BookmarkReview })));
const Achievements = lazy(() => import('@/components/modules/Achievements').then(m => ({ default: m.Achievements })));
const StudyReview = lazy(() => import('@/components/modules/StudyReview').then(m => ({ default: m.StudyReview })));
const PracticeExam = lazy(() => import('@/components/modules/PracticeExam').then(m => ({ default: m.PracticeExam })));
const ProcedureChecklist = lazy(() => import('@/components/modules/ProcedureChecklist').then(m => ({ default: m.ProcedureChecklist })));
const StudyStats = lazy(() => import('@/components/modules/StudyStats').then(m => ({ default: m.StudyStats })));
const Leaderboard = lazy(() => import('@/components/modules/Leaderboard').then(m => ({ default: m.Leaderboard })));
const StudyTimer = lazy(() => import('@/components/modules/StudyTimer').then(m => ({ default: m.StudyTimer })));
const DrugReference = lazy(() => import('@/components/modules/DrugReference').then(m => ({ default: m.DrugReference })));
const ProcedureSimulation = lazy(() => import('@/components/modules/ProcedureSimulation').then(m => ({ default: m.ProcedureSimulation })));
const EMSCalculator = lazy(() => import('@/components/modules/EMSCalculator').then(m => ({ default: m.EMSCalculator })));
const CaseStudies = lazy(() => import('@/components/modules/CaseStudies').then(m => ({ default: m.CaseStudies })));
const StudyPlanner = lazy(() => import('@/components/modules/StudyPlanner').then(m => ({ default: m.StudyPlanner })));

// Module loading fallback with skeleton spinner
function ModuleLoader() {
  const { t } = useTranslation();
  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="h-8 w-8 text-teal-500 animate-spin" />
        <p className="text-sm text-muted-foreground">{t.app.loading}</p>
      </div>
    </div>
  );
}

// Lazy component map — avoids re-creating lazy components on every render
const LAZY_COMPONENTS: Record<string, React.LazyExoticComponent<React.ComponentType>> = {
  'assessment': SelfAssessment,
  'scenarios': PreHospitalScenarios,
  'daily-challenge': DailyChallenge,
  'acronyms': AcronymsDatabase,
  'radio': RadioGuide,
  'study-review': StudyReview,
  'bookmarks': BookmarkReview,
  'achievements': Achievements,
  'progress': ProgressPage,
  'settings': SettingsPage,
  'practice-exam': PracticeExam,
  'procedures': ProcedureChecklist,
  'study-stats': StudyStats,
  'leaderboard': Leaderboard,
  'study-timer': StudyTimer,
  'drug-reference': DrugReference,
  'procedure-simulation': ProcedureSimulation,
  'ems-calculator': EMSCalculator,
  'case-studies': CaseStudies,
  'study-planner': StudyPlanner,
};

function PageRenderer({ page }: { page: Page }) {
  // HomePage is eagerly loaded — no Suspense needed
  if (page === 'home') return <HomePage />;

  const LazyComponent = LAZY_COMPONENTS[page];
  if (!LazyComponent) return <HomePage />;

  return (
    <Suspense fallback={<ModuleLoader />}>
      <LazyComponent />
    </Suspense>
  );
}

export function AppShell() {
  const { currentPage, setCurrentPage, sidebarOpen, setSidebarOpen } = useAppStore();
  const { isOnline, isInstallable, install } = usePWA();
  const { theme, setTheme } = useTheme();
  const isMobile = useIsMobile();
  const mounted = useMounted();
  const { t } = useTranslation();

  // Nav items defined inside component so they can reference translation keys
  const mainNavItems: { page: Page; label: string; icon: React.ElementType }[] = [
    { page: 'home', label: t.nav.home, icon: Home },
    { page: 'assessment', label: t.nav.assess, icon: ClipboardCheck },
    { page: 'practice-exam', label: t.nav.exam, icon: Award },
    { page: 'scenarios', label: t.nav.scenarios, icon: Activity },
    { page: 'daily-challenge', label: t.nav.daily, icon: Zap },
    { page: 'acronyms', label: t.nav.acronyms, icon: BookOpen },
  ];

  const moreNavItems: { page: Page; label: string; icon: React.ElementType }[] = [
    { page: 'study-planner', label: t.nav.studyPlanner, icon: CalendarDays },
    { page: 'ems-calculator', label: t.nav.calculator, icon: Calculator },
    { page: 'case-studies', label: t.nav.caseStudies, icon: FileText },
    { page: 'procedures', label: t.nav.procedures, icon: ClipboardList },
    { page: 'study-review', label: t.nav.studyReview, icon: GraduationCap },
    { page: 'study-timer', label: t.nav.studyTimer, icon: Timer },
    { page: 'drug-reference', label: t.nav.drugReference, icon: Pill },
    { page: 'procedure-simulation', label: t.nav.simulations, icon: Brain },
    { page: 'study-stats', label: t.nav.studyStats, icon: BarChart3 },
    { page: 'leaderboard', label: t.nav.leaderboard, icon: Trophy },
    { page: 'bookmarks', label: t.nav.bookmarks, icon: Bookmark },
    { page: 'progress', label: t.nav.progress, icon: BarChart3 },
    { page: 'radio', label: t.nav.radio, icon: Radio },
    { page: 'settings', label: t.nav.settings, icon: Settings },
  ];

  const allNavItems = useMemo(() => [...mainNavItems, ...moreNavItems], [mainNavItems, moreNavItems]);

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
      {/* Header - Teal-to-emerald gradient */}
      <header className="sticky top-0 z-50 w-full border-b border-teal-200/30 dark:border-teal-800/30 bg-gradient-to-r from-teal-600/95 via-emerald-600/95 to-teal-600/95 backdrop-blur-lg supports-[backdrop-filter]:bg-gradient-to-r supports-[backdrop-filter]:from-teal-600/85 supports-[backdrop-filter]:via-emerald-600/85 supports-[backdrop-filter]:to-teal-600/85">
        <div className="flex h-14 items-center justify-between px-4">
          {/* Left: Menu (desktop) + Title */}
          <div className="flex items-center gap-2">
            {currentPage !== 'home' && (
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden h-9 w-9 text-white/80 hover:text-white hover:bg-white/10"
                onClick={() => setCurrentPage('home')}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
            <span className="flex items-center gap-2 font-bold text-base md:text-lg">
              <span className="text-xl">🚑</span>
              <span className="text-white">
                {t.app.title}
              </span>
            </span>
          </div>

          {/* Right: Online status + Theme toggle + More (mobile) */}
          <div className="flex items-center gap-1">
            {/* Online/Offline indicator - defer to client to avoid hydration mismatch */}
            {mounted ? (
              <Badge
                variant={isOnline ? 'default' : 'destructive'}
                className={`text-xs gap-1 px-2 py-0.5 border-0 ${
                  isOnline
                    ? 'bg-white/20 text-white dark:bg-white/15 dark:text-white'
                    : ''
                }`}
              >
                {isOnline ? (
                  <Wifi className="h-3 w-3" />
                ) : (
                  <WifiOff className="h-3 w-3" />
                )}
                <span className="hidden sm:inline">
                  {isOnline ? t.app.online : t.app.offline}
                </span>
              </Badge>
            ) : (
              <Badge className="text-xs gap-1 px-2 py-0.5 border-0 bg-white/20 text-white dark:bg-white/15 dark:text-white opacity-0">
                <Wifi className="h-3 w-3" />
                <span className="hidden sm:inline">{t.app.online}</span>
              </Badge>
            )}

            {/* Theme toggle - defer to client to avoid hydration mismatch */}
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 text-white/80 hover:text-white hover:bg-white/10"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              <span className="text-base">
                {mounted && theme === 'dark' ? '☀️' : '🌙'}
              </span>
            </Button>

            {/* Mobile more menu */}
            {isMobile && (
              <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-9 w-9 text-white/80 hover:text-white hover:bg-white/10">
                    <Menu className="h-4 w-4" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-72 p-0 glass-card">
                  <SheetHeader className="p-4 border-b border-teal-200/30 dark:border-teal-800/30">
                    <SheetTitle className="flex items-center gap-2">
                      <span>🚑</span>
                      <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
                        {t.app.title}
                      </span>
                    </SheetTitle>
                  </SheetHeader>
                  <nav className="p-2">
                    {allNavItems.map((item, idx) => (
                      <button
                        key={item.page}
                        onClick={() => handleNavClick(item.page)}
                        className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-all duration-200 ${
                          idx < allNavItems.length - 1 ? 'mb-0.5' : ''
                        } ${
                          currentPage === item.page
                            ? 'bg-gradient-to-r from-teal-50 to-emerald-50 text-teal-700 dark:from-teal-900/30 dark:to-emerald-900/30 dark:text-teal-400 font-medium shadow-sm'
                            : 'text-muted-foreground hover:bg-muted/60'
                        }`}
                      >
                        <div className={`p-1.5 rounded-lg transition-colors duration-200 ${
                          currentPage === item.page
                            ? 'bg-teal-100 dark:bg-teal-800/40'
                            : ''
                        }`}>
                          <item.icon className="h-5 w-5" />
                        </div>
                        <span className="font-medium">{item.label}</span>
                        {currentPage === item.page && (
                          <div className="ml-auto h-2 w-2 rounded-full bg-teal-500 animate-ems-bounce-dot" />
                        )}
                      </button>
                    ))}
                  </nav>
                  {isInstallable && (
                    <div className="p-4 border-t border-teal-200/30 dark:border-teal-800/30 animate-ems-slide-up">
                      <Button
                        onClick={install}
                        className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white gap-2 shadow-lg shadow-teal-500/20"
                      >
                        <Download className="h-4 w-4" />
                        {t.app.installApp}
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
        {/* Desktop Sidebar - Frosted glass effect */}
        {!isMobile && (
          <aside className="sticky top-14 h-[calc(100vh-3.5rem)] w-56 border-r border-teal-200/20 dark:border-teal-800/20 bg-card/80 backdrop-blur-xl overflow-y-auto hidden md:block custom-scrollbar">
            <nav className="p-3 space-y-1">
              {allNavItems.map((item, idx) => (
                <button
                  key={item.page}
                  onClick={() => handleNavClick(item.page)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-200 ${
                    idx < allNavItems.length - 1 ? 'mb-0.5' : ''
                  } ${
                    currentPage === item.page
                      ? 'bg-gradient-to-r from-teal-50 to-emerald-50 text-teal-700 dark:from-teal-900/25 dark:to-emerald-900/25 dark:text-teal-400 font-medium shadow-sm'
                      : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
                  }`}
                >
                  <div className={`p-1.5 rounded-lg transition-colors duration-200 ${
                    currentPage === item.page
                      ? 'bg-teal-100 dark:bg-teal-800/40'
                      : ''
                  }`}>
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span>{item.label}</span>
                  {currentPage === item.page && (
                    <div className="ml-auto h-2 w-2 rounded-full bg-teal-500 animate-ems-bounce-dot" />
                  )}
                </button>
              ))}
            </nav>
            {isInstallable && (
              <div className="p-3 mt-4 animate-ems-slide-up">
                <Button
                  onClick={install}
                  className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white gap-2 shadow-lg shadow-teal-500/20 animate-ems-breathing-glow btn-ripple"
                  size="sm"
                >
                  <Download className="h-4 w-4" />
                  {t.app.installApp}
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
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="pb-20 md:pb-6"
            >
              <PageRenderer page={currentPage} />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Mobile Bottom Navigation - Shadow glow */}
      {isMobile && (
        <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-teal-200/20 dark:border-teal-800/20 bg-card/90 backdrop-blur-xl supports-[backdrop-filter]:bg-card/80 shadow-[0_-4px_20px_rgba(20,184,166,0.08)] safe-area-bottom">
          <div className="flex items-center justify-around h-16 px-2">
            {mainNavItems.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <button
                  key={item.page}
                  onClick={() => handleNavClick(item.page)}
                  className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-2xl min-w-[52px] transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-white shadow-lg shadow-teal-500/25 scale-105'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  <span className="text-[10px] font-medium leading-tight">
                    {item.label}
                  </span>
                  {isActive && (
                    <span className="h-1 w-1 rounded-full bg-white animate-ems-bounce-dot" />
                  )}
                </button>
              );
            })}
            {/* More button */}
            <Sheet>
              <SheetTrigger asChild>
                <button
                  className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-2xl min-w-[52px] transition-all duration-300 ${
                    moreNavItems.some((i) => i.page === currentPage)
                      ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-white shadow-lg shadow-teal-500/25 scale-105'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <MoreHorizontal className="h-5 w-5" />
                  <span className="text-[10px] font-medium leading-tight">
                    {t.app.more}
                  </span>
                </button>
              </SheetTrigger>
              <SheetContent side="bottom" className="rounded-t-2xl glass-card">
                <div className="p-4 space-y-2">
                  {moreNavItems.map((item) => (
                    <button
                      key={item.page}
                      onClick={() => {
                        handleNavClick(item.page);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200 ${
                        currentPage === item.page
                          ? 'bg-gradient-to-r from-teal-50 to-emerald-50 text-teal-700 dark:from-teal-900/30 dark:to-emerald-900/30 dark:text-teal-400 font-medium shadow-sm'
                          : 'text-muted-foreground hover:bg-muted/60'
                      }`}
                    >
                      <div className={`p-1.5 rounded-lg transition-colors duration-200 ${
                        currentPage === item.page
                          ? 'bg-teal-100 dark:bg-teal-800/40'
                          : ''
                      }`}>
                        <item.icon className="h-5 w-5" />
                      </div>
                      <span className="font-medium">{item.label}</span>
                      {currentPage === item.page && (
                        <div className="ml-auto h-2 w-2 rounded-full bg-teal-500 animate-ems-bounce-dot" />
                      )}
                    </button>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      )}

      {/* PWA Install Banner - Slide-up animation */}
      {isInstallable && !isMobile && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 animate-ems-slide-up">
          <div className="glass-card rounded-full px-1 py-1 flex items-center gap-2 shadow-xl shadow-teal-500/10">
            <span className="text-sm pl-3 text-muted-foreground hidden sm:inline">{t.app.studyOffline}</span>
            <Button
              onClick={install}
              className="bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white gap-2 rounded-full shadow-lg shadow-teal-500/25 animate-ems-breathing-glow btn-ripple"
            >
              <Download className="h-4 w-4" />
              {t.app.install}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
