'use client';

import { useState, useEffect, useCallback, useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/lib/store/app-store';

interface TourStep {
  title: string;
  description: string;
  emoji: string;
  targetId?: string;
}

const tourSteps: TourStep[] = [
  {
    title: 'Welcome!',
    description: 'Your pocket guide to acing the TESDA certification exam.',
    emoji: '🚑',
  },
  {
    title: 'Self-Assessment',
    description: 'Test your knowledge with 200+ questions across 10 categories. Choose Practice, Timed, or Review mode.',
    emoji: '📝',
    targetId: 'tour-nav-assessment',
  },
  {
    title: 'Daily Challenge',
    description: 'Complete a new set of questions every day to build your streak and earn stars!',
    emoji: '⭐',
    targetId: 'tour-nav-daily',
  },
  {
    title: 'Acronyms Flashcards',
    description: 'Study 107 EMS acronyms with interactive flashcards. Mark what you know and focus on what you don\'t.',
    emoji: '📇',
    targetId: 'tour-nav-acronyms',
  },
  {
    title: 'Get Started!',
    description: 'Start exploring and good luck on your exam!',
    emoji: '🎯',
  },
];

// Hydration-safe mounted check
const emptySubscribe = () => () => {};
function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

// Medical cross animation component
function MedicalCrossAnimation() {
  return (
    <div className="flex items-center justify-center py-4">
      <motion.svg
        width="80"
        height="80"
        viewBox="0 0 80 80"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
      >
        <motion.rect
          x="30"
          y="5"
          width="20"
          height="70"
          rx="4"
          fill="url(#crossGrad)"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{ transformOrigin: '40px 40px' }}
        />
        <motion.rect
          x="5"
          y="30"
          width="70"
          height="20"
          rx="4"
          fill="url(#crossGrad)"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          style={{ transformOrigin: '40px 40px' }}
        />
        <defs>
          <linearGradient id="crossGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0d9488" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>
      </motion.svg>
    </div>
  );
}

// Confetti particle component
function ConfettiParticle({ delay, x, color }: { delay: number; x: number; color: string }) {
  return (
    <motion.div
      className="absolute w-2 h-2 rounded-full"
      style={{ backgroundColor: color, left: `${x}%`, top: '50%' }}
      initial={{ scale: 0, y: 0, opacity: 1 }}
      animate={{
        scale: [0, 1, 0.5],
        y: [0, -60 - Math.random() * 40, -100 - Math.random() * 60],
        x: [0, (Math.random() - 0.5) * 80, (Math.random() - 0.5) * 120],
        opacity: [0, 1, 0],
        rotate: [0, Math.random() * 360],
      }}
      transition={{
        duration: 1.5,
        delay,
        ease: 'easeOut',
      }}
    />
  );
}

// Confetti effect for last step
function ConfettiEffect() {
  const colors = ['#0d9488', '#059669', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#3b82f6'];
  const particles = Array.from({ length: 24 }, (_, i) => ({
    delay: i * 0.05,
    x: 20 + Math.random() * 60,
    color: colors[i % colors.length],
  }));

  return (
    <div className="relative h-24 overflow-hidden pointer-events-none">
      {particles.map((p, i) => (
        <ConfettiParticle key={i} {...p} />
      ))}
    </div>
  );
}

export function OnboardingTour() {
  const { hasCompletedOnboarding, setHasCompletedOnboarding } = useAppStore();
  const mounted = useIsMounted();
  const [currentStep, setCurrentStep] = useState(0);
  const [spotlightRect, setSpotlightRect] = useState<DOMRect | null>(null);

  // Add data-tour-id attributes to nav items when tour is active
  useEffect(() => {
    if (!mounted || hasCompletedOnboarding) return;

    const addTourIds = () => {
      // Find navigation buttons and add tour IDs
      const navButtons = document.querySelectorAll('nav button, nav [role="button"]');
      navButtons.forEach((btn) => {
        const text = btn.textContent?.toLowerCase() || '';
        if (text.includes('assess')) {
          btn.setAttribute('data-tour-id', 'tour-nav-assessment');
        } else if (text.includes('daily')) {
          btn.setAttribute('data-tour-id', 'tour-nav-daily');
        } else if (text.includes('acronym')) {
          btn.setAttribute('data-tour-id', 'tour-nav-acronyms');
        }
      });
    };

    // Run after a delay to ensure nav is rendered
    const timer = setTimeout(addTourIds, 500);
    return () => clearTimeout(timer);
  }, [mounted, hasCompletedOnboarding, currentStep]);

  // Update spotlight position when step changes
  useEffect(() => {
    if (!mounted || hasCompletedOnboarding) return;

    const step = tourSteps[currentStep];
    if (!step.targetId) {
      return;
    }

    const updateSpotlight = () => {
      const target = document.querySelector(`[data-tour-id="${step.targetId}"]`);
      if (target) {
        const rect = target.getBoundingClientRect();
        setSpotlightRect(rect);
      }
    };

    updateSpotlight();
    const interval = setInterval(updateSpotlight, 200);
    return () => clearInterval(interval);
  }, [mounted, hasCompletedOnboarding, currentStep]);

  const handleNext = useCallback(() => {
    if (currentStep < tourSteps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setHasCompletedOnboarding(true);
    }
  }, [currentStep, setHasCompletedOnboarding]);

  const handleSkip = useCallback(() => {
    setHasCompletedOnboarding(true);
  }, [setHasCompletedOnboarding]);

  // Don't render until mounted (hydration safety)
  if (!mounted || hasCompletedOnboarding) return null;

  const step = tourSteps[currentStep];
  const progress = ((currentStep + 1) / tourSteps.length) * 100;
  const isLastStep = currentStep === tourSteps.length - 1;
  const isFirstStep = currentStep === 0;
  const hasTarget = !!step.targetId && !!spotlightRect;

  // Determine tooltip position based on spotlight
  const getTooltipStyle = () => {
    if (!spotlightRect || !hasTarget) {
      return { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' };
    }

    const viewportHeight = window.innerHeight;
    const viewportWidth = window.innerWidth;
    const tooltipWidth = 320;
    const tooltipHeight = 280;
    const padding = 16;

    let top: number | string;
    let left: number | string;

    // Position below the spotlight if there's room, otherwise above
    if (spotlightRect.bottom + tooltipHeight + padding < viewportHeight) {
      top = spotlightRect.bottom + padding;
    } else {
      top = spotlightRect.top - tooltipHeight - padding;
    }

    // Center horizontally relative to spotlight
    left = spotlightRect.left + spotlightRect.width / 2 - tooltipWidth / 2;

    // Clamp to viewport
    if (typeof left === 'number') {
      left = Math.max(padding, Math.min(left, viewportWidth - tooltipWidth - padding));
    }
    if (typeof top === 'number') {
      top = Math.max(padding, Math.min(top, viewportHeight - tooltipHeight - padding));
    }

    return { top, left, position: 'fixed' as const };
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Semi-transparent overlay */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

        {/* Spotlight cutout */}
        {hasTarget && spotlightRect && (
          <motion.div
            className="absolute rounded-xl border-2 border-teal-400 shadow-[0_0_0_9999px_rgba(0,0,0,0.6),0_0_20px_rgba(20,184,166,0.4)] z-10 transition-all duration-300"
            animate={{
              top: spotlightRect.top - 4,
              left: spotlightRect.left - 4,
              width: spotlightRect.width + 8,
              height: spotlightRect.height + 8,
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          />
        )}

        {/* Tooltip card */}
        <motion.div
          key={currentStep}
          className="fixed z-20 w-[320px] max-w-[calc(100vw-32px)]"
          style={getTooltipStyle()}
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.95 }}
          transition={{ duration: 0.3 }}
        >
          <div className="rounded-2xl bg-card/95 backdrop-blur-xl border border-teal-200/30 dark:border-teal-800/30 shadow-2xl overflow-hidden">
            {/* Progress bar at top */}
            <div className="h-1 bg-muted/30">
              <motion.div
                className="h-full bg-gradient-to-r from-teal-500 to-emerald-500"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            </div>

            {/* Close button */}
            <button
              onClick={handleSkip}
              className="absolute top-3 right-3 p-1.5 rounded-full hover:bg-muted/50 transition-colors z-10"
              aria-label="Close tour"
            >
              <X className="h-4 w-4 text-muted-foreground" />
            </button>

            {/* Content */}
            <div className="p-6 pt-5">
              {/* Step-specific content */}
              {isFirstStep && <MedicalCrossAnimation />}
              {isLastStep && <ConfettiEffect />}

              {/* Step indicator */}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">{step.emoji}</span>
                <div className="flex items-center gap-1.5">
                  {tourSteps.map((_, idx) => (
                    <motion.div
                      key={idx}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === currentStep
                          ? 'w-6 bg-gradient-to-r from-teal-500 to-emerald-500'
                          : idx < currentStep
                          ? 'w-1.5 bg-teal-400'
                          : 'w-1.5 bg-muted/40'
                      }`}
                      initial={false}
                      animate={{
                        width: idx === currentStep ? 24 : 6,
                      }}
                    />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground ml-auto">
                  {currentStep + 1}/{tourSteps.length}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold mb-1.5 bg-gradient-to-r from-teal-700 to-emerald-700 dark:from-teal-400 dark:to-emerald-400 bg-clip-text text-transparent">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                {step.description}
              </p>

              {/* Actions */}
              <div className="flex items-center justify-between">
                <button
                  onClick={handleSkip}
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors min-h-[44px] px-2"
                >
                  Skip Tour
                </button>
                <Button
                  onClick={handleNext}
                  className={`min-h-[44px] px-5 shadow-lg gap-1.5 ${
                    isLastStep
                      ? 'bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white shadow-teal-500/25'
                      : 'bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white shadow-teal-500/20'
                  }`}
                >
                  {isLastStep ? (
                    <>
                      Let&apos;s Go! <span>🚀</span>
                    </>
                  ) : (
                    <>
                      Next <span>→</span>
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
