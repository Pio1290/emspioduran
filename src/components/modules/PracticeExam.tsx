'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { questions } from '@/lib/data/questions';
import { useProgressStore, type ExamHistoryEntry } from '@/lib/store/progress-store';
import { useTranslation } from '@/lib/i18n';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Award,
  Clock,
  Flag,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RotateCcw,
  ArrowRight,
  Eye,
  Trophy,
  Star,
  Timer,
} from 'lucide-react';

interface ExamAnswer {
  questionId: string;
  selectedAnswer: number | null;
  flagged: boolean;
}

type ExamPhase = 'setup' | 'exam' | 'results';

const EXAM_DURATION_SECONDS = 7200; // 2 hours
const PASSING_RATE = 70;
const QUESTION_COUNT = 100;

function shuffleArray<T>(arr: T[]): T[] {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function formatTime(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export function PracticeExam() {
  const { t } = useTranslation();
  const [phase, setPhase] = useState<ExamPhase>('setup');
  const [examQuestions, setExamQuestions] = useState<typeof questions>([]);
  const [answers, setAnswers] = useState<ExamAnswer[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(EXAM_DURATION_SECONDS);
  const [showQuestionNav, setShowQuestionNav] = useState(false);
  const [reviewMistakes, setReviewMistakes] = useState(false);
  const [examResult, setExamResult] = useState<ExamHistoryEntry | null>(null);
  const [animScore, setAnimScore] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const { addExamHistory, addStudyTime } = useProgressStore();

  // Start exam
  const startExam = useCallback(() => {
    const shuffled = shuffleArray(questions);
    const selected = shuffled.slice(0, QUESTION_COUNT);
    setExamQuestions(selected);
    setAnswers(
      selected.map((q) => ({ questionId: q.id, selectedAnswer: null, flagged: false }))
    );
    setCurrentIndex(0);
    setTimeLeft(EXAM_DURATION_SECONDS);
    setReviewMistakes(false);
    setExamResult(null);
    setAnimScore(0);
    setPhase('exam');
  }, []);

  // Timer
  useEffect(() => {
    if (phase !== 'exam') return;
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [phase]);

  const submitExam = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    const timeTaken = EXAM_DURATION_SECONDS - timeLeft;

    let correctCount = 0;
    const categoryBreakdown: Record<string, { total: number; correct: number }> = {};

    examQuestions.forEach((q, i) => {
      const ans = answers[i];
      const isCorrect = ans.selectedAnswer === q.correctAnswer;
      if (isCorrect) correctCount++;
      if (!categoryBreakdown[q.category]) {
        categoryBreakdown[q.category] = { total: 0, correct: 0 };
      }
      categoryBreakdown[q.category].total++;
      if (isCorrect) categoryBreakdown[q.category].correct++;
    });

    const score = Math.round((correctCount / examQuestions.length) * 100);
    const passed = score >= PASSING_RATE;

    const entry: ExamHistoryEntry = {
      id: `exam-${Date.now()}`,
      date: Date.now(),
      totalQuestions: examQuestions.length,
      correctAnswers: correctCount,
      score,
      passed,
      timeTakenSeconds: timeTaken,
      categoryBreakdown,
    };

    setExamResult(entry);
    addExamHistory(entry);
    addStudyTime(timeTaken);
    setPhase('results');

    // Animate score
    let current = 0;
    const target = score;
    const step = () => {
      current += 2;
      if (current > target) current = target;
      setAnimScore(current);
      if (current < target) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [examQuestions, answers, timeLeft, addExamHistory, addStudyTime]);

  // Auto-submit when time runs out
  useEffect(() => {
    if (phase === 'exam' && timeLeft === 0) {
      submitExam();
    }
  }, [timeLeft, phase, submitExam]);

  const selectAnswer = (answerIndex: number) => {
    setAnswers((prev) => {
      const copy = [...prev];
      copy[currentIndex] = { ...copy[currentIndex], selectedAnswer: answerIndex };
      return copy;
    });
  };

  const toggleFlag = () => {
    setAnswers((prev) => {
      const copy = [...prev];
      copy[currentIndex] = { ...copy[currentIndex], flagged: !copy[currentIndex].flagged };
      return copy;
    });
  };

  const answeredCount = answers.filter((a) => a.selectedAnswer !== null).length;
  const flaggedCount = answers.filter((a) => a.flagged).length;
  const unansweredCount = answers.filter((a) => a.selectedAnswer === null).length;

  // Setup screen
  if (phase === 'setup') {
    const examHistory = useProgressStore.getState().examHistory;
    return (
      <div className="max-w-2xl mx-auto p-4 space-y-6">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-teal-500 to-emerald-600 shadow-lg shadow-teal-500/30">
            <Award className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
            {t.exam.title}
          </h1>
          <p className="text-muted-foreground text-sm">
            {t.exam.subtitle}
          </p>
        </div>

        {/* Exam Info Card */}
        <Card className="border-teal-200/50 dark:border-teal-800/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Timer className="h-5 w-5 text-teal-600" />
              {t.exam.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-teal-50 dark:bg-teal-900/20 rounded-xl p-3 text-center">
                <p className="text-2xl font-bold text-teal-700 dark:text-teal-400">{QUESTION_COUNT}</p>
                <p className="text-xs text-muted-foreground">{t.exam.questions}</p>
              </div>
              <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-3 text-center">
                <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">2:00</p>
                <p className="text-xs text-muted-foreground">{t.exam.timeLimit}</p>
              </div>
              <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-3 text-center">
                <p className="text-2xl font-bold text-amber-700 dark:text-amber-400">{PASSING_RATE}%</p>
                <p className="text-xs text-muted-foreground">{t.exam.passingScore}</p>
              </div>
              <div className="bg-rose-50 dark:bg-rose-900/20 rounded-xl p-3 text-center">
                <p className="text-2xl font-bold text-rose-700 dark:text-rose-400">200</p>
                <p className="text-xs text-muted-foreground">Question Pool</p>
              </div>
            </div>
            <div className="bg-muted/50 rounded-xl p-3 text-sm text-muted-foreground space-y-1">
              <p>• Questions are randomly selected from all categories</p>
              <p>• No feedback during the exam — just like the real thing</p>
              <p>• Flag questions for review and navigate freely</p>
              <p>• Timer counts down from 2 hours</p>
              <p>• Results shown after submission with category breakdown</p>
            </div>
          </CardContent>
        </Card>

        {/* Previous Exams */}
        {examHistory.length > 0 && (
          <Card className="border-teal-200/50 dark:border-teal-800/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Trophy className="h-5 w-5 text-amber-500" />
                {t.exam.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar">
                {examHistory.slice().reverse().slice(0, 5).map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between p-2 rounded-lg bg-muted/50 text-sm"
                  >
                    <div className="flex items-center gap-2">
                      {entry.passed ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      ) : (
                        <XCircle className="h-4 w-4 text-rose-500" />
                      )}
                      <span>{entry.score}%</span>
                    </div>
                    <div className="text-muted-foreground text-xs">
                      {entry.correctAnswers}/{entry.totalQuestions} • {formatTime(entry.timeTakenSeconds)}
                    </div>
                    <div className="text-muted-foreground text-xs">
                      {new Date(entry.date).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Start Button */}
        <Button
          onClick={startExam}
          className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white shadow-lg shadow-teal-500/25 animate-ems-breathing-glow btn-ripple"
        >
          <Award className="h-5 w-5 mr-2" />
          {t.exam.startExam}
        </Button>
      </div>
    );
  }

  // Exam in progress
  if (phase === 'exam') {
    const currentQ = examQuestions[currentIndex];
    const currentAns = answers[currentIndex];
    const isLowTime = timeLeft < 300; // less than 5 min
    const progressPct = (answeredCount / examQuestions.length) * 100;

    return (
      <div className="max-w-3xl mx-auto p-4 space-y-4">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className={`px-3 py-1 text-sm font-mono ${
                isLowTime
                  ? 'border-rose-500 text-rose-600 bg-rose-50 dark:bg-rose-900/20 animate-pulse'
                  : 'border-teal-500 text-teal-600 bg-teal-50 dark:bg-teal-900/20'
              }`}
            >
              <Clock className="h-3.5 w-3.5 mr-1" />
              {formatTime(timeLeft)}
            </Badge>
            <Badge variant="outline" className="px-3 py-1 text-sm border-emerald-500 text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20">
              {answeredCount}/{examQuestions.length} {t.exam.questions}
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowQuestionNav(!showQuestionNav)}
              className="text-muted-foreground"
            >
              <Eye className="h-4 w-4 mr-1" />
              Nav
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={submitExam}
              className="border-rose-300 text-rose-600 hover:bg-rose-50 dark:border-rose-700 dark:text-rose-400"
            >
              {t.assessment.submit}
            </Button>
          </div>
        </div>

        {/* Progress Bar */}
        <Progress value={progressPct} className="h-2" />

        {/* Question Navigation Grid */}
        {showQuestionNav && (
          <Card className="border-teal-200/50 dark:border-teal-800/50">
            <CardContent className="p-3">
              <div className="grid grid-cols-10 gap-1.5">
                {answers.map((a, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    className={`w-full aspect-square rounded-lg text-xs font-medium flex items-center justify-center transition-all ${
                      i === currentIndex
                        ? 'ring-2 ring-teal-500 bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300'
                        : a.flagged
                          ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300'
                          : a.selectedAnswer !== null
                            ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300'
                            : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-emerald-100 dark:bg-emerald-900/30 border border-emerald-300" />
                  Answered
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-amber-100 dark:bg-amber-900/30 border border-amber-300" />
                  Flagged
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-muted border" />
                  Unanswered
                </span>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Question Card */}
        <Card className="border-teal-200/50 dark:border-teal-800/50">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Badge className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white border-0">
                  Q{currentIndex + 1}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {currentQ.category}
                </Badge>
                <Badge
                  variant="outline"
                  className={`text-xs ${
                    currentQ.difficulty === 'easy'
                      ? 'border-emerald-400 text-emerald-600'
                      : currentQ.difficulty === 'medium'
                        ? 'border-amber-400 text-amber-600'
                        : 'border-rose-400 text-rose-600'
                  }`}
                >
                  {currentQ.difficulty}
                </Badge>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleFlag}
                className={currentAns.flagged ? 'text-amber-500' : 'text-muted-foreground'}
              >
                <Flag className="h-4 w-4" fill={currentAns.flagged ? 'currentColor' : 'none'} />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-base font-medium leading-relaxed">{currentQ.question}</p>

            <div className="space-y-2">
              {currentQ.options.map((option, optIdx) => (
                <button
                  key={optIdx}
                  onClick={() => selectAnswer(optIdx)}
                  className={`w-full text-left p-3 rounded-xl border-2 transition-all duration-200 ${
                    currentAns.selectedAnswer === optIdx
                      ? 'border-teal-500 bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-300 shadow-sm'
                      : 'border-muted hover:border-teal-300 dark:hover:border-teal-700 hover:bg-muted/50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                        currentAns.selectedAnswer === optIdx
                          ? 'bg-teal-500 text-white'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {String.fromCharCode(65 + optIdx)}
                    </span>
                    <span className="pt-0.5 text-sm">{option}</span>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
            disabled={currentIndex === 0}
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            {t.assessment.previous}
          </Button>
          <span className="text-sm text-muted-foreground">
            {currentIndex + 1} of {examQuestions.length}
          </span>
          {currentIndex < examQuestions.length - 1 ? (
            <Button
              onClick={() => setCurrentIndex(currentIndex + 1)}
              className="bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white"
            >
              {t.assessment.next}
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          ) : (
            <Button
              onClick={submitExam}
              className="bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white"
            >
              {t.exam.startExam}
              <CheckCircle2 className="h-4 w-4 ml-1" />
            </Button>
          )}
        </div>

        {/* Warning for unanswered */}
        {unansweredCount > 0 && currentIndex === examQuestions.length - 1 && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-400 text-sm">
            <AlertTriangle className="h-4 w-4 flex-shrink-0" />
            <span>You have {unansweredCount} unanswered question{unansweredCount > 1 ? 's' : ''}. Unanswered questions are marked incorrect.</span>
          </div>
        )}
      </div>
    );
  }

  // Results
  if (phase === 'results' && examResult) {
    const passed = examResult.passed;
    const mistakes = examQuestions
      .map((q, i) => ({ question: q, answer: answers[i], index: i }))
      .filter((item) => item.answer.selectedAnswer !== item.question.correctAnswer);
    const mistakeCategories = mistakes.reduce<Record<string, number>>((acc, m) => {
      acc[m.question.category] = (acc[m.question.category] || 0) + 1;
      return acc;
    }, {});

    return (
      <div className="max-w-2xl mx-auto p-4 space-y-6">
        {/* Certificate-style Result Card */}
        <div className="relative overflow-hidden rounded-2xl border-2 bg-gradient-to-br from-white to-teal-50 dark:from-gray-900 dark:to-teal-950 certificate-border"
          style={{
            borderColor: passed ? 'rgb(20, 184, 166)' : 'rgb(239, 68, 68)',
          }}
        >
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-4 left-4 text-6xl">🚑</div>
            <div className="absolute bottom-4 right-4 text-6xl">⚕️</div>
          </div>

          <div className="relative p-6 text-center space-y-4">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-teal-500 to-emerald-600 shadow-lg">
              {passed ? (
                <Trophy className="h-12 w-12 text-white" />
              ) : (
                <RotateCcw className="h-12 w-12 text-white" />
              )}
            </div>

            <div>
              <h2 className="text-2xl font-bold">
                {passed ? t.exam.passed : t.exam.failed}
              </h2>
              <p className="text-muted-foreground text-sm mt-1">
                {t.exam.subtitle}
              </p>
            </div>

            {/* Score Ring */}
            <div className="flex items-center justify-center">
              <div className="relative w-36 h-36">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="6" className="text-muted/30" />
                  <circle
                    cx="50" cy="50" r="42" fill="none"
                    stroke={passed ? 'rgb(20, 184, 166)' : 'rgb(239, 68, 68)'}
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={`${(animScore / 100) * 264} 264`}
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold">{animScore}%</span>
                  <span className="text-xs text-muted-foreground">{t.assessment.score}</span>
                </div>
              </div>
            </div>

            {/* Badge */}
            <div className="flex items-center justify-center gap-2">
              {animScore >= 90 ? (
                <Badge className="bg-amber-500 text-white gap-1"><Star className="h-3 w-3" /> Gold</Badge>
              ) : animScore >= 70 ? (
                <Badge className="bg-gray-400 text-white gap-1"><Star className="h-3 w-3" /> Silver</Badge>
              ) : animScore >= 50 ? (
                <Badge className="bg-amber-700 text-white gap-1"><Star className="h-3 w-3" /> Bronze</Badge>
              ) : null}
              {passed ? (
                <Badge className="bg-emerald-500 text-white gap-1"><CheckCircle2 className="h-3 w-3" /> Competent</Badge>
              ) : (
                <Badge className="bg-rose-500 text-white gap-1"><XCircle className="h-3 w-3" /> Not Yet Competent</Badge>
              )}
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="bg-white/70 dark:bg-gray-800/50 rounded-xl p-3">
                <p className="text-xl font-bold text-emerald-600">{examResult.correctAnswers}</p>
                <p className="text-xs text-muted-foreground">{t.assessment.correctAnswer}</p>
              </div>
              <div className="bg-white/70 dark:bg-gray-800/50 rounded-xl p-3">
                <p className="text-xl font-bold text-rose-600">{examResult.totalQuestions - examResult.correctAnswers}</p>
                <p className="text-xs text-muted-foreground">{t.assessment.incorrect}</p>
              </div>
              <div className="bg-white/70 dark:bg-gray-800/50 rounded-xl p-3">
                <p className="text-xl font-bold text-teal-600">{formatTime(examResult.timeTakenSeconds)}</p>
                <p className="text-xs text-muted-foreground">{t.assessment.timeTaken}</p>
              </div>
            </div>

            <p className="text-xs text-muted-foreground pt-1">
              Passing rate: {PASSING_RATE}% • Required: {Math.ceil(examResult.totalQuestions * PASSING_RATE / 100)} correct answers
            </p>
          </div>
        </div>

        {/* Category Breakdown */}
        <Card className="border-teal-200/50 dark:border-teal-800/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Award className="h-5 w-5 text-teal-600" />
              {t.exam.review}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {Object.entries(examResult.categoryBreakdown)
              .sort((a, b) => (b[1].correct / b[1].total) - (a[1].correct / a[1].total))
              .map(([category, data]) => {
                const pct = Math.round((data.correct / data.total) * 100);
                const isPassing = pct >= PASSING_RATE;
                return (
                  <div key={category} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{category}</span>
                      <span className={`font-bold ${isPassing ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {pct}%
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress
                        value={pct}
                        className={`h-2 flex-1 ${isPassing ? '[&>div]:bg-emerald-500' : '[&>div]:bg-rose-500'}`}
                      />
                      <span className="text-xs text-muted-foreground w-16 text-right">
                        {data.correct}/{data.total}
                      </span>
                    </div>
                  </div>
                );
              })}
          </CardContent>
        </Card>

        {/* Mistakes to Review */}
        {mistakes.length > 0 && (
          <Card className="border-rose-200/50 dark:border-rose-800/50">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2 text-rose-600">
                  <XCircle className="h-5 w-5" />
                  {t.exam.review} ({mistakes.length})
                </CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setReviewMistakes(!reviewMistakes)}
                  className="border-rose-300 text-rose-600 hover:bg-rose-50 dark:border-rose-700 dark:text-rose-400"
                >
                  {reviewMistakes ? t.common.close : t.exam.review}
                </Button>
              </div>
              {/* Weak categories */}
              <div className="flex flex-wrap gap-1.5 mt-2">
                {Object.entries(mistakeCategories)
                  .sort((a, b) => b[1] - a[1])
                  .slice(0, 3)
                  .map(([cat, count]) => (
                    <Badge key={cat} variant="outline" className="text-xs border-rose-300 text-rose-600">
                      {cat}: {count} wrong
                    </Badge>
                  ))}
              </div>
            </CardHeader>
            {reviewMistakes && (
              <CardContent className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
                {mistakes.map((item) => (
                  <div key={item.index} className="p-3 rounded-xl bg-rose-50 dark:bg-rose-900/10 border border-rose-200 dark:border-rose-800 space-y-2">
                    <p className="text-sm font-medium">
                      Q{item.index + 1}: {item.question.question}
                    </p>
                    <div className="text-xs space-y-1">
                      <p className="text-rose-600">
                        <span className="font-medium">Your answer:</span>{' '}
                        {item.answer.selectedAnswer !== null
                          ? item.question.options[item.answer.selectedAnswer]
                          : 'No answer'}
                      </p>
                      <p className="text-emerald-600">
                        <span className="font-medium">Correct answer:</span>{' '}
                        {item.question.options[item.question.correctAnswer]}
                      </p>
                      <p className="text-muted-foreground mt-1">{item.question.explanation}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            )}
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            onClick={startExam}
            className="flex-1 h-12 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            {t.assessment.retake}
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setPhase('setup');
              setReviewMistakes(false);
            }}
            className="flex-1 h-12"
          >
            <ArrowRight className="h-4 w-4 mr-2" />
            {t.common.back}
          </Button>
        </div>
      </div>
    );
  }

  return null;
}
