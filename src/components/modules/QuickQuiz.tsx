'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import {
  Zap,
  SkipForward,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Flame,
  ClipboardCheck,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useProgressStore } from '@/lib/store/progress-store';
import { useAppStore } from '@/lib/store/app-store';
import { useTranslation } from '@/lib/i18n';
import { questions } from '@/lib/data';
import type { Question } from '@/lib/data';

const difficultyConfig: Record<string, { label: string; className: string }> = {
  easy: {
    label: 'Easy',
    className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400 border-0',
  },
  medium: {
    label: 'Medium',
    className: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400 border-0',
  },
  hard: {
    label: 'Hard',
    className: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400 border-0',
  },
};

function getRandomQuestion(excludeId?: string): Question {
  const pool = excludeId
    ? questions.filter((q) => q.id !== excludeId)
    : questions;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function QuickQuiz() {
  const { setCurrentPage } = useAppStore();
  const { t, isFilipino } = useTranslation();
  const { quickQuizCorrect, quickQuizTotal, quickQuizStreak, addQuickQuizResult } = useProgressStore();

  const [currentQuestion, setCurrentQuestion] = useState<Question>(() => getRandomQuestion());
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const autoAdvanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const advanceToNext = useCallback(() => {
    if (autoAdvanceTimer.current) {
      clearTimeout(autoAdvanceTimer.current);
      autoAdvanceTimer.current = null;
    }
    setCurrentQuestion(getRandomQuestion(currentQuestion.id));
    setSelectedIndex(null);
    setIsAnswered(false);
    setIsCorrect(false);
  }, [currentQuestion.id]);

  useEffect(() => {
    return () => {
      if (autoAdvanceTimer.current) {
        clearTimeout(autoAdvanceTimer.current);
      }
    };
  }, []);

  const handleAnswer = (index: number) => {
    if (isAnswered) return;
    setSelectedIndex(index);
    setIsAnswered(true);
    const correct = index === currentQuestion.correctAnswer;
    setIsCorrect(correct);
    addQuickQuizResult(correct);

    autoAdvanceTimer.current = setTimeout(() => {
      advanceToNext();
    }, 3500);
  };

  const handleSkip = () => {
    advanceToNext();
  };

  const diffConfig = difficultyConfig[currentQuestion.difficulty] || difficultyConfig.medium;

  return (
    <Card className="overflow-hidden border-0 shadow-md animate-ems-slide-up">
      {/* Teal Gradient Header */}
      <CardHeader className="p-4 bg-gradient-to-r from-teal-600 to-emerald-600 text-white">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-bold flex items-center gap-2">
            <Zap className="h-5 w-5" />
            {t.nav.assess === 'Pagsusulit' ? 'Mabilis na Quiz' : 'Quick Quiz'}
          </CardTitle>
          <div className="flex items-center gap-2">
            {quickQuizStreak >= 2 && (
              <Badge className="bg-white/20 text-white border-0 gap-1 animate-ems-fire">
                <Flame className="h-3 w-3" />
                {quickQuizStreak} {t.home.dayStreak.toLowerCase()}
              </Badge>
            )}
            <Badge className="bg-white/20 text-white border-0 text-xs">
              {quickQuizCorrect}/{quickQuizTotal}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-4 space-y-4">
        {/* Category + Difficulty badges */}
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="secondary" className="text-xs bg-teal-50 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400 border-0">
            {currentQuestion.category}
          </Badge>
          <Badge className={`text-xs ${diffConfig.className}`}>
            {diffConfig.label}
          </Badge>
        </div>

        {/* Question text */}
        <p className="text-sm font-medium leading-relaxed">
          {currentQuestion.question}
        </p>

        {/* Answer Options */}
        <div className="space-y-2">
          {currentQuestion.options.map((option, idx) => {
            const isThisSelected = selectedIndex === idx;
            const isCorrectOption = idx === currentQuestion.correctAnswer;
            let optionClass = 'w-full justify-start text-left h-auto min-h-[44px] py-2.5 px-4 text-sm font-medium transition-all duration-200';

            if (!isAnswered) {
              optionClass += ' hover:bg-teal-50 dark:hover:bg-teal-900/20 hover:border-teal-300 dark:hover:border-teal-700';
            }

            let variant: 'outline' | 'default' = 'outline';
            let extraStyles = '';

            if (isAnswered) {
              if (isCorrectOption) {
                variant = 'default';
                extraStyles = 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 border-emerald-400 dark:border-emerald-600';
              } else if (isThisSelected && !isCorrect) {
                variant = 'default';
                extraStyles = 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300 border-red-400 dark:border-red-600 animate-ems-shake';
              } else {
                extraStyles = 'opacity-50 cursor-not-allowed';
              }
            }

            if (isThisSelected && !isAnswered) {
              extraStyles = 'border-teal-400 bg-teal-50 dark:border-teal-600 dark:bg-teal-900/20';
            }

            return (
              <Button
                key={idx}
                variant={variant}
                className={`${optionClass} ${extraStyles}`}
                onClick={() => handleAnswer(idx)}
                disabled={isAnswered}
              >
                <span className="mr-2 font-bold text-xs opacity-60">
                  {currentQuestion.type === 'true-false'
                    ? idx === 0 ? 'T' : 'F'
                    : String.fromCharCode(65 + idx)}
                </span>
                {option}
                {isAnswered && isCorrectOption && (
                  <CheckCircle2 className="h-4 w-4 ml-auto shrink-0 text-emerald-600 dark:text-emerald-400 animate-ems-check-pop" />
                )}
                {isAnswered && isThisSelected && !isCorrect && (
                  <XCircle className="h-4 w-4 ml-auto shrink-0 text-red-600 dark:text-red-400 animate-ems-check-pop" />
                )}
              </Button>
            );
          })}
        </div>

        {/* Feedback / Explanation */}
        {isAnswered && (
          <div
            className={`p-3 rounded-xl text-sm animate-ems-slide-up ${
              isCorrect
                ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                : 'bg-red-50 text-red-800 dark:bg-red-950/30 dark:text-red-300 border border-red-200 dark:border-red-800'
            }`}
          >
            <div className="flex items-center gap-2 mb-1.5 font-semibold">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  {t.assessment.correct}
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4" />
                  {t.assessment.incorrect} — {t.assessment.correctAnswer}: {currentQuestion.options[currentQuestion.correctAnswer]}
                </>
              )}
            </div>
            <p className="text-xs leading-relaxed opacity-90">
              {currentQuestion.explanation}
            </p>
          </div>
        )}

        {/* Streak indicator */}
        {quickQuizStreak >= 3 && !isAnswered && (
          <div className="flex items-center gap-1.5 text-sm text-orange-600 dark:text-orange-400 animate-ems-fade-in">
            <Flame className="h-4 w-4 animate-ems-fire" />
            <span className="font-medium">
              🔥 {quickQuizStreak} {isFilipino ? 'tama nang sunod-sunod!' : 'correct in a row!'}
            </span>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex items-center gap-2 pt-1">
          <Button
            variant="outline"
            size="sm"
            onClick={handleSkip}
            className="text-xs gap-1.5 flex-1 min-h-[44px]"
          >
            <SkipForward className="h-3.5 w-3.5" />
            {t.common.loading === 'Naglo-load...' ? 'Laktawan' : 'Skip'}
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={() => setCurrentPage('assessment')}
            className="text-xs gap-1.5 flex-1 min-h-[44px] bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white"
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            {t.home.startAssessment}
            <ArrowRight className="h-3 w-3" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
