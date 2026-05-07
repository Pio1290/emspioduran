'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Search,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  CheckCircle2,
  Filter,
  GraduationCap,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { questions, questionCategories, difficultyLevels } from '@/lib/data';
import { useTranslation } from '@/lib/i18n';

const categoryColorMap: Record<string, { bg: string; border: string; dot: string; text: string }> = {
  'Patient Assessment': { bg: 'bg-teal-50 dark:bg-teal-950/20', border: 'border-teal-300 dark:border-teal-700', dot: 'bg-teal-500', text: 'text-teal-700 dark:text-teal-400' },
  'Airway Management': { bg: 'bg-sky-50 dark:bg-sky-950/20', border: 'border-sky-300 dark:border-sky-700', dot: 'bg-sky-500', text: 'text-sky-700 dark:text-sky-400' },
  'Cardiac Emergencies': { bg: 'bg-red-50 dark:bg-red-950/20', border: 'border-red-300 dark:border-red-700', dot: 'bg-red-500', text: 'text-red-700 dark:text-red-400' },
  'Trauma': { bg: 'bg-orange-50 dark:bg-orange-950/20', border: 'border-orange-300 dark:border-orange-700', dot: 'bg-orange-500', text: 'text-orange-700 dark:text-orange-400' },
  'Medical Emergencies': { bg: 'bg-purple-50 dark:bg-purple-950/20', border: 'border-purple-300 dark:border-purple-700', dot: 'bg-purple-500', text: 'text-purple-700 dark:text-purple-400' },
  'Obstetric Emergencies': { bg: 'bg-pink-50 dark:bg-pink-950/20', border: 'border-pink-300 dark:border-pink-700', dot: 'bg-pink-500', text: 'text-pink-700 dark:text-pink-400' },
  'Environmental Emergencies': { bg: 'bg-amber-50 dark:bg-amber-950/20', border: 'border-amber-300 dark:border-amber-700', dot: 'bg-amber-500', text: 'text-amber-700 dark:text-amber-400' },
  'Pharmacology': { bg: 'bg-emerald-50 dark:bg-emerald-950/20', border: 'border-emerald-300 dark:border-emerald-700', dot: 'bg-emerald-500', text: 'text-emerald-700 dark:text-emerald-400' },
  'EMS Operations': { bg: 'bg-slate-50 dark:bg-slate-950/20', border: 'border-slate-300 dark:border-slate-700', dot: 'bg-slate-500', text: 'text-slate-700 dark:text-slate-400' },
  'Pediatrics': { bg: 'bg-cyan-50 dark:bg-cyan-950/20', border: 'border-cyan-300 dark:border-cyan-700', dot: 'bg-cyan-500', text: 'text-cyan-700 dark:text-cyan-400' },
};

const difficultyColors: Record<string, string> = {
  easy: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
  medium: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
  hard: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
};

const typeColors: Record<string, string> = {
  mcq: 'bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400',
  'true-false': 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
  scenario: 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400',
};

export function StudyReview() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string[]>([]);
  const [expandedQuestions, setExpandedQuestions] = useState<Set<string>>(new Set());
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const { t } = useTranslation();

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const toggleDifficulty = (difficulty: string) => {
    setSelectedDifficulty((prev) =>
      prev.includes(difficulty)
        ? prev.filter((d) => d !== difficulty)
        : [...prev, difficulty]
    );
  };

  const toggleQuestion = (questionId: string) => {
    setExpandedQuestions((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(questionId)) {
        newSet.delete(questionId);
      } else {
        newSet.add(questionId);
      }
      return newSet;
    });
  };

  const handleShowAll = () => {
    if (showAllAnswers) {
      setExpandedQuestions(new Set());
      setShowAllAnswers(false);
    } else {
      const allIds = new Set(filteredQuestions.map((q) => q.id));
      setExpandedQuestions(allIds);
      setShowAllAnswers(true);
    }
  };

  const filteredQuestions = (() => {
    let result = [...questions];

    if (selectedCategories.length > 0) {
      result = result.filter((q) => selectedCategories.includes(q.category));
    }

    if (selectedDifficulty.length > 0) {
      result = result.filter((q) => selectedDifficulty.includes(q.difficulty));
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (q) =>
          q.question.toLowerCase().includes(query) ||
          q.explanation.toLowerCase().includes(query) ||
          q.options.some((opt) => opt.toLowerCase().includes(query)) ||
          q.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    return result;
  })();

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 space-y-4 animate-ems-slide-up">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-6 w-6 text-teal-600 shrink-0" />
          <h1 className="text-2xl font-bold text-foreground">{t.studyReview.title}</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          {t.studyReview.subtitle}
        </p>

        {/* Search bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={t.studyReview.search}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-11 border-teal-200/50 dark:border-teal-800/50 focus:border-teal-500 dark:focus:border-teal-500"
          />
        </div>

        {/* Filter toggle + Show/Hide all */}
        <div className="flex items-center gap-2">
          <Button
            variant={showFilters ? 'default' : 'outline'}
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className={
              showFilters
                ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-md shadow-teal-500/20 gap-1.5'
                : 'gap-1.5 border-teal-200 dark:border-teal-800 hover:bg-teal-50 dark:hover:bg-teal-950/20'
            }
          >
            <Filter className="h-3.5 w-3.5" />
            {t.studyReview.filter}
            {(selectedCategories.length > 0 || selectedDifficulty.length > 0) && (
              <Badge variant="secondary" className="ml-1 h-5 w-5 p-0 flex items-center justify-center text-xs bg-teal-100 text-teal-700 dark:bg-teal-900 dark:text-teal-400">
                {selectedCategories.length + selectedDifficulty.length}
              </Badge>
            )}
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleShowAll}
            className="gap-1.5 border-teal-200 dark:border-teal-800 hover:bg-teal-50 dark:hover:bg-teal-950/20"
          >
            {showAllAnswers ? (
              <>
                <EyeOff className="h-3.5 w-3.5" />
                {t.studyReview.collapseAll}
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" />
                {t.studyReview.expandAll}
              </>
            )}
          </Button>

          <div className="flex-1" />

          <span className="text-sm text-muted-foreground">
            {filteredQuestions.length} question{filteredQuestions.length !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Collapsible filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <Card className="border-teal-200/30 dark:border-teal-800/30">
                <CardContent className="p-4 space-y-4">
                  {/* Category filter */}
                  <div>
                    <h4 className="text-sm font-medium mb-2">
                      Categories ({selectedCategories.length === 0 ? 'All' : selectedCategories.length})
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-40 overflow-y-auto custom-scrollbar">
                      {questionCategories.map((category) => (
                        <div key={category} className="flex items-center gap-2">
                          <Checkbox
                            id={`sr-cat-${category}`}
                            checked={selectedCategories.includes(category)}
                            onCheckedChange={() => toggleCategory(category)}
                          />
                          <Label
                            htmlFor={`sr-cat-${category}`}
                            className="text-sm cursor-pointer leading-tight flex items-center gap-1.5"
                          >
                            <span className={`h-2 w-2 rounded-full shrink-0 ${categoryColorMap[category]?.dot || 'bg-slate-500'}`} />
                            {category}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Difficulty filter */}
                  <div>
                    <h4 className="text-sm font-medium mb-2">
                      Difficulty ({selectedDifficulty.length === 0 ? 'All' : selectedDifficulty.length})
                    </h4>
                    <div className="flex gap-3">
                      {difficultyLevels.map((level) => (
                        <div key={level} className="flex items-center gap-2">
                          <Checkbox
                            id={`sr-diff-${level}`}
                            checked={selectedDifficulty.includes(level)}
                            onCheckedChange={() => toggleDifficulty(level)}
                          />
                          <Label
                            htmlFor={`sr-diff-${level}`}
                            className="text-sm capitalize cursor-pointer"
                          >
                            {level}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Question cards */}
      <ScrollArea className="flex-1 px-4 custom-scrollbar">
        {filteredQuestions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <BookOpen className="h-12 w-12 text-muted-foreground/50 mb-4" />
            <p className="text-lg font-medium text-muted-foreground">{t.common.noResults}</p>
            <p className="text-sm text-muted-foreground/70 mt-1">
              {t.studyReview.subtitle}
            </p>
          </div>
        ) : (
          <div className="space-y-3 pb-4">
            {filteredQuestions.map((q, idx) => {
              const isExpanded = expandedQuestions.has(q.id);
              const colors = categoryColorMap[q.category] || categoryColorMap['EMS Operations'];
              const letter = String.fromCharCode(65 + q.correctAnswer);

              return (
                <motion.div
                  key={q.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: Math.min(idx * 0.03, 0.3) }}
                >
                  <Card
                    className={`overflow-hidden transition-all duration-300 border-l-4 ${colors.border} ${isExpanded ? colors.bg : ''} hover:shadow-md`}
                  >
                    <CardContent className="p-0">
                      {/* Question header - always visible */}
                      <button
                        onClick={() => toggleQuestion(q.id)}
                        className="w-full text-left p-4 flex items-start gap-3 min-h-[44px]"
                      >
                        <div className="flex items-center gap-2 shrink-0 mt-0.5">
                          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br from-teal-600 to-emerald-600 text-white text-xs font-bold shadow-sm">
                            {idx + 1}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="h-4 w-4 text-muted-foreground" />
                          ) : (
                            <ChevronDown className="h-4 w-4 text-muted-foreground" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-1.5">
                            <Badge variant="outline" className={`text-xs capitalize ${colors.text} ${colors.border}`}>
                              <span className={`h-1.5 w-1.5 rounded-full mr-1 ${colors.dot}`} />
                              {q.category}
                            </Badge>
                            <Badge variant="secondary" className={`text-xs capitalize ${difficultyColors[q.difficulty] || ''}`}>
                              {q.difficulty}
                            </Badge>
                            <Badge variant="secondary" className={`text-xs ${typeColors[q.type] || ''}`}>
                              {q.type === 'mcq' ? 'MCQ' : q.type === 'true-false' ? 'T/F' : 'Scenario'}
                            </Badge>
                          </div>
                          <p className="text-sm font-medium leading-relaxed text-foreground">
                            {q.question}
                          </p>
                        </div>
                      </button>

                      {/* Expanded content */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="px-4 pb-4 space-y-3 border-t border-teal-200/20 dark:border-teal-800/20 pt-3 ml-10">
                              {/* Answer options */}
                              <div className="space-y-2">
                                {q.options.map((option, optIdx) => {
                                  const isCorrect = optIdx === q.correctAnswer;
                                  const optLetter = String.fromCharCode(65 + optIdx);
                                  return (
                                    <div
                                      key={optIdx}
                                      className={`flex items-start gap-2.5 p-2.5 rounded-xl transition-all duration-200 ${
                                        isCorrect
                                          ? 'bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-950/20 dark:to-green-950/20 border border-emerald-300 dark:border-emerald-700'
                                          : 'bg-muted/30 border border-transparent'
                                      }`}
                                    >
                                      <span
                                        className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                                          isCorrect
                                            ? 'bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-sm shadow-emerald-500/25'
                                            : 'bg-muted text-muted-foreground'
                                        }`}
                                      >
                                        {isCorrect ? <CheckCircle2 className="h-3.5 w-3.5" /> : optLetter}
                                      </span>
                                      <span className={`text-sm leading-relaxed ${isCorrect ? 'font-medium text-emerald-700 dark:text-emerald-400' : 'text-muted-foreground'}`}>
                                        {option}
                                      </span>
                                    </div>
                                  );
                                })}
                              </div>

                              {/* Correct answer indicator */}
                              <div className="flex items-center gap-2 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                                <CheckCircle2 className="h-4 w-4" />
                                Correct Answer: {letter}. {q.options[q.correctAnswer]}
                              </div>

                              {/* Explanation */}
                              <div className="rounded-xl p-3 bg-gradient-to-r from-teal-50/50 to-emerald-50/50 dark:from-teal-950/10 dark:to-emerald-950/10 border border-teal-200/30 dark:border-teal-800/30">
                                <h5 className="text-xs font-semibold text-teal-700 dark:text-teal-400 uppercase tracking-wide mb-1.5">
                                  Explanation
                                </h5>
                                <p className="text-sm leading-relaxed text-muted-foreground">
                                  {q.explanation}
                                </p>
                              </div>

                              {/* Tags */}
                              {q.tags.length > 0 && (
                                <div className="flex flex-wrap gap-1.5">
                                  {q.tags.map((tag) => (
                                    <Badge
                                      key={tag}
                                      variant="secondary"
                                      className="text-xs bg-teal-50 text-teal-700 dark:bg-teal-900/20 dark:text-teal-400"
                                    >
                                      #{tag}
                                    </Badge>
                                  ))}
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}
