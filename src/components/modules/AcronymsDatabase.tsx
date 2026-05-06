'use client';

import { useState, useMemo } from 'react';
import { acronyms, acronymCategories } from '@/lib/data';
import type { Acronym } from '@/lib/data';
import { useAppStore } from '@/lib/store/app-store';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Search, BookOpen, ArrowDownAZ, ArrowUpZA } from 'lucide-react';
import { Button } from '@/components/ui/button';

type SortOrder = 'asc' | 'desc';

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

export function AcronymsDatabase() {
  const { searchQuery, setSearchQuery } = useAppStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [selectedAcronym, setSelectedAcronym] = useState<Acronym | null>(null);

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

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 space-y-4 animate-ems-slide-up">
        <div className="flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-teal-600 shrink-0" />
          <h1 className="text-2xl font-bold text-foreground">EMS Acronyms</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Comprehensive database of {acronyms.length} EMS acronyms and abbreviations
        </p>

        {/* Search bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search acronyms, full form, or definition..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="pl-10 h-11 border-teal-200/50 dark:border-teal-800/50 focus:border-teal-500 dark:focus:border-teal-500"
          />
        </div>

        {/* Category filters - Gradient badges */}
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

        {/* Results count and sort */}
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
      </div>

      {/* Acronym list with letter section dividers */}
      <ScrollArea className="flex-1 px-4 custom-scrollbar">
        {filteredAcronyms.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Search className="h-12 w-12 text-muted-foreground/50 mb-4" />
            <p className="text-lg font-medium text-muted-foreground">No acronyms found</p>
            <p className="text-sm text-muted-foreground/70 mt-1">
              Try adjusting your search or category filter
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
                  {acronymsInGroup.map((acronym, idx) => (
                    <Card
                      key={`${acronym.acronym}-${acronym.category}`}
                      className={`cursor-pointer hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 active:scale-[0.98] min-h-[68px] border-l-2 ${categoryDotColors[acronym.category] ? '' : ''} animate-ems-slide-in-left stagger-${Math.min(idx + 1, 6)}`}
                      style={{ borderLeftColor: `var(--tw-shadow-color, transparent)` }}
                      onClick={() => setSelectedAcronym(acronym)}
                    >
                      <CardContent className="p-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-start gap-2 flex-1 min-w-0">
                            {/* Category color dot */}
                            <span className={`mt-1.5 h-2.5 w-2.5 rounded-full shrink-0 ${categoryDotColors[acronym.category] || 'bg-slate-500'}`} />
                            <div className="flex-1 min-w-0">
                              <h3 className="text-lg font-bold bg-gradient-to-r from-teal-700 to-emerald-700 dark:from-teal-400 dark:to-emerald-400 bg-clip-text text-transparent">
                                {acronym.acronym}
                              </h3>
                              <p className="text-sm text-foreground/80 line-clamp-1 mt-0.5">
                                {acronym.fullForm}
                              </p>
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
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>

      {/* Acronym detail dialog - Flashcard mode style */}
      <Dialog
        open={!!selectedAcronym}
        onOpenChange={(open) => !open && setSelectedAcronym(null)}
      >
        {selectedAcronym && (
          <DialogContent className="max-w-lg animate-ems-slide-up">
            <DialogHeader>
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-2xl bg-gradient-to-br ${categoryGradientBg[selectedAcronym.category] || 'from-teal-500/10 to-emerald-500/10 dark:from-teal-900/20 dark:to-emerald-900/20'}`}>
                  <span className="text-2xl font-bold bg-gradient-to-r from-teal-700 to-emerald-700 dark:from-teal-400 dark:to-emerald-400 bg-clip-text text-transparent">
                    {selectedAcronym.acronym}
                  </span>
                </div>
                <div>
                  <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-teal-700 to-emerald-700 dark:from-teal-400 dark:to-emerald-400 bg-clip-text text-transparent">
                    {selectedAcronym.acronym}
                  </DialogTitle>
                  <DialogDescription className="text-base font-medium text-foreground/90 pt-1">
                    {selectedAcronym.fullForm}
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <Badge
                variant="secondary"
                className={`text-sm capitalize ${categoryColors[selectedAcronym.category] || ''}`}
              >
                <span className={`h-2 w-2 rounded-full mr-1.5 ${categoryDotColors[selectedAcronym.category] || 'bg-slate-500'}`} />
                {selectedAcronym.category}
              </Badge>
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
