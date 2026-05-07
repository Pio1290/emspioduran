'use client';

import { useState, useCallback, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Target,
  CheckCircle2,
  Circle,
  Clock,
  Flame,
  BookOpen,
  ClipboardCheck,
  Zap,
  Plus,
  Trash2,
  ListChecks,
  Sparkles,
  AlertCircle,
} from 'lucide-react';
import { useTranslation } from '@/lib/i18n';

interface StudyTask {
  id: string;
  title: string;
  category: string;
  duration: number; // minutes
  completed: boolean;
  type: 'quiz' | 'review' | 'flashcard' | 'scenario' | 'exam' | 'procedure';
}

interface DayPlan {
  date: string; // YYYY-MM-DD
  tasks: StudyTask[];
  goalMinutes: number;
  notes: string;
}

type ViewMode = 'week' | 'month';

const STUDY_CATEGORIES = [
  'Airway Management',
  'Cardiac Emergencies',
  'Trauma',
  'Medical Emergencies',
  'Operations',
  'Pediatrics',
  'OB/GYN',
  'Environmental',
  'Patient Assessment',
  'Pharmacology',
];

const TASK_TYPE_ICONS: Record<StudyTask['type'], React.ElementType> = {
  quiz: ClipboardCheck,
  review: BookOpen,
  flashcard: Zap,
  scenario: AlertCircle,
  exam: ListChecks,
  procedure: Target,
};

const TASK_TYPE_COLORS: Record<StudyTask['type'], string> = {
  quiz: 'bg-teal-500',
  review: 'bg-emerald-500',
  flashcard: 'bg-amber-500',
  scenario: 'bg-orange-500',
  exam: 'bg-red-500',
  procedure: 'bg-cyan-500',
};

const TASK_TYPE_LABELS: Record<StudyTask['type'], string> = {
  quiz: 'Quiz',
  review: 'Review',
  flashcard: 'Flashcards',
  scenario: 'Scenario',
  exam: 'Practice Exam',
  procedure: 'Procedure',
};

const PRESET_TEMPLATES: { name: string; tasks: Omit<StudyTask, 'id' | 'completed'>[] }[] = [
  {
    name: 'Daily Review (30 min)',
    tasks: [
      { title: 'Quick Quiz - 10 questions', category: 'Mixed', duration: 10, type: 'quiz' },
      { title: 'Flashcard Review', category: 'Mixed', duration: 10, type: 'flashcard' },
      { title: 'Acronym Review', category: 'Mixed', duration: 10, type: 'review' },
    ],
  },
  {
    name: 'Focused Study (1 hour)',
    tasks: [
      { title: 'Category Quiz - 20 questions', category: 'Cardiac Emergencies', duration: 20, type: 'quiz' },
      { title: 'Scenario Practice', category: 'Trauma', duration: 15, type: 'scenario' },
      { title: 'Procedure Checklist Review', category: 'Airway Management', duration: 10, type: 'procedure' },
      { title: 'Flashcard Session', category: 'Medical Emergencies', duration: 15, type: 'flashcard' },
    ],
  },
  {
    name: 'Intensive Prep (2 hours)',
    tasks: [
      { title: 'Practice Exam - 100 questions', category: 'Mixed', duration: 60, type: 'exam' },
      { title: 'Review Mistakes', category: 'Mixed', duration: 20, type: 'review' },
      { title: 'Scenario Walkthrough', category: 'Trauma', duration: 15, type: 'scenario' },
      { title: 'Flashcard Weak Areas', category: 'Mixed', duration: 15, type: 'flashcard' },
      { title: 'Procedure Simulation', category: 'Airway Management', duration: 10, type: 'procedure' },
    ],
  },
];

function getStorageKey() {
  return 'ems-study-planner';
}

function loadPlans(): Record<string, DayPlan> {
  if (typeof window === 'undefined') return {};
  try {
    const data = localStorage.getItem(getStorageKey());
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
}

function savePlans(plans: Record<string, DayPlan>) {
  try {
    localStorage.setItem(getStorageKey(), JSON.stringify(plans));
  } catch {
    // ignore
  }
}

function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

function getWeekDates(referenceDate: Date): Date[] {
  const start = new Date(referenceDate);
  const day = start.getDay();
  const diff = start.getDate() - day + (day === 0 ? -6 : 1);
  start.setDate(diff);
  const dates: Date[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    dates.push(d);
  }
  return dates;
}

function getMonthDates(year: number, month: number): Date[] {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startDay = firstDay.getDay();
  const startOffset = startDay === 0 ? 6 : startDay - 1;
  const startDate = new Date(firstDay);
  startDate.setDate(firstDay.getDate() - startOffset);
  const dates: Date[] = [];
  const d = new Date(startDate);
  while (d <= lastDay || dates.length < 42) {
    dates.push(new Date(d));
    d.setDate(d.getDate() + 1);
    if (dates.length >= 42) break;
  }
  return dates;
}

const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function StudyPlanner() {
  const { t } = useTranslation();
  const [plans, setPlans] = useState<Record<string, DayPlan>>(loadPlans);
  const [viewMode, setViewMode] = useState<ViewMode>('week');
  const [weekOffset, setWeekOffset] = useState(0);
  const [monthYear, setMonthYear] = useState({ year: new Date().getFullYear(), month: new Date().getMonth() });
  const [selectedDate, setSelectedDate] = useState<string>(formatDate(new Date()));
  const [showTemplatePicker, setShowTemplatePicker] = useState(false);

  const today = formatDate(new Date());

  const currentWeekDates = useMemo(() => {
    const ref = new Date();
    ref.setDate(ref.getDate() + weekOffset * 7);
    return getWeekDates(ref);
  }, [weekOffset]);

  const currentMonthDates = useMemo(() => {
    return getMonthDates(monthYear.year, monthYear.month);
  }, [monthYear]);

  const selectedPlan = useMemo(() => {
    return plans[selectedDate] || { date: selectedDate, tasks: [], goalMinutes: 60, notes: '' };
  }, [plans, selectedDate]);

  const completedMinutes = useMemo(() => {
    return selectedPlan.tasks.filter(t => t.completed).reduce((sum, t) => sum + t.duration, 0);
  }, [selectedPlan]);

  const totalMinutes = useMemo(() => {
    return selectedPlan.tasks.reduce((sum, t) => sum + t.duration, 0);
  }, [selectedPlan]);

  const progressPct = totalMinutes > 0 ? Math.round((completedMinutes / totalMinutes) * 100) : 0;

  const weekStats = useMemo(() => {
    const stats = { totalMinutes: 0, completedMinutes: 0, tasksCompleted: 0, totalTasks: 0, streak: 0 };
    let currentStreak = 0;
    const dates = currentWeekDates.map(d => formatDate(d));
    for (const dateStr of dates) {
      const plan = plans[dateStr];
      if (plan && plan.tasks.length > 0) {
        const done = plan.tasks.filter(t => t.completed).reduce((s, t) => s + t.duration, 0);
        const total = plan.tasks.reduce((s, t) => s + t.duration, 0);
        stats.totalMinutes += total;
        stats.completedMinutes += done;
        stats.totalTasks += plan.tasks.length;
        stats.tasksCompleted += plan.tasks.filter(t => t.completed).length;
        if (dateStr <= today && done >= total * 0.8) {
          currentStreak++;
        }
      }
    }
    stats.streak = currentStreak;
    return stats;
  }, [currentWeekDates, plans, today]);

  const updatePlans = useCallback((newPlans: Record<string, DayPlan>) => {
    setPlans(newPlans);
    savePlans(newPlans);
  }, []);

  const addTask = useCallback((date: string, task: Omit<StudyTask, 'id' | 'completed'>) => {
    const newPlans = { ...plans };
    const plan = newPlans[date] || { date, tasks: [], goalMinutes: 60, notes: '' };
    plan.tasks = [...plan.tasks, { ...task, id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, completed: false }];
    newPlans[date] = plan;
    updatePlans(newPlans);
  }, [plans, updatePlans]);

  const toggleTask = useCallback((date: string, taskId: string) => {
    const newPlans = { ...plans };
    const plan = newPlans[date];
    if (plan) {
      plan.tasks = plan.tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t);
      updatePlans(newPlans);
    }
  }, [plans, updatePlans]);

  const removeTask = useCallback((date: string, taskId: string) => {
    const newPlans = { ...plans };
    const plan = newPlans[date];
    if (plan) {
      plan.tasks = plan.tasks.filter(t => t.id !== taskId);
      if (plan.tasks.length === 0) {
        delete newPlans[date];
      }
      updatePlans(newPlans);
    }
  }, [plans, updatePlans]);

  const applyTemplate = useCallback((template: typeof PRESET_TEMPLATES[0]) => {
    const newPlans = { ...plans };
    const plan = newPlans[selectedDate] || { date: selectedDate, tasks: [], goalMinutes: 60, notes: '' };
    plan.tasks = [
      ...plan.tasks,
      ...template.tasks.map(t => ({
        ...t,
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        completed: false,
      })),
    ];
    plan.goalMinutes = plan.tasks.reduce((s, t) => s + t.duration, 0);
    newPlans[selectedDate] = plan;
    updatePlans(newPlans);
    setShowTemplatePicker(false);
  }, [plans, selectedDate, updatePlans]);

  const navigateWeek = (dir: number) => setWeekOffset(prev => prev + dir);
  const navigateMonth = (dir: number) => {
    setMonthYear(prev => {
      let month = prev.month + dir;
      let year = prev.year;
      if (month < 0) { month = 11; year--; }
      if (month > 11) { month = 0; year++; }
      return { year, month };
    });
  };

  const getDayHasPlan = (dateStr: string) => plans[dateStr] && plans[dateStr].tasks.length > 0;
  const getDayCompletion = (dateStr: string) => {
    const plan = plans[dateStr];
    if (!plan || plan.tasks.length === 0) return 0;
    return plan.tasks.filter(t => t.completed).length / plan.tasks.length;
  };

  const dates = viewMode === 'week' ? currentWeekDates : currentMonthDates;

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-teal-600 via-emerald-600 to-teal-700 p-6 text-white">
        <div className="ems-pattern-overlay absolute inset-0 rounded-2xl" />
        <div className="relative z-10 flex items-center justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <CalendarDays className="h-6 w-6" />
              <h1 className="text-2xl font-bold ems-hero-text">{t.planner.title}</h1>
            </div>
            <p className="text-white/80 text-sm">{t.planner.subtitle}</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-white/20 text-white border-0 gap-1">
              <Flame className="h-3 w-3" />
              {weekStats.streak} day streak
            </Badge>
            <Badge className="bg-white/20 text-white border-0 gap-1">
              <Clock className="h-3 w-3" />
              {weekStats.completedMinutes}/{weekStats.totalMinutes} min
            </Badge>
          </div>
        </div>
        {/* Floating decorative icons */}
        <div className="absolute top-4 right-20 ems-float-icon opacity-10" style={{ animationDelay: '0s' }}>
          <BookOpen className="h-8 w-8 text-white" />
        </div>
        <div className="absolute bottom-3 right-40 ems-float-icon opacity-10" style={{ animationDelay: '2s' }}>
          <Target className="h-6 w-6 text-white" />
        </div>
        <div className="absolute top-8 right-56 ems-float-icon opacity-10" style={{ animationDelay: '4s' }}>
          <ClipboardCheck className="h-7 w-7 text-white" />
        </div>
      </div>

      {/* View Mode Toggle + Navigation */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-1 bg-muted/50 rounded-lg p-1">
          <button
            onClick={() => setViewMode('week')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
              viewMode === 'week'
                ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-white shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {t.planner.weekly}
          </button>
          <button
            onClick={() => setViewMode('month')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
              viewMode === 'month'
                ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-white shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {t.planner.monthly}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" className="h-8 w-8 ems-press-down" onClick={() => viewMode === 'week' ? navigateWeek(-1) : navigateMonth(-1)}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm font-semibold min-w-[140px] text-center">
            {viewMode === 'week'
              ? `${MONTH_NAMES[currentWeekDates[0].getMonth()]} ${currentWeekDates[0].getDate()} - ${currentWeekDates[6].getDate()}, ${currentWeekDates[6].getFullYear()}`
              : `${MONTH_NAMES[monthYear.month]} ${monthYear.year}`
            }
          </span>
          <Button variant="outline" size="icon" className="h-8 w-8 ems-press-down" onClick={() => viewMode === 'week' ? navigateWeek(1) : navigateMonth(1)}>
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" className="text-teal-600" onClick={() => { setWeekOffset(0); setMonthYear({ year: new Date().getFullYear(), month: new Date().getMonth() }); }}>
            {t.planner.today}
          </Button>
        </div>
      </div>

      {/* Calendar Grid */}
      {viewMode === 'week' ? (
        <div className="grid grid-cols-7 gap-2">
          {DAY_NAMES.map(day => (
            <div key={day} className="text-center text-xs font-medium text-muted-foreground py-1">
              {day}
            </div>
          ))}
          {currentWeekDates.map(date => {
            const dateStr = formatDate(date);
            const isToday = dateStr === today;
            const isSelected = dateStr === selectedDate;
            const hasPlan = getDayHasPlan(dateStr);
            const completion = getDayCompletion(dateStr);
            return (
              <button
                key={dateStr}
                onClick={() => setSelectedDate(dateStr)}
                className={`ems-planner-day rounded-xl p-2 text-center transition-all ${
                  isSelected ? 'ems-planner-day-active ring-2 ring-teal-500/40' : ''
                } ${isToday ? 'ems-planner-day-today' : ''} ${hasPlan && completion === 1 ? 'ems-planner-day-completed' : ''}`}
              >
                <div className={`text-lg font-bold ${isToday ? 'text-teal-600 dark:text-teal-400' : ''} ${isSelected ? 'text-teal-700 dark:text-teal-300' : ''}`}>
                  {date.getDate()}
                </div>
                {hasPlan && (
                  <div className="mt-1">
                    <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          completion === 1 ? 'bg-emerald-500' : 'ems-gradient-progress'
                        }`}
                        style={{ width: `${completion * 100}%` }}
                      />
                    </div>
                    {completion === 1 && (
                      <CheckCircle2 className="h-3 w-3 text-emerald-500 mx-auto mt-0.5 ems-check-bounce" />
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-7 gap-1">
          {DAY_NAMES.map(day => (
            <div key={day} className="text-center text-xs font-medium text-muted-foreground py-1">
              {day}
            </div>
          ))}
          {currentMonthDates.map((date, idx) => {
            const dateStr = formatDate(date);
            const isCurrentMonth = date.getMonth() === monthYear.month;
            const isToday = dateStr === today;
            const isSelected = dateStr === selectedDate;
            const hasPlan = getDayHasPlan(dateStr);
            const completion = getDayCompletion(dateStr);
            return (
              <button
                key={idx}
                onClick={() => setSelectedDate(dateStr)}
                className={`ems-planner-day rounded-lg p-1 text-center min-h-[40px] ${
                  !isCurrentMonth ? 'opacity-30' : ''
                } ${isSelected ? 'ems-planner-day-active ring-2 ring-teal-500/40' : ''} ${
                  isToday ? 'ems-planner-day-today' : ''
                } ${hasPlan && completion === 1 ? 'ems-planner-day-completed' : ''}`}
              >
                <div className={`text-sm font-medium ${isToday ? 'text-teal-600 dark:text-teal-400' : ''}`}>
                  {date.getDate()}
                </div>
                {hasPlan && (
                  <div className="mt-0.5 h-1 rounded-full bg-muted overflow-hidden">
                    <div
                      className={`h-full rounded-full ${completion === 1 ? 'bg-emerald-500' : 'bg-teal-500'}`}
                      style={{ width: `${completion * 100}%` }}
                    />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Selected Day Plan */}
      <Card className="ems-card-depth ems-glow-hover">
        <CardHeader className="ems-card-header-gradient pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <CalendarDays className="h-5 w-5 text-teal-600" />
              {selectedDate === today ? t.planner.today : new Date(selectedDate + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
            </CardTitle>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="gap-1 ems-press-down text-xs"
                onClick={() => setShowTemplatePicker(!showTemplatePicker)}
              >
                <Sparkles className="h-3 w-3" />
                {t.planner.templates}
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="gap-1 ems-press-down text-xs"
                onClick={() => {
                  addTask(selectedDate, {
                    title: 'New Study Task',
                    category: STUDY_CATEGORIES[0],
                    duration: 15,
                    type: 'quiz',
                  });
                }}
              >
                <Plus className="h-3 w-3" />
                {t.planner.addTask}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Progress Bar */}
          {totalMinutes > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  {completedMinutes}/{totalMinutes} min completed
                </span>
                <span className="font-semibold ems-stat-gradient text-lg">{progressPct}%</span>
              </div>
              <div className="h-3 rounded-full bg-muted overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    progressPct === 100 ? 'bg-emerald-500' : 'ems-gradient-progress'
                  }`}
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}

          {/* Template Picker */}
          {showTemplatePicker && (
            <div className="grid gap-2 sm:grid-cols-3 animate-ems-slide-up">
              {PRESET_TEMPLATES.map(template => (
                <button
                  key={template.name}
                  onClick={() => applyTemplate(template)}
                  className="p-3 rounded-xl border border-teal-200/50 dark:border-teal-800/30 hover:border-teal-400/60 hover:bg-teal-50/50 dark:hover:bg-teal-900/20 transition-all text-left ems-press-down"
                >
                  <div className="font-medium text-sm">{template.name}</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {template.tasks.reduce((s, t) => s + t.duration, 0)} min • {template.tasks.length} tasks
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Task List */}
          {selectedPlan.tasks.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <CalendarDays className="h-10 w-10 mx-auto mb-3 opacity-30" />
              <p className="text-sm">{t.common.noResults}</p>
              <p className="text-xs mt-1">&nbsp;</p>
            </div>
          ) : (
            <div className="space-y-2 max-h-80 overflow-y-auto custom-scrollbar">
              {selectedPlan.tasks.map((task, idx) => {
                const Icon = TASK_TYPE_ICONS[task.type];
                const colorClass = TASK_TYPE_COLORS[task.type];
                return (
                  <div
                    key={task.id}
                    className={`flex items-center gap-3 p-3 rounded-xl border transition-all ems-slide-in-row ${
                      task.completed
                        ? 'bg-emerald-50/50 dark:bg-emerald-900/10 border-emerald-200/40 dark:border-emerald-800/20'
                        : 'border-border hover:border-teal-300/50 dark:hover:border-teal-700/40'
                    }`}
                    style={{ animationDelay: `${idx * 0.05}s` }}
                  >
                    <button
                      onClick={() => toggleTask(selectedDate, task.id)}
                      className={`flex-shrink-0 ${task.completed ? 'text-emerald-500' : 'text-muted-foreground hover:text-teal-500'}`}
                    >
                      {task.completed ? (
                        <CheckCircle2 className="h-5 w-5 ems-check-bounce" />
                      ) : (
                        <Circle className="h-5 w-5" />
                      )}
                    </button>
                    <div className={`w-1 h-8 rounded-full ${colorClass} flex-shrink-0`} />
                    <div className="flex-1 min-w-0">
                      <div className={`font-medium text-sm ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                        {task.title}
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4">
                          <Icon className="h-2.5 w-2.5 mr-0.5" />
                          {TASK_TYPE_LABELS[task.type]}
                        </Badge>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {task.duration} min
                        </span>
                        <span className="text-xs text-muted-foreground">{task.category}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => removeTask(selectedDate, task.id)}
                      className="text-muted-foreground hover:text-red-500 transition-colors flex-shrink-0"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {/* Weekly Summary */}
          {viewMode === 'week' && weekStats.totalTasks > 0 && (
            <div className="ems-gradient-divider" />
          )}
          {viewMode === 'week' && weekStats.totalTasks > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="text-center p-3 rounded-xl bg-teal-50/50 dark:bg-teal-900/10">
                <div className="text-2xl font-bold ems-stat-gradient">{weekStats.completedMinutes}</div>
                <div className="text-xs text-muted-foreground">Minutes Done</div>
              </div>
              <div className="text-center p-3 rounded-xl bg-emerald-50/50 dark:bg-emerald-900/10">
                <div className="text-2xl font-bold ems-stat-gradient">{weekStats.tasksCompleted}</div>
                <div className="text-xs text-muted-foreground">Tasks Done</div>
              </div>
              <div className="text-center p-3 rounded-xl bg-amber-50/50 dark:bg-amber-900/10">
                <div className="text-2xl font-bold ems-stat-gradient">{weekStats.totalMinutes - weekStats.completedMinutes}</div>
                <div className="text-xs text-muted-foreground">Min Remaining</div>
              </div>
              <div className="text-center p-3 rounded-xl bg-orange-50/50 dark:bg-orange-900/10">
                <div className="text-2xl font-bold ems-stat-gradient">
                  {weekStats.totalMinutes > 0 ? Math.round((weekStats.completedMinutes / weekStats.totalMinutes) * 100) : 0}%
                </div>
                <div className="text-xs text-muted-foreground">Completion</div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Add Presets */}
      <Card className="ems-card-depth">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Zap className="h-4 w-4 text-amber-500" />
            Quick Add Tasks
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {[
              { title: '10-Question Quiz', category: 'Mixed', duration: 10, type: 'quiz' as const },
              { title: 'Flashcard Session', category: 'Mixed', duration: 10, type: 'flashcard' as const },
              { title: 'Scenario Practice', category: 'Trauma', duration: 15, type: 'scenario' as const },
              { title: 'Procedure Review', category: 'Airway Management', duration: 10, type: 'procedure' as const },
              { title: 'Acronym Review', category: 'Mixed', duration: 10, type: 'review' as const },
              { title: 'Practice Exam', category: 'Mixed', duration: 60, type: 'exam' as const },
            ].map(preset => {
              const Icon = TASK_TYPE_ICONS[preset.type];
              return (
                <button
                  key={preset.title}
                  onClick={() => addTask(selectedDate, preset)}
                  className="flex items-center gap-2 p-2.5 rounded-xl border border-dashed border-teal-300/40 dark:border-teal-700/30 hover:border-teal-400/70 hover:bg-teal-50/50 dark:hover:bg-teal-900/20 transition-all ems-press-down text-left"
                >
                  <div className={`p-1.5 rounded-lg ${TASK_TYPE_COLORS[preset.type]} text-white`}>
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-medium">{preset.title}</div>
                    <div className="text-[10px] text-muted-foreground">{preset.duration} min</div>
                  </div>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
