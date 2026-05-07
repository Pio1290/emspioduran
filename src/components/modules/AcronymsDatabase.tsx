'use client';

import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { acronyms, acronymCategories } from '@/lib/data';
import type { Acronym } from '@/lib/data';
import { useAppStore } from '@/lib/store/app-store';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import {
  Search,
  BookOpen,
  ArrowDownAZ,
  ArrowUpZA,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  ThumbsUp,
  ThumbsDown,
  Eye,
  EyeOff,
  Filter,
  Brain,
  Clock,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/lib/i18n';

type SortOrder = 'asc' | 'desc';
type ViewMode = 'list' | 'flashcards' | 'smart-review';

const categoryColors: Record<string, string> = {
  assessment: 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200',
  treatment: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200',
  communication: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200',
  anatomy: 'bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-200',
  medication: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  operations: 'bg-sky-100 text-sky-800 dark:bg-sky-900 dark:text-sky-200',
  cardiac: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  trauma: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  general: 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-200',
};

const categoryDotColors: Record<string, string> = {
  assessment: 'bg-teal-500',
  treatment: 'bg-emerald-500',
  communication: 'bg-amber-500',
  anatomy: 'bg-rose-500',
  medication: 'bg-purple-500',
  operations: 'bg-sky-500',
  cardiac: 'bg-red-500',
  trauma: 'bg-orange-500',
  general: 'bg-slate-500',
};

const categoryGradientBg: Record<string, string> = {
  assessment: 'from-teal-500/10 to-emerald-500/10 dark:from-teal-900/20 dark:to-emerald-900/20',
  treatment: 'from-emerald-500/10 to-green-500/10 dark:from-emerald-900/20 dark:to-green-900/20',
  communication: 'from-amber-500/10 to-orange-500/10 dark:from-amber-900/20 dark:to-orange-900/20',
  anatomy: 'from-rose-500/10 to-pink-500/10 dark:from-rose-900/20 dark:to-pink-900/20',
  medication: 'from-purple-500/10 to-violet-500/10 dark:from-purple-900/20 dark:to-violet-900/20',
  operations: 'from-sky-500/10 to-cyan-500/10 dark:from-sky-900/20 dark:to-cyan-900/20',
  cardiac: 'from-red-500/10 to-rose-500/10 dark:from-red-900/20 dark:to-rose-900/20',
  trauma: 'from-orange-500/10 to-amber-500/10 dark:from-orange-900/20 dark:to-amber-900/20',
  general: 'from-slate-500/10 to-gray-500/10 dark:from-slate-900/20 dark:to-gray-900/20',
};

const categoryBorderColor: Record<string, string> = {
  assessment: 'border-teal-400 dark:border-teal-600',
  treatment: 'border-emerald-400 dark:border-emerald-600',
  communication: 'border-amber-400 dark:border-amber-600',
  anatomy: 'border-rose-400 dark:border-rose-600',
  medication: 'border-purple-400 dark:border-purple-600',
  operations: 'border-sky-400 dark:border-sky-600',
  cardiac: 'border-red-400 dark:border-red-600',
  trauma: 'border-orange-400 dark:border-orange-600',
  general: 'border-slate-400 dark:border-slate-600',
};

// ============ SPACED REPETITION DATA STRUCTURE ============
interface SpacedRepetitionItem {
  nextReviewDate: number; // timestamp
  interval: number; // days
  easeFactor: number; // starts at 2.5
  reviewCount: number;
  lastReviewDate: number | null; // timestamp
}

type SpacedRepetitionMap = Record<string, SpacedRepetitionItem>;

function getSpacedRepetition(): SpacedRepetitionMap {
  if (typeof window === 'undefined') return {};
  try {
    const data = localStorage.getItem('ems-spaced-repetition');
    if (data) return JSON.parse(data);
  } catch {
    // ignore
  }
  return {};
}

function saveSpacedRepetition(data: SpacedRepetitionMap) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('ems-spaced-repetition', JSON.stringify(data));
  } catch {
    // ignore
  }
}

function isDueForReview(item: SpacedRepetitionItem | undefined): boolean {
  if (!item) return false; // Never reviewed = not due (needs initial review first)
  return Date.now() >= item.nextReviewDate;
}

function isDueSoon(item: SpacedRepetitionItem | undefined): boolean {
  if (!item) return false;
  const oneDayFromNow = Date.now() + 24 * 60 * 60 * 1000;
  return !isDueForReview(item) && item.nextReviewDate <= oneDayFromNow;
}

function getReviewStatus(acronymKey: string): 'overdue' | 'due-soon' | 'reviewed' | 'new' {
  const sr = getSpacedRepetition();
  const item = sr[acronymKey];
  if (!item) return 'new';
  if (isDueForReview(item)) return 'overdue';
  if (isDueSoon(item)) return 'due-soon';
  return 'reviewed';
}

function getDueAcronyms(): Acronym[] {
  const sr = getSpacedRepetition();
  return acronyms.filter((a) => {
    const item = sr[a.acronym];
    return item && isDueForReview(item);
  });
}

function getDueCount(): number {
  const sr = getSpacedRepetition();
  return acronyms.filter((a) => {
    const item = sr[a.acronym];
    return item && isDueForReview(item);
  }).length;
}

// SM-2 algorithm inspired spaced repetition update
function updateSpacedRepetition(acronymKey: string, correct: boolean) {
  const sr = getSpacedRepetition();
  const item = sr[acronymKey] || {
    nextReviewDate: 0,
    interval: 1,
    easeFactor: 2.5,
    reviewCount: 0,
    lastReviewDate: null,
  };

  const now = Date.now();
  let newInterval: number;
  let newEase = item.easeFactor;

  if (correct) {
    // Correct: increase interval (double it), adjust ease factor up
    newInterval = item.interval * 2;
    newEase = Math.min(item.easeFactor + 0.1, 3.0);
    // Minimum interval of 1 day
    newInterval = Math.max(newInterval, 1);
  } else {
    // Incorrect: reset interval to 1, adjust ease factor down
    newInterval = 1;
    newEase = Math.max(item.easeFactor - 0.2, 1.3);
  }

  // Apply ease factor to interval for correct answers
  if (correct && item.reviewCount > 0) {
    newInterval = Math.round(newInterval * (newEase / 2.5));
  }

  sr[acronymKey] = {
    nextReviewDate: now + newInterval * 24 * 60 * 60 * 1000,
    interval: newInterval,
    easeFactor: newEase,
    reviewCount: item.reviewCount + 1,
    lastReviewDate: now,
  };

  saveSpacedRepetition(sr);
}

// Initialize spaced repetition for all acronyms that have been reviewed via flashcards
function initializeSpacedRepetitionFromFlashcardProgress() {
  const fc = getFlashcardProgress();
  const sr = getSpacedRepetition();

  // For known flashcards, set initial spaced repetition entries
  fc.known.forEach((key) => {
    if (!sr[key]) {
      sr[key] = {
        nextReviewDate: Date.now() + 2 * 24 * 60 * 60 * 1000, // 2 days from now
        interval: 2,
        easeFactor: 2.5,
        reviewCount: 1,
        lastReviewDate: Date.now(),
      };
    }
  });

  // For unknown flashcards, set them as due soon
  fc.unknown.forEach((key) => {
    if (!sr[key]) {
      sr[key] = {
        nextReviewDate: Date.now(), // Due now
        interval: 1,
        easeFactor: 2.3,
        reviewCount: 1,
        lastReviewDate: Date.now(),
      };
    }
  });

  saveSpacedRepetition(sr);
}

// ============ LOCALSTORAGE HELPERS FOR FLASHCARD PROGRESS ============
interface FlashcardProgress {
  known: string[];
  unknown: string[];
}

function getFlashcardProgress(): FlashcardProgress {
  if (typeof window === 'undefined') return { known: [], unknown: [] };
  try {
    const data = localStorage.getItem('ems-flashcard-progress');
    if (data) return JSON.parse(data);
  } catch {
    // ignore
  }
  return { known: [], unknown: [] };
}

function saveFlashcardProgress(progress: FlashcardProgress) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('ems-flashcard-progress', JSON.stringify(progress));
  } catch {
    // ignore
  }
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Review status dot color
function getReviewDotClass(status: 'overdue' | 'due-soon' | 'reviewed' | 'new'): string {
  switch (status) {
    case 'overdue': return 'bg-red-500';
    case 'due-soon': return 'bg-amber-500';
    case 'reviewed': return 'bg-emerald-500';
    case 'new': return 'bg-muted/50';
  }
}

function getReviewDotLabel(status: 'overdue' | 'due-soon' | 'reviewed' | 'new'): string {
  switch (status) {
    case 'overdue': return 'Overdue';
    case 'due-soon': return 'Due Soon';
    case 'reviewed': return 'Reviewed';
    case 'new': return 'New';
  }
}

// ============ FLASHCARD MODE ============
function FlashcardMode({
  filteredAcronyms,
  selectedCategory,
  isSmartReview,
}: {
  filteredAcronyms: Acronym[];
  selectedCategory: string;
  isSmartReview?: boolean;
}) {
  const { t } = useTranslation();
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [shuffled, setShuffled] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState<number | null>(null);
  const [showOnlyUnknown, setShowOnlyUnknown] = useState(false);
  const [progressVersion, setProgressVersion] = useState(0);
  const [srVersion, setSrVersion] = useState(0);
  // Track the category+length to reset card index when filters change
  const [filterKey, setFilterKey] = useState(`${selectedCategory}-${filteredAcronyms.length}-${isSmartReview}`);
  const currentFilterKey = `${selectedCategory}-${filteredAcronyms.length}-${isSmartReview}`;
  if (filterKey !== currentFilterKey) {
    setFilterKey(currentFilterKey);
    setCardIndex(0);
    setIsFlipped(false);
    setShuffled(false);
    setShuffleSeed(null);
  }

  const progress = getFlashcardProgress();

  // Derive card order from filteredAcronyms and shuffle seed
  const cardOrder = useMemo(() => {
    if (shuffleSeed !== null) {
      // Use seed-based shuffle for reproducibility
      const arr = [...filteredAcronyms];
      let seed = shuffleSeed;
      for (let i = arr.length - 1; i > 0; i--) {
        seed = (seed * 16807 + 0) % 2147483647;
        const j = seed % (i + 1);
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }
    return filteredAcronyms;
  }, [filteredAcronyms, shuffleSeed]);

  const displayCards = useMemo(() => {
    if (showOnlyUnknown) {
      const unknownSet = new Set(progress.unknown);
      return cardOrder.filter((a) => unknownSet.has(a.acronym));
    }
    return cardOrder;
  }, [cardOrder, showOnlyUnknown, progress.unknown]);

  const currentCard = displayCards[cardIndex];
  const totalCards = displayCards.length;

  const handleFlip = useCallback(() => {
    setIsFlipped((prev) => !prev);
  }, []);

  const handleNext = useCallback(() => {
    setIsFlipped(false);
    setCardIndex((prev) => Math.min(prev + 1, totalCards - 1));
  }, [totalCards]);

  const handlePrev = useCallback(() => {
    setIsFlipped(false);
    setCardIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const handleShuffle = useCallback(() => {
    setShuffleSeed(Date.now());
    setCardIndex(0);
    setIsFlipped(false);
    setShuffled(true);
    setTimeout(() => setShuffled(false), 600);
  }, []);

  const markCard = useCallback(
    (known: boolean) => {
      if (!currentCard) return;
      const currentProgress = getFlashcardProgress();
      const newProgress = { ...currentProgress };
      const key = currentCard.acronym;
      // Remove from both lists first
      newProgress.known = newProgress.known.filter((k) => k !== key);
      newProgress.unknown = newProgress.unknown.filter((k) => k !== key);
      // Add to appropriate list
      if (known) {
        newProgress.known.push(key);
      } else {
        newProgress.unknown.push(key);
      }
      saveFlashcardProgress(newProgress);

      // Update spaced repetition
      updateSpacedRepetition(key, known);

      setProgressVersion((v) => v + 1);
      setSrVersion((v) => v + 1);

      // Auto advance
      if (cardIndex < totalCards - 1) {
        setIsFlipped(false);
        setCardIndex((prev) => prev + 1);
      }
    },
    [currentCard, cardIndex, totalCards]
  );

  // Calculate progress stats
  const allAcronymKeys = filteredAcronyms.map((a) => a.acronym);
  const reviewedCount = allAcronymKeys.filter(
    (k) => progress.known.includes(k) || progress.unknown.includes(k)
  ).length;
  const knownCount = allAcronymKeys.filter((k) => progress.known.includes(k)).length;
  const unknownCount = allAcronymKeys.filter((k) => progress.unknown.includes(k)).length;

  const isCurrentKnown = currentCard ? progress.known.includes(currentCard.acronym) : false;
  const isCurrentUnknown = currentCard ? progress.unknown.includes(currentCard.acronym) : false;

  // Get spaced repetition info for current card
  const srData = useMemo(() => {
    if (!currentCard) return null;
    const sr = getSpacedRepetition();
    return sr[currentCard.acronym] || null;
  }, [currentCard, srVersion]);

  if (totalCards === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        {isSmartReview ? (
          <>
            <Sparkles className="h-12 w-12 text-teal-500/50 mb-4" />
            <p className="text-lg font-medium text-muted-foreground">{t.acronyms.noDueCards}</p>
            <p className="text-sm text-muted-foreground/70 mt-1">
              {t.acronyms.noDueCardsDesc}
            </p>
          </>
        ) : (
          <>
            <Filter className="h-12 w-12 text-muted-foreground/50 mb-4" />
            <p className="text-lg font-medium text-muted-foreground">{t.acronyms.noDueCards}</p>
            <p className="text-sm text-muted-foreground/70 mt-1">
              {t.acronyms.noDueCardsDesc}
            </p>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center px-4 pb-4 space-y-4">
      {/* Progress indicator */}
      <div className="w-full max-w-lg space-y-2 animate-ems-slide-up">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            {isSmartReview ? t.acronyms.smartReview : `${reviewedCount}/${filteredAcronyms.length} reviewed`}, {knownCount} known
          </span>
          <div className="flex items-center gap-1">
            <Badge
              variant="outline"
              className="text-xs cursor-pointer select-none"
              style={{ borderColor: knownCount > 0 ? '#10b981' : undefined, color: knownCount > 0 ? '#10b981' : undefined }}
            >
              ✓ {knownCount}
            </Badge>
            <Badge
              variant="outline"
              className="text-xs cursor-pointer select-none"
              style={{ borderColor: unknownCount > 0 ? '#ef4444' : undefined, color: unknownCount > 0 ? '#ef4444' : undefined }}
            >
              ✗ {unknownCount}
            </Badge>
          </div>
        </div>
        <div className="relative h-2.5 rounded-full bg-muted/60 overflow-hidden">
          <div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-emerald-500 to-green-500 transition-all duration-500" style={{ width: `${filteredAcronyms.length > 0 ? (knownCount / filteredAcronyms.length) * 100 : 0}%` }} />
          <div className="absolute inset-y-0 rounded-full bg-gradient-to-r from-red-400 to-rose-400 transition-all duration-500" style={{ left: `${(knownCount / filteredAcronyms.length) * 100}%`, width: `${(unknownCount / filteredAcronyms.length) * 100}%` }} />
        </div>
      </div>

      {/* Filter: show only unknown */}
      {!isSmartReview && (
        <div className="flex items-center gap-2">
          <Button
            variant={showOnlyUnknown ? 'default' : 'outline'}
            size="sm"
            onClick={() => {
              setShowOnlyUnknown(!showOnlyUnknown);
              setCardIndex(0);
              setIsFlipped(false);
            }}
            className={
              showOnlyUnknown
                ? 'bg-gradient-to-r from-red-500 to-rose-500 text-white shadow-md shadow-red-500/20'
                : 'hover:border-red-300 dark:hover:border-red-800'
            }
          >
            {showOnlyUnknown ? <EyeOff className="h-3.5 w-3.5 mr-1" /> : <Eye className="h-3.5 w-3.5 mr-1" />}
            {t.acronyms.dontKnow} ({unknownCount})
          </Button>
        </div>
      )}

      {/* Spaced Repetition info for current card */}
      {srData && currentCard && (
        <div className="w-full max-w-lg flex items-center justify-between text-xs text-muted-foreground bg-muted/30 rounded-lg px-3 py-2">
          <span className="flex items-center gap-1.5">
            <Brain className="h-3.5 w-3.5 text-teal-500" />
            Reviews: {srData.reviewCount}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            Interval: {srData.interval}d
          </span>
          <span>Ease: {srData.easeFactor.toFixed(1)}</span>
        </div>
      )}

      {/* Flashcard with 3D flip */}
      <div className="w-full max-w-lg perspective-[1000px]" style={{ perspective: '1000px' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCard?.acronym + cardIndex}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            {currentCard && (
              <div
                className="relative w-full cursor-pointer select-none"
                style={{ minHeight: '280px' }}
                onClick={handleFlip}
              >
                {/* Flip container */}
                <div
                  className="w-full transition-transform duration-500 ease-in-out"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  }}
                >
                  {/* Front of card */}
                  <div
                    className={`w-full rounded-2xl border-2 ${categoryBorderColor[currentCard.category] || 'border-teal-400 dark:border-teal-600'} bg-gradient-to-br ${categoryGradientBg[currentCard.category] || 'from-teal-500/10 to-emerald-500/10 dark:from-teal-900/20 dark:to-emerald-900/20'} shadow-xl`}
                    style={{ backfaceVisibility: 'hidden', minHeight: '280px' }}
                  >
                    <div className="flex flex-col items-center justify-center p-8 text-center" style={{ minHeight: '280px' }}>
                      <Badge
                        variant="secondary"
                        className={`text-xs capitalize mb-4 ${categoryColors[currentCard.category] || ''}`}
                      >
                        <span className={`h-2 w-2 rounded-full mr-1.5 ${categoryDotColors[currentCard.category] || 'bg-slate-500'}`} />
                        {currentCard.category}
                      </Badge>
                      <h2 className="text-5xl font-bold bg-gradient-to-r from-teal-700 to-emerald-700 dark:from-teal-400 dark:to-emerald-400 bg-clip-text text-transparent mb-4">
                        {currentCard.acronym}
                      </h2>
                      <p className="text-sm text-muted-foreground animate-ems-fade-in">
                        {t.acronyms.flipToReveal}
                      </p>
                      {/* Status indicator */}
                      {(isCurrentKnown || isCurrentUnknown) && (
                        <Badge
                          variant="outline"
                          className={`mt-3 text-xs ${
                            isCurrentKnown
                              ? 'border-emerald-400 text-emerald-600 dark:border-emerald-600 dark:text-emerald-400'
                              : 'border-red-400 text-red-600 dark:border-red-600 dark:text-red-400'
                          }`}
                        >
                          {isCurrentKnown ? `✓ ${t.acronyms.know}` : `✗ ${t.acronyms.dontKnow}`}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Back of card */}
                  <div
                    className={`absolute inset-0 w-full rounded-2xl border-2 ${categoryBorderColor[currentCard.category] || 'border-teal-400 dark:border-teal-600'} bg-gradient-to-br from-teal-50 to-emerald-50 dark:from-teal-950/30 dark:to-emerald-950/30 shadow-xl`}
                    style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', minHeight: '280px' }}
                  >
                    <div className="flex flex-col items-center justify-center p-6 text-center" style={{ minHeight: '280px' }}>
                      <h3 className="text-3xl font-bold bg-gradient-to-r from-teal-700 to-emerald-700 dark:from-teal-400 dark:to-emerald-400 bg-clip-text text-transparent mb-2">
                        {currentCard.acronym}
                      </h3>
                      <p className="text-base font-medium text-foreground/90 mb-3">
                        {currentCard.fullForm}
                      </p>
                      <div className="w-full border-t border-teal-200/30 dark:border-teal-800/30 pt-3">
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {currentCard.definition}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation controls */}
      <div className="flex items-center justify-center gap-3 w-full max-w-lg">
        <Button
          variant="outline"
          size="icon"
          onClick={handlePrev}
          disabled={cardIndex === 0}
          className="h-11 w-11 rounded-full border-teal-200 dark:border-teal-800 hover:bg-teal-50 dark:hover:bg-teal-950/20"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>

        <span className="text-sm font-medium text-muted-foreground min-w-[60px] text-center">
          {cardIndex + 1}/{totalCards}
        </span>

        <Button
          variant="outline"
          size="icon"
          onClick={handleNext}
          disabled={cardIndex === totalCards - 1}
          className="h-11 w-11 rounded-full border-teal-200 dark:border-teal-800 hover:bg-teal-50 dark:hover:bg-teal-950/20"
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>

      {/* Action buttons */}
      <div className="flex items-center justify-center gap-3 w-full max-w-lg">
        <Button
          variant="outline"
          size="sm"
          onClick={handleShuffle}
          className={`gap-1.5 border-teal-200 dark:border-teal-800 hover:bg-teal-50 dark:hover:bg-teal-950/20 ${shuffled ? 'animate-ems-shake' : ''}`}
        >
          <Shuffle className="h-4 w-4" />
          {t.acronyms.shuffle}
        </Button>

        {isFlipped && currentCard && (
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                markCard(true);
              }}
              className="gap-1.5 border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/20"
            >
              <ThumbsUp className="h-4 w-4" />
              {t.acronyms.know}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                markCard(false);
              }}
              className="gap-1.5 border-red-300 dark:border-red-800 text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20"
            >
              <ThumbsDown className="h-4 w-4" />
              {t.acronyms.dontKnow}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}

// ============ SMART REVIEW LIST ============
function SmartReviewList({
  onStartReview,
}: {
  onStartReview: (acronyms: Acronym[]) => void;
}) {
  const { t } = useTranslation();
  const [srVersion, setSrVersion] = useState(0);
  const initRef = useRef(false);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  // Initialize spaced repetition from flashcard progress on first mount
  // Use ref to track initialization to avoid calling setState in effect
  useEffect(() => {
    if (mounted && !initRef.current) {
      initRef.current = true;
      initializeSpacedRepetitionFromFlashcardProgress();
      // Schedule state update after effect to trigger re-render
      requestAnimationFrame(() => {
        setSrVersion((v) => v + 1);
      });
    }
  }, [mounted]);

  const dueAcronyms = useMemo(() => {
    if (!mounted) return [];
    return getDueAcronyms();
  }, [mounted, srVersion]);

  const dueSoonAcronyms = useMemo(() => {
    if (!mounted) return [];
    const sr = getSpacedRepetition();
    return acronyms.filter((a) => {
      const item = sr[a.acronym];
      return item && isDueSoon(item);
    });
  }, [mounted, srVersion]);

  const reviewedAcronyms = useMemo(() => {
    if (!mounted) return [];
    const sr = getSpacedRepetition();
    return acronyms.filter((a) => {
      const item = sr[a.acronym];
      return item && !isDueForReview(item) && !isDueSoon(item);
    });
  }, [mounted, srVersion]);

  const newAcronyms = useMemo(() => {
    if (!mounted) return [];
    const sr = getSpacedRepetition();
    return acronyms.filter((a) => !sr[a.acronym]);
  }, [mounted, srVersion]);

  if (!mounted) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-pulse text-muted-foreground">Loading review data...</div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4 animate-ems-slide-up">
      {/* Summary Card */}
      <Card className="border-2 border-teal-200/50 dark:border-teal-800/50">
        <CardContent className="p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 shadow-lg shadow-teal-500/25">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold">Smart Review</h2>
              <p className="text-sm text-muted-foreground">Spaced repetition for optimal retention</p>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2">
            <div className="text-center p-2 rounded-lg bg-red-50 dark:bg-red-950/20">
              <p className="text-lg font-bold text-red-600 dark:text-red-400">{dueAcronyms.length}</p>
              <p className="text-[10px] text-muted-foreground">{t.acronyms.dueForReview}</p>
            </div>
            <div className="text-center p-2 rounded-lg bg-amber-50 dark:bg-amber-950/20">
              <p className="text-lg font-bold text-amber-600 dark:text-amber-400">{dueSoonAcronyms.length}</p>
              <p className="text-[10px] text-muted-foreground">{t.acronyms.smartReview}</p>
            </div>
            <div className="text-center p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/20">
              <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{reviewedAcronyms.length}</p>
              <p className="text-[10px] text-muted-foreground">{t.acronyms.cardsReviewed}</p>
            </div>
            <div className="text-center p-2 rounded-lg bg-muted/30">
              <p className="text-lg font-bold text-muted-foreground">{newAcronyms.length}</p>
              <p className="text-[10px] text-muted-foreground">{t.acronyms.category}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Review Now Button */}
      {dueAcronyms.length > 0 && (
        <Button
          onClick={() => onStartReview(dueAcronyms)}
          className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white h-12 text-base gap-2 shadow-xl shadow-teal-500/25 animate-ems-breathing-glow"
          size="lg"
        >
          <Brain className="h-5 w-5" />
          {t.acronyms.reviewNow} ({dueAcronyms.length})
        </Button>
      )}

      {/* Overdue List */}
      {dueAcronyms.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-red-600 dark:text-red-400 mb-2 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
            Overdue ({dueAcronyms.length})
          </h3>
          <div className="space-y-1.5">
            {dueAcronyms.slice(0, 20).map((a) => {
              const sr = getSpacedRepetition()[a.acronym];
              return (
                <div key={a.acronym} className="flex items-center gap-2 p-2.5 rounded-lg bg-red-50/50 dark:bg-red-950/10 border border-red-200/30 dark:border-red-800/30">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <span className="font-bold text-sm bg-gradient-to-r from-teal-700 to-emerald-700 dark:from-teal-400 dark:to-emerald-400 bg-clip-text text-transparent">{a.acronym}</span>
                    <span className="text-xs text-muted-foreground ml-2">{a.fullForm}</span>
                  </div>
                  {sr && (
                    <Badge variant="outline" className="text-[10px] text-red-600 dark:text-red-400 border-red-300 dark:border-red-800 shrink-0">
                      {sr.interval}d interval
                    </Badge>
                  )}
                </div>
              );
            })}
            {dueAcronyms.length > 20 && (
              <p className="text-xs text-muted-foreground text-center py-1">+{dueAcronyms.length - 20} more</p>
            )}
          </div>
        </div>
      )}

      {/* Due Soon List */}
      {dueSoonAcronyms.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-amber-600 dark:text-amber-400 mb-2 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
            Due Soon ({dueSoonAcronyms.length})
          </h3>
          <div className="space-y-1.5 max-h-48 overflow-y-auto custom-scrollbar">
            {dueSoonAcronyms.slice(0, 15).map((a) => {
              const sr = getSpacedRepetition()[a.acronym];
              const dueDate = sr ? new Date(sr.nextReviewDate).toLocaleString('en-US', { hour: 'numeric', minute: '2-digit', day: 'numeric', month: 'short' }) : '';
              return (
                <div key={a.acronym} className="flex items-center gap-2 p-2.5 rounded-lg bg-amber-50/50 dark:bg-amber-950/10 border border-amber-200/30 dark:border-amber-800/30">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <span className="font-bold text-sm">{a.acronym}</span>
                    <span className="text-xs text-muted-foreground ml-2">{a.fullForm}</span>
                  </div>
                  <Badge variant="outline" className="text-[10px] text-amber-600 dark:text-amber-400 border-amber-300 dark:border-amber-800 shrink-0">
                    {dueDate}
                  </Badge>
                </div>
              );
            })}
            {dueSoonAcronyms.length > 15 && (
              <p className="text-xs text-muted-foreground text-center py-1">+{dueSoonAcronyms.length - 15} more</p>
            )}
          </div>
        </div>
      )}

      {/* No items due */}
      {dueAcronyms.length === 0 && dueSoonAcronyms.length === 0 && (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <Sparkles className="h-10 w-10 text-emerald-500/50 mb-3" />
          <p className="text-sm font-medium text-muted-foreground">{t.acronyms.noDueCards}</p>
          <p className="text-xs text-muted-foreground/70 mt-1">
            {t.acronyms.noDueCardsDesc}
          </p>
        </div>
      )}

      {/* Recently Reviewed */}
      {reviewedAcronyms.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 mb-2 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            Recently Reviewed ({reviewedAcronyms.length})
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {reviewedAcronyms.slice(0, 30).map((a) => (
              <Badge key={a.acronym} variant="outline" className="text-xs border-emerald-200 dark:border-emerald-800">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mr-1" />
                {a.acronym}
              </Badge>
            ))}
            {reviewedAcronyms.length > 30 && (
              <Badge variant="outline" className="text-xs">+{reviewedAcronyms.length - 30} more</Badge>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ============ MAIN COMPONENT ============
export function AcronymsDatabase() {
  const { searchQuery, setSearchQuery } = useAppStore();
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [selectedAcronym, setSelectedAcronym] = useState<Acronym | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [smartReviewAcronyms, setSmartReviewAcronyms] = useState<Acronym[]>([]);
  const [srVersion, setSrVersion] = useState(0);
  const initRef = useRef(false);

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  // Compute due count from srVersion (derived during render, not in effect)
  const dueCount = useMemo(() => {
    if (!mounted) return 0;
    return getDueCount();
  }, [mounted, srVersion]);

  // Initialize spaced repetition from flashcard progress on first mount
  useEffect(() => {
    if (mounted && !initRef.current) {
      initRef.current = true;
      initializeSpacedRepetitionFromFlashcardProgress();
      requestAnimationFrame(() => {
        setSrVersion((v) => v + 1);
      });
    }
  }, [mounted]);

  const filteredAcronyms = useMemo(() => {
    let result = acronyms;

    // Filter by category
    if (selectedCategory !== 'all') {
      result = result.filter((a) => a.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (a) =>
          a.acronym.toLowerCase().includes(query) ||
          a.fullForm.toLowerCase().includes(query) ||
          a.definition.toLowerCase().includes(query)
      );
    }

    // Sort alphabetically
    result = [...result].sort((a, b) => {
      const compare = a.acronym.localeCompare(b.acronym);
      return sortOrder === 'asc' ? compare : -compare;
    });

    return result;
  }, [searchQuery, selectedCategory, sortOrder]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const toggleSort = () => {
    setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
  };

  const handleStartSmartReview = useCallback((dueAcronyms: Acronym[]) => {
    setSmartReviewAcronyms(shuffleArray(dueAcronyms));
    setViewMode('smart-review');
    setSrVersion((v) => v + 1);
  }, []);

  // Group acronyms by first letter for section dividers
  const groupedAcronyms = useMemo(() => {
    const groups: Record<string, Acronym[]> = {};
    filteredAcronyms.forEach((a) => {
      const letter = a.acronym[0].toUpperCase();
      if (!groups[letter]) groups[letter] = [];
      groups[letter].push(a);
    });
    return groups;
  }, [filteredAcronyms]);

  // Effective acronyms for flashcard/smart-review
  const effectiveAcronyms = viewMode === 'smart-review' && smartReviewAcronyms.length > 0
    ? smartReviewAcronyms
    : filteredAcronyms;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 space-y-4 animate-ems-slide-up">
        <div className="flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-teal-600 shrink-0" />
          <h1 className="text-2xl font-bold text-foreground">{t.acronyms.title}</h1>
          {/* Due for review badge */}
          {dueCount > 0 && (
            <Badge className="bg-gradient-to-r from-red-500 to-rose-500 text-white border-0 gap-1 animate-ems-pulse-glow">
              <Brain className="h-3 w-3" />
              {dueCount} {t.acronyms.dueForReview}
            </Badge>
          )}
        </div>
        <p className="text-sm text-muted-foreground">
          {t.acronyms.subtitle}
        </p>

        {/* View Mode Toggle - 3 tabs */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('list')}
            className={`flex-1 py-2.5 px-3 rounded-xl text-sm font-medium transition-all duration-300 min-h-[44px] ${
              viewMode === 'list'
                ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-md shadow-teal-500/20'
                : 'bg-muted/50 text-muted-foreground hover:bg-muted'
            }`}
          >
            📋 {t.acronyms.category}
          </button>
          <button
            onClick={() => setViewMode('flashcards')}
            className={`flex-1 py-2.5 px-3 rounded-xl text-sm font-medium transition-all duration-300 min-h-[44px] ${
              viewMode === 'flashcards'
                ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-md shadow-teal-500/20'
                : 'bg-muted/50 text-muted-foreground hover:bg-muted'
            }`}
          >
            🃏 {t.acronyms.flashcardMode}
          </button>
          <button
            onClick={() => {
              setViewMode('smart-review');
              setSrVersion((v) => v + 1);
            }}
            className={`flex-1 py-2.5 px-3 rounded-xl text-sm font-medium transition-all duration-300 min-h-[44px] relative ${
              viewMode === 'smart-review'
                ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-md shadow-teal-500/20'
                : 'bg-muted/50 text-muted-foreground hover:bg-muted'
            }`}
          >
            🧠 {t.acronyms.smartReview}
            {dueCount > 0 && (
              <span className={`absolute -top-1 -right-1 h-5 w-5 rounded-full text-[10px] font-bold flex items-center justify-center ${
                viewMode === 'smart-review'
                  ? 'bg-white text-teal-600'
                  : 'bg-red-500 text-white'
              }`}>
                {dueCount > 9 ? '9+' : dueCount}
              </span>
            )}
          </button>
        </div>

        {/* Search bar with glow on focus */}
        {viewMode !== 'smart-review' && (
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={t.acronyms.search}
              value={searchQuery}
              onChange={handleSearchChange}
              className="pl-10 h-11 border-teal-200/50 dark:border-teal-800/50 focus:border-teal-500 dark:focus:border-teal-500 ems-search-glow"
            />
          </div>
        )}

        {/* Category filters - Not shown in smart-review card view */}
        {viewMode !== 'smart-review' && (
          <div className="flex flex-wrap gap-2">
            <Badge
              variant={selectedCategory === 'all' ? 'default' : 'outline'}
              className={`cursor-pointer min-h-[36px] px-3 text-sm transition-all duration-200 ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-md shadow-teal-500/20 border-0'
                  : 'hover:border-teal-300 dark:hover:border-teal-700'
              }`}
              onClick={() => setSelectedCategory('all')}
            >
              All
            </Badge>
            {acronymCategories.map((cat) => (
              <Badge
                key={cat}
                variant={selectedCategory === cat ? 'default' : 'outline'}
                className={`cursor-pointer min-h-[36px] px-3 text-sm capitalize transition-all duration-200 ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-md shadow-teal-500/20 border-0'
                    : 'hover:border-teal-300 dark:hover:border-teal-700'
                }`}
                onClick={() => setSelectedCategory(cat)}
              >
                <span className={`h-2 w-2 rounded-full mr-1.5 ${categoryDotColors[cat] || 'bg-slate-500'}`} />
                {cat}
              </Badge>
            ))}
          </div>
        )}

        {/* Results count and sort (list mode) */}
        {viewMode === 'list' && (
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              {filteredAcronyms.length} result{filteredAcronyms.length !== 1 ? 's' : ''}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleSort}
              className="h-9 px-3 hover:bg-teal-50 dark:hover:bg-teal-950/20"
            >
              {sortOrder === 'asc' ? (
                <ArrowDownAZ className="h-4 w-4 mr-1" />
              ) : (
                <ArrowUpZA className="h-4 w-4 mr-1" />
              )}
              {sortOrder === 'asc' ? 'A-Z' : 'Z-A'}
            </Button>
          </div>
        )}
      </div>

      {/* Content area */}
      {viewMode === 'smart-review' && smartReviewAcronyms.length === 0 ? (
        <ScrollArea className="flex-1 custom-scrollbar">
          <SmartReviewList onStartReview={handleStartSmartReview} />
        </ScrollArea>
      ) : viewMode === 'flashcards' || viewMode === 'smart-review' ? (
        <ScrollArea className="flex-1 custom-scrollbar">
          <FlashcardMode
            filteredAcronyms={effectiveAcronyms}
            selectedCategory={selectedCategory}
            isSmartReview={viewMode === 'smart-review'}
          />
        </ScrollArea>
      ) : (
        <ScrollArea className="flex-1 px-4 custom-scrollbar">
          {filteredAcronyms.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Search className="h-12 w-12 text-muted-foreground/50 mb-4" />
              <p className="text-lg font-medium text-muted-foreground">{t.acronyms.noDueCards}</p>
              <p className="text-sm text-muted-foreground/70 mt-1">
                {t.acronyms.noDueCardsDesc}
              </p>
            </div>
          ) : (
            <div className="pb-4">
              {Object.entries(groupedAcronyms).map(([letter, acronymsInGroup]) => (
                <div key={letter}>
                  {/* Letter section divider like contacts app */}
                  <div className="sticky top-0 z-10 flex items-center gap-2 py-2 mt-2 first:mt-0">
                    <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-teal-600 to-emerald-600 text-white text-sm font-bold shadow-md shadow-teal-500/20">
                      {letter}
                    </div>
                    <div className="flex-1 h-px bg-gradient-to-r from-teal-200 to-transparent dark:from-teal-800 dark:to-transparent" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                    {acronymsInGroup.map((acronym, idx) => {
                      const flashcardProg = getFlashcardProgress();
                      const isKnown = flashcardProg.known.includes(acronym.acronym);
                      const isUnknown = flashcardProg.unknown.includes(acronym.acronym);
                      const masteryLevel = isKnown ? 100 : isUnknown ? 30 : 0;
                      const masteryColor = masteryLevel >= 80 ? 'bg-emerald-500' : masteryLevel >= 40 ? 'bg-amber-500' : masteryLevel > 0 ? 'bg-red-400' : 'bg-muted/30';
                      const reviewStatus = mounted ? getReviewStatus(acronym.acronym) : 'new';
                      const reviewDotColor = getReviewDotClass(reviewStatus);
                      return (
                        <Card
                          key={`${acronym.acronym}-${acronym.category}`}
                          className={`cursor-pointer hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 active:scale-[0.98] min-h-[68px] border-l-2 animate-ems-slide-in-left stagger-${Math.min(idx + 1, 6)} ${idx % 2 === 0 ? 'ems-row-even' : 'ems-row-odd'}`}
                          onClick={() => setSelectedAcronym(acronym)}
                        >
                          <CardContent className="p-3">
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-start gap-2 flex-1 min-w-0">
                                {/* Spaced repetition status dot replaces category dot when there's SR data */}
                                <span className={`mt-1.5 h-2.5 w-2.5 rounded-full shrink-0 ${reviewStatus !== 'new' ? reviewDotColor : (categoryDotColors[acronym.category] || 'bg-slate-500')}`} title={getReviewDotLabel(reviewStatus)} />
                                <div className="flex-1 min-w-0">
                                  <h3 className="text-lg font-bold bg-gradient-to-r from-teal-700 to-emerald-700 dark:from-teal-400 dark:to-emerald-400 bg-clip-text text-transparent">
                                    {acronym.acronym}
                                  </h3>
                                  <p className="text-sm text-foreground/80 line-clamp-1 mt-0.5">
                                    {acronym.fullForm}
                                  </p>
                                  {/* Mastery level indicator */}
                                  <div className="mt-1.5 flex items-center gap-1.5">
                                    <div className="flex-1 h-1 rounded-full bg-muted/50 overflow-hidden">
                                      <div className={`ems-mastery-bar ${masteryColor}`} style={{ width: `${masteryLevel}%` }} />
                                    </div>
                                    <span className="text-[10px] text-muted-foreground">{masteryLevel > 0 ? (isKnown ? 'Known' : 'Learning') : 'New'}</span>
                                    {/* Spaced repetition indicator */}
                                    {reviewStatus !== 'new' && (
                                      <span className={`text-[9px] font-medium ${
                                        reviewStatus === 'overdue' ? 'text-red-500' :
                                        reviewStatus === 'due-soon' ? 'text-amber-500' :
                                        'text-emerald-500'
                                      }`}>
                                        {reviewStatus === 'overdue' ? '⚠ Review' : reviewStatus === 'due-soon' ? '⏰ Soon' : '✓ OK'}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                              <Badge
                                variant="secondary"
                                className={`text-xs shrink-0 capitalize ${categoryColors[acronym.category] || ''}`}
                              >
                                {acronym.category}
                              </Badge>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      )}

      {/* Acronym detail dialog - Flashcard mode style with expand animation */}
      <Dialog
        open={!!selectedAcronym}
        onOpenChange={(open) => !open && setSelectedAcronym(null)}
      >
        {selectedAcronym && (
          <DialogContent className="max-w-lg animate-ems-scale-in">
            <DialogHeader>
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-2xl bg-gradient-to-br ${categoryGradientBg[selectedAcronym.category] || 'from-teal-500/10 to-emerald-500/10 dark:from-teal-900/20 dark:to-emerald-900/20'}`}>
                  <span className="text-2xl font-bold ems-gradient-text">
                    {selectedAcronym.acronym}
                  </span>
                </div>
                <div>
                  <DialogTitle className="text-2xl font-bold ems-gradient-text">
                    {selectedAcronym.acronym}
                  </DialogTitle>
                  <DialogDescription className="text-base font-medium text-foreground/90 pt-1">
                    {selectedAcronym.fullForm}
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>
            <div className="space-y-4 pt-2 ems-expand-collapse">
              <div className="flex items-center gap-2">
                <Badge
                  variant="secondary"
                  className={`text-sm capitalize ${categoryColors[selectedAcronym.category] || ''}`}
                >
                  <span className={`h-2 w-2 rounded-full mr-1.5 ${categoryDotColors[selectedAcronym.category] || 'bg-slate-500'}`} />
                  {selectedAcronym.category}
                </Badge>
                {/* Spaced repetition status in detail dialog */}
                {mounted && (() => {
                  const status = getReviewStatus(selectedAcronym.acronym);
                  const sr = getSpacedRepetition()[selectedAcronym.acronym];
                  if (status === 'new') return null;
                  return (
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        status === 'overdue' ? 'border-red-400 text-red-600 dark:border-red-600 dark:text-red-400' :
                        status === 'due-soon' ? 'border-amber-400 text-amber-600 dark:border-amber-600 dark:text-amber-400' :
                        'border-emerald-400 text-emerald-600 dark:border-emerald-600 dark:text-emerald-400'
                      }`}
                    >
                      <span className={`h-2 w-2 rounded-full mr-1.5 ${getReviewDotClass(status)}`} />
                      {getReviewDotLabel(status)}
                      {sr && ` · ${sr.interval}d interval`}
                    </Badge>
                  );
                })()}
              </div>
              {/* Flashcard-style definition area */}
              <div className={`rounded-2xl p-5 bg-gradient-to-br ${categoryGradientBg[selectedAcronym.category] || 'from-teal-500/10 to-emerald-500/10 dark:from-teal-900/20 dark:to-emerald-900/20'} border border-teal-200/30 dark:border-teal-800/30`}>
                <h4 className="text-sm font-semibold text-teal-700 dark:text-teal-400 uppercase tracking-wide mb-2">
                  Definition
                </h4>
                <p className="text-sm leading-relaxed text-foreground/90">
                  {selectedAcronym.definition}
                </p>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
