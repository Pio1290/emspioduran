'use client';

import { useState, useMemo } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  XCircle,
  Play,
  Home,
  BookOpen,
  AlertCircle,
  Search,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { useAppStore } from '@/lib/store/app-store';
import { useTranslation } from '@/lib/i18n';
import { useProgressStore } from '@/lib/store/progress-store';
import { useAssessmentStore, type AssessmentQuestion } from '@/lib/store/assessment-store';
import { questions } from '@/lib/data';

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// ========== BOOKMARK REVIEW ==========
function BookmarkList() {
  const { setCurrentPage } = useAppStore();
  const { bookmarkedQuestionIds, toggleBookmark } = useProgressStore();
  const { startSession } = useAssessmentStore();
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showStartDialog, setShowStartDialog] = useState(false);

  const bookmarkedQuestions = useMemo(() => {
    return questions.filter((q) => bookmarkedQuestionIds.includes(q.id));
  }, [bookmarkedQuestionIds]);

  const filteredQuestions = useMemo(() => {
    if (!searchQuery.trim()) return bookmarkedQuestions;
    const query = searchQuery.toLowerCase();
    return bookmarkedQuestions.filter(
      (q) =>
        q.question.toLowerCase().includes(query) ||
        q.category.toLowerCase().includes(query) ||
        q.options.some((o) => o.toLowerCase().includes(query))
    );
  }, [bookmarkedQuestions, searchQuery]);

  const handleStartAssessment = () => {
    const assessmentQuestions: AssessmentQuestion[] = shuffleArray(bookmarkedQuestions).map((q) => ({
      id: q.id,
      type: q.type,
      category: q.category,
      question: q.question,
      options: q.options,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
    }));

    startSession(assessmentQuestions, 'practice');
    setCurrentPage('assessment');
    setShowStartDialog(false);
  };

  // Empty state
  if (bookmarkedQuestions.length === 0) {
    return (
      <div className="p-4 md:p-6 max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Bookmark className="h-6 w-6 text-teal-600" />
            {t.bookmarks.title}
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            {t.bookmarks.subtitle}
          </p>
        </div>

        <Card>
          <CardContent className="p-8 text-center">
            <div className="p-3 rounded-full bg-muted w-fit mx-auto mb-3">
              <Bookmark className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="font-semibold mb-1">{t.bookmarks.noBookmarks}</h3>
            <p className="text-sm text-muted-foreground mb-4">
              {t.bookmarks.noBookmarksDesc}
            </p>
            <Button
              onClick={() => setCurrentPage('assessment')}
              className="bg-teal-600 hover:bg-teal-700 text-white gap-2"
            >
              <Play className="h-4 w-4" />
              {t.bookmarks.startAssessment}
            </Button>
          </CardContent>
        </Card>

        <Button
          variant="outline"
          onClick={() => setCurrentPage('home')}
          className="w-full gap-2"
        >
          <Home className="h-4 w-4" />
          Back to Home
        </Button>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Bookmark className="h-6 w-6 text-teal-600" />
            {t.bookmarks.title}
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            {bookmarkedQuestions.length} question{bookmarkedQuestions.length !== 1 ? 's' : ''} saved
          </p>
        </div>
        <Button
          onClick={() => setShowStartDialog(true)}
          className="bg-teal-600 hover:bg-teal-700 text-white gap-2"
        >
          <Play className="h-4 w-4" />
          {t.bookmarks.startAssessment}
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder={t.bookmarks.subtitle}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Questions List */}
      <div className="space-y-3">
        {filteredQuestions.map((q) => {
          const isExpanded = expandedId === q.id;
          return (
            <Card key={q.id} className="overflow-hidden">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className="text-xs shrink-0">
                        {q.category}
                      </Badge>
                      <Badge
                        variant="secondary"
                        className="text-xs shrink-0"
                      >
                        {q.difficulty}
                      </Badge>
                    </div>
                    <p className="text-sm font-medium leading-relaxed">{q.question}</p>

                    {isExpanded && (
                      <div className="mt-3 space-y-2">
                        <div className="space-y-1.5">
                          {q.options.map((option, idx) => {
                            const isCorrect = idx === q.correctAnswer;
                            return (
                              <div
                                key={idx}
                                className={`flex items-start gap-2 p-2 rounded-lg text-sm ${
                                  isCorrect
                                    ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-300'
                                    : 'text-muted-foreground'
                                }`}
                              >
                                {isCorrect ? (
                                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                                ) : (
                                  <XCircle className="h-4 w-4 shrink-0 mt-0.5 opacity-30" />
                                )}
                                <span>{option}</span>
                              </div>
                            );
                          })}
                        </div>
                        <div className="flex items-start gap-2 bg-teal-50 dark:bg-teal-950/10 rounded-lg p-2">
                          <AlertCircle className="h-4 w-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {q.explanation}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col gap-1 shrink-0">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => toggleBookmark(q.id)}
                    >
                      <BookmarkCheck className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-xs h-7"
                      onClick={() => setExpandedId(isExpanded ? null : q.id)}
                    >
                      {isExpanded ? 'Hide' : 'Show'}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}

        {filteredQuestions.length === 0 && searchQuery && (
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-sm text-muted-foreground">
                No bookmarked questions match &quot;{searchQuery}&quot;
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      <Button
        variant="outline"
        onClick={() => setCurrentPage('home')}
        className="w-full gap-2"
      >
        <Home className="h-4 w-4" />
        {t.assessment.backToHome}
      </Button>

      {/* Start Assessment Dialog */}
      <Dialog open={showStartDialog} onOpenChange={setShowStartDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.bookmarks.title}</DialogTitle>
            <DialogDescription>
              Start a practice assessment with your {bookmarkedQuestions.length} bookmarked
              questions. You&apos;ll see explanations after each answer.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setShowStartDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleStartAssessment}
              className="bg-teal-600 hover:bg-teal-700 text-white gap-2"
            >
              <Play className="h-4 w-4" />
              {t.bookmarks.startAssessment}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ========== MAIN COMPONENT ==========
export function BookmarkReview() {
  return <BookmarkList />;
}
