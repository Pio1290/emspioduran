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

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 space-y-4">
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
            className="pl-10 h-11"
          />
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2">
          <Badge
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            className="cursor-pointer min-h-[36px] px-3 text-sm"
            onClick={() => setSelectedCategory('all')}
          >
            All
          </Badge>
          {acronymCategories.map((cat) => (
            <Badge
              key={cat}
              variant={selectedCategory === cat ? 'default' : 'outline'}
              className={`cursor-pointer min-h-[36px] px-3 text-sm capitalize ${
                selectedCategory === cat ? '' : ''
              }`}
              onClick={() => setSelectedCategory(cat)}
            >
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
            className="h-9 px-3"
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

      {/* Acronym list */}
      <ScrollArea className="flex-1 px-4">
        {filteredAcronyms.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Search className="h-12 w-12 text-muted-foreground/50 mb-4" />
            <p className="text-lg font-medium text-muted-foreground">No acronyms found</p>
            <p className="text-sm text-muted-foreground/70 mt-1">
              Try adjusting your search or category filter
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-4">
            {filteredAcronyms.map((acronym) => (
              <Card
                key={`${acronym.acronym}-${acronym.category}`}
                className="cursor-pointer hover:shadow-md transition-shadow active:scale-[0.98] min-h-[68px]"
                onClick={() => setSelectedAcronym(acronym)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-bold text-teal-700 dark:text-teal-400">
                        {acronym.acronym}
                      </h3>
                      <p className="text-sm text-foreground/80 line-clamp-2 mt-0.5">
                        {acronym.fullForm}
                      </p>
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
        )}
      </ScrollArea>

      {/* Acronym detail dialog */}
      <Dialog
        open={!!selectedAcronym}
        onOpenChange={(open) => !open && setSelectedAcronym(null)}
      >
        {selectedAcronym && (
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-teal-700 dark:text-teal-400">
                {selectedAcronym.acronym}
              </DialogTitle>
              <DialogDescription className="text-base font-medium text-foreground/90 pt-1">
                {selectedAcronym.fullForm}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <Badge
                variant="secondary"
                className={`text-sm capitalize ${categoryColors[selectedAcronym.category] || ''}`}
              >
                {selectedAcronym.category}
              </Badge>
              <div>
                <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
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
