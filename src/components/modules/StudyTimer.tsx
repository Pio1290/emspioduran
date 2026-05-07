'use client';

import { useReducer, useState, useEffect, useCallback, useSyncExternalStore } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Timer,
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  Coffee,
  Brain,
  Clock,
  Flame,
  Calendar,
  Trophy,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { useTranslation } from '@/lib/i18n';

type TimerPhase = 'idle' | 'focusing' | 'short_break' | 'long_break' | 'paused';

interface TimerSession {
  id: string;
  type: 'focus' | 'short_break' | 'long_break';
  durationMinutes: number;
  completedAt: number;
}

interface TimerStats {
  totalFocusSessions: number;
  totalFocusMinutes: number;
  todayFocusMinutes: number;
  todayFocusSessions: number;
  weeklyFocusMinutes: number;
  sessions: TimerSession[];
}

const STORAGE_KEY = 'ems-study-timer';

const DEFAULT_SETTINGS = {
  focusMinutes: 25,
  shortBreakMinutes: 5,
  longBreakMinutes: 15,
  sessionsBeforeLongBreak: 4,
  targetSessions: 8,
};

const EMPTY_STATS: TimerStats = {
  totalFocusSessions: 0, totalFocusMinutes: 0, todayFocusMinutes: 0, todayFocusSessions: 0, weeklyFocusMinutes: 0, sessions: [],
};

function loadStats(): TimerStats {
  if (typeof window === 'undefined') return EMPTY_STATS;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return EMPTY_STATS;
    const data = JSON.parse(stored) as TimerStats;
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay()).getTime();
    let todayFocusMinutes = 0;
    let todayFocusSessions = 0;
    let weeklyFocusMinutes = 0;
    for (const s of data.sessions) {
      if (s.type === 'focus' && s.completedAt >= todayStart) {
        todayFocusMinutes += s.durationMinutes;
        todayFocusSessions++;
      }
      if (s.type === 'focus' && s.completedAt >= weekStart) {
        weeklyFocusMinutes += s.durationMinutes;
      }
    }
    return { ...data, todayFocusMinutes, todayFocusSessions, weeklyFocusMinutes };
  } catch {
    return EMPTY_STATS;
  }
}

function recalcStats(sessions: TimerSession[]): TimerStats {
  const totalFocusSessions = sessions.filter((s) => s.type === 'focus').length;
  const totalFocusMinutes = sessions.filter((s) => s.type === 'focus').reduce((a, s) => a + s.durationMinutes, 0);
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay()).getTime();
  let todayFocusMinutes = 0;
  let todayFocusSessions = 0;
  let weeklyFocusMinutes = 0;
  for (const s of sessions) {
    if (s.type === 'focus' && s.completedAt >= todayStart) {
      todayFocusMinutes += s.durationMinutes;
      todayFocusSessions++;
    }
    if (s.type === 'focus' && s.completedAt >= weekStart) {
      weeklyFocusMinutes += s.durationMinutes;
    }
  }
  return { totalFocusSessions, totalFocusMinutes, todayFocusMinutes, todayFocusSessions, weeklyFocusMinutes, sessions };
}

function playBeep() {
  try {
    if (typeof window === 'undefined') return;
    const ctx = new AudioContext();
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    gain.gain.value = 0.3;
    oscillator.start();
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.setValueAtTime(0, ctx.currentTime + 0.15);
    gain.gain.setValueAtTime(0.3, ctx.currentTime + 0.25);
    gain.gain.setValueAtTime(0, ctx.currentTime + 0.4);
    gain.gain.setValueAtTime(0.3, ctx.currentTime + 0.5);
    gain.gain.setValueAtTime(0, ctx.currentTime + 0.65);
    oscillator.stop(ctx.currentTime + 0.8);
  } catch {
    // Audio not available
  }
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

// Reducer for timer state management
interface TimerCore {
  phase: TimerPhase;
  timeRemaining: number;
  totalTime: number;
  completedFocusSessions: number;
  stats: TimerStats;
}

type TimerAction =
  | { type: 'START_FOCUS' }
  | { type: 'PAUSE' }
  | { type: 'RESUME' }
  | { type: 'RESET' }
  | { type: 'TICK' }
  | { type: 'TIMER_COMPLETE' }
  | { type: 'SKIP_BREAK' }
  | { type: 'END_EARLY' };

function timerReducer(state: TimerCore, action: TimerAction): TimerCore {
  switch (action.type) {
    case 'START_FOCUS':
      return {
        ...state,
        phase: 'focusing',
        timeRemaining: DEFAULT_SETTINGS.focusMinutes * 60,
        totalTime: DEFAULT_SETTINGS.focusMinutes * 60,
      };
    case 'PAUSE':
      return { ...state, phase: 'paused' };
    case 'RESUME':
      return { ...state, phase: 'focusing' };
    case 'RESET':
      return {
        ...state,
        phase: 'idle',
        timeRemaining: DEFAULT_SETTINGS.focusMinutes * 60,
        totalTime: DEFAULT_SETTINGS.focusMinutes * 60,
        completedFocusSessions: 0,
      };
    case 'TICK': {
      if (state.phase === 'idle' || state.phase === 'paused') return state;
      const newTime = Math.max(0, state.timeRemaining - 1);
      return { ...state, timeRemaining: newTime };
    }
    case 'TIMER_COMPLETE': {
      if (state.timeRemaining > 0) return state;
      const durationMinutes = Math.round(state.totalTime / 60);

      if (state.phase === 'focusing') {
        const newCompleted = state.completedFocusSessions + 1;
        const session: TimerSession = { id: `ts-${Date.now()}`, type: 'focus', durationMinutes, completedAt: Date.now() };
        const newSessions = [session, ...state.stats.sessions].slice(0, 100);
        const newStats = recalcStats(newSessions);
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(newStats)); } catch { /* ignore */ }

        if (newCompleted % DEFAULT_SETTINGS.sessionsBeforeLongBreak === 0) {
          return { ...state, phase: 'long_break', timeRemaining: DEFAULT_SETTINGS.longBreakMinutes * 60, totalTime: DEFAULT_SETTINGS.longBreakMinutes * 60, completedFocusSessions: newCompleted, stats: newStats };
        }
        return { ...state, phase: 'short_break', timeRemaining: DEFAULT_SETTINGS.shortBreakMinutes * 60, totalTime: DEFAULT_SETTINGS.shortBreakMinutes * 60, completedFocusSessions: newCompleted, stats: newStats };
      }

      if (state.phase === 'short_break' || state.phase === 'long_break') {
        const breakType: 'short_break' | 'long_break' = state.phase === 'short_break' ? 'short_break' : 'long_break';
        const session: TimerSession = { id: `ts-${Date.now()}`, type: breakType, durationMinutes, completedAt: Date.now() };
        const newSessions = [session, ...state.stats.sessions].slice(0, 100);
        const newStats = recalcStats(newSessions);
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(newStats)); } catch { /* ignore */ }
        return { ...state, phase: 'focusing', timeRemaining: DEFAULT_SETTINGS.focusMinutes * 60, totalTime: DEFAULT_SETTINGS.focusMinutes * 60, stats: newStats };
      }

      return state;
    }
    case 'SKIP_BREAK':
      if (state.phase === 'short_break' || state.phase === 'long_break') {
        return { ...state, phase: 'focusing', timeRemaining: DEFAULT_SETTINGS.focusMinutes * 60, totalTime: DEFAULT_SETTINGS.focusMinutes * 60 };
      }
      return state;
    case 'END_EARLY': {
      if (state.phase !== 'focusing') return state;
      const elapsedMinutes = Math.round((state.totalTime - state.timeRemaining) / 60);
      const newCompleted = state.completedFocusSessions + 1;

      let newStats = state.stats;
      if (elapsedMinutes > 0) {
        const session: TimerSession = { id: `ts-${Date.now()}`, type: 'focus', durationMinutes: elapsedMinutes, completedAt: Date.now() };
        const newSessions = [session, ...state.stats.sessions].slice(0, 100);
        newStats = recalcStats(newSessions);
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(newStats)); } catch { /* ignore */ }
      }

      if (newCompleted % DEFAULT_SETTINGS.sessionsBeforeLongBreak === 0) {
        return { ...state, phase: 'long_break', timeRemaining: DEFAULT_SETTINGS.longBreakMinutes * 60, totalTime: DEFAULT_SETTINGS.longBreakMinutes * 60, completedFocusSessions: newCompleted, stats: newStats };
      }
      return { ...state, phase: 'short_break', timeRemaining: DEFAULT_SETTINGS.shortBreakMinutes * 60, totalTime: DEFAULT_SETTINGS.shortBreakMinutes * 60, completedFocusSessions: newCompleted, stats: newStats };
    }
    default:
      return state;
  }
}

const emptySubscribe = () => () => {};
function useMounted() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

export function StudyTimer() {
  const mounted = useMounted();
  const { t } = useTranslation();

  const [core, dispatch] = useReducer(timerReducer, {
    phase: 'idle' as TimerPhase,
    timeRemaining: DEFAULT_SETTINGS.focusMinutes * 60,
    totalTime: DEFAULT_SETTINGS.focusMinutes * 60,
    completedFocusSessions: 0,
    stats: (() => {
      if (typeof window === 'undefined') return EMPTY_STATS;
      return loadStats();
    })(),
  });

  const [showHistory, setShowHistory] = useState(false);

  const { phase, timeRemaining, totalTime, completedFocusSessions, stats } = core;

  // Interval management - dispatch TICK every second when active
  useEffect(() => {
    if (phase === 'idle' || phase === 'paused') return;

    const id = setInterval(() => {
      dispatch({ type: 'TICK' });
    }, 1000);

    return () => clearInterval(id);
  }, [phase]);

  // Detect timer completion
  useEffect(() => {
    if (timeRemaining === 0 && phase !== 'idle' && phase !== 'paused') {
      playBeep();
      dispatch({ type: 'TIMER_COMPLETE' });
    }
  }, [timeRemaining, phase]);

  const handleStartPause = useCallback(() => {
    if (phase === 'idle') {
      dispatch({ type: 'START_FOCUS' });
    } else if (phase === 'paused') {
      dispatch({ type: 'RESUME' });
    } else {
      dispatch({ type: 'PAUSE' });
    }
  }, [phase]);

  const handleReset = useCallback(() => {
    dispatch({ type: 'RESET' });
  }, []);

  const handleSkip = useCallback(() => {
    dispatch({ type: 'SKIP_BREAK' });
  }, []);

  const handleEndEarly = useCallback(() => {
    dispatch({ type: 'END_EARLY' });
  }, []);

  const progress = totalTime > 0 ? ((totalTime - timeRemaining) / totalTime) * 100 : 0;
  const circumference = 2 * Math.PI * 90;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const getStateLabel = () => {
    switch (phase) {
      case 'focusing': return t.timer.focus;
      case 'short_break': return t.timer.shortBreak;
      case 'long_break': return t.timer.longBreak;
      case 'paused': return t.timer.pause;
      default: return t.timer.start;
    }
  };

  const getStateColor = () => {
    switch (phase) {
      case 'focusing': return 'text-teal-600 dark:text-teal-400';
      case 'short_break': return 'text-amber-600 dark:text-amber-400';
      case 'long_break': return 'text-emerald-600 dark:text-emerald-400';
      case 'paused': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  const getRingGradient = () => {
    switch (phase) {
      case 'focusing': return 'url(#focusGradient)';
      case 'short_break': return 'url(#breakGradient)';
      case 'long_break': return 'url(#longBreakGradient)';
      default: return 'url(#idleGradient)';
    }
  };

  const last5Sessions = stats.sessions.slice(0, 5);
  const sessionDots = Array.from({ length: DEFAULT_SETTINGS.targetSessions }, (_, i) => i < completedFocusSessions);

  if (!mounted) return null;

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-teal-600 to-emerald-700 shadow-lg shadow-teal-500/30">
          <Timer className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-emerald-700 bg-clip-text text-transparent">
          {t.timer.title}
        </h1>
        <p className="text-muted-foreground text-sm">
          {t.timer.subtitle}
        </p>
      </div>

      {/* Session Counter */}
      <Card className="border-teal-200/50 dark:border-teal-800/50">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-muted-foreground">
              Session {completedFocusSessions + (phase === 'focusing' || phase === 'paused' ? 1 : 0)} of {DEFAULT_SETTINGS.targetSessions}
            </span>
            <Badge variant="outline" className="text-xs">
              {DEFAULT_SETTINGS.focusMinutes}m focus / {DEFAULT_SETTINGS.shortBreakMinutes}m break
            </Badge>
          </div>
          <div className="flex items-center gap-1.5 justify-center">
            {sessionDots.map((filled, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  filled
                    ? 'bg-gradient-to-r from-teal-500 to-emerald-500 shadow-sm shadow-teal-500/30'
                    : i === completedFocusSessions && (phase === 'focusing' || phase === 'paused')
                    ? 'bg-teal-300 dark:bg-teal-600 animate-ems-timer-pulse'
                    : 'bg-muted-foreground/20'
                }`}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Circular Timer Display */}
      <Card className="border-teal-200/50 dark:border-teal-800/50 ems-card-hover-lift">
        <CardContent className="p-6 flex flex-col items-center">
          <div className="relative w-56 h-56 sm:w-64 sm:h-64">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
              <defs>
                <linearGradient id="focusGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0d9488" />
                  <stop offset="100%" stopColor="#047857" />
                </linearGradient>
                <linearGradient id="breakGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#d97706" />
                </linearGradient>
                <linearGradient id="longBreakGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#059669" />
                  <stop offset="100%" stopColor="#047857" />
                </linearGradient>
                <linearGradient id="idleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#9ca3af" />
                  <stop offset="100%" stopColor="#6b7280" />
                </linearGradient>
              </defs>
              <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="8" className="text-muted-foreground/10" />
              <circle cx="100" cy="100" r="90" fill="none" stroke={getRingGradient()} strokeWidth="8" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} className="transition-all duration-1000 ease-linear" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-4xl sm:text-5xl font-bold font-mono tracking-tight ${getStateColor()}`}>
                {formatTime(timeRemaining)}
              </span>
              <span className={`text-sm font-medium mt-1 ${getStateColor()}`}>
                {getStateLabel()}
              </span>
            </div>
          </div>

          {/* Control Buttons */}
          <div className="flex items-center gap-3 mt-6">
            <Button
              onClick={handleStartPause}
              className={`gap-2 shadow-lg transition-all duration-200 btn-ripple ${
                phase === 'idle'
                  ? 'bg-gradient-to-r from-teal-600 to-emerald-700 hover:from-teal-700 hover:to-emerald-800 text-white shadow-teal-500/25'
                  : phase === 'paused'
                  ? 'bg-gradient-to-r from-teal-600 to-emerald-700 hover:from-teal-700 hover:to-emerald-800 text-white shadow-teal-500/25'
                  : 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-amber-500/25'
              }`}
            >
              {phase === 'idle' ? (
                <><Play className="h-4 w-4" /> {t.timer.start}</>
              ) : phase === 'paused' ? (
                <><Play className="h-4 w-4" /> {t.timer.focus}</>
              ) : (
                <><Pause className="h-4 w-4" /> {t.timer.pause}</>
              )}
            </Button>

            <Button variant="outline" size="icon" onClick={handleReset} className="border-teal-300 dark:border-teal-700 hover:bg-teal-50 dark:hover:bg-teal-900/20">
              <RotateCcw className="h-4 w-4" />
            </Button>

            {(phase === 'short_break' || phase === 'long_break') && (
              <Button variant="outline" onClick={handleSkip} className="gap-2 border-amber-300 dark:border-amber-700 text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/20">
                <SkipForward className="h-4 w-4" /> {t.timer.shortBreak}
              </Button>
            )}

            {phase === 'focusing' && (
              <Button variant="outline" onClick={handleEndEarly} className="gap-2 border-rose-300 dark:border-rose-700 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20">
                <Coffee className="h-4 w-4" /> {t.timer.reset}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="border-teal-200/50 dark:border-teal-800/50">
          <CardContent className="p-3 text-center">
            <Flame className="h-5 w-5 mx-auto text-orange-500 mb-1" />
            <p className="text-lg font-bold">{stats.todayFocusSessions}</p>
            <p className="text-xs text-muted-foreground">{t.timer.sessions}</p>
          </CardContent>
        </Card>
        <Card className="border-teal-200/50 dark:border-teal-800/50">
          <CardContent className="p-3 text-center">
            <Clock className="h-5 w-5 mx-auto text-teal-500 mb-1" />
            <p className="text-lg font-bold">{stats.todayFocusMinutes}m</p>
            <p className="text-xs text-muted-foreground">{t.timer.focus}</p>
          </CardContent>
        </Card>
        <Card className="border-teal-200/50 dark:border-teal-800/50">
          <CardContent className="p-3 text-center">
            <Calendar className="h-5 w-5 mx-auto text-emerald-500 mb-1" />
            <p className="text-lg font-bold">{stats.weeklyFocusMinutes}m</p>
            <p className="text-xs text-muted-foreground">{t.timer.shortBreak}</p>
          </CardContent>
        </Card>
      </div>

      {/* Lifetime Stats */}
      <Card className="border-teal-200/50 dark:border-teal-800/50">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Trophy className="h-5 w-5 text-amber-500" />
            <span className="font-semibold text-sm">{t.timer.sessions}</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="text-center p-2 rounded-lg bg-teal-50 dark:bg-teal-900/10">
              <p className="text-xl font-bold text-teal-700 dark:text-teal-400">{stats.totalFocusSessions}</p>
              <p className="text-xs text-muted-foreground">{t.timer.sessions}</p>
            </div>
            <div className="text-center p-2 rounded-lg bg-emerald-50 dark:bg-emerald-900/10">
              <p className="text-xl font-bold text-emerald-700 dark:text-emerald-400">{Math.round(stats.totalFocusMinutes / 60)}h {stats.totalFocusMinutes % 60}m</p>
              <p className="text-xs text-muted-foreground">{t.timer.focus}</p>
            </div>
          </div>
          {stats.totalFocusSessions > 0 && (
            <div className="mt-3">
              <div className="flex justify-between text-xs text-muted-foreground mb-1">
                <span>Avg per session</span>
                <span>{Math.round(stats.totalFocusMinutes / stats.totalFocusSessions)} min</span>
              </div>
              <Progress value={Math.min(100, (stats.totalFocusMinutes / stats.totalFocusSessions) / DEFAULT_SETTINGS.focusMinutes * 100)} className="h-2" />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Session History */}
      <Card className="border-teal-200/50 dark:border-teal-800/50">
        <CardContent className="p-4">
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="flex items-center justify-between w-full"
          >
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-teal-500" />
              <span className="font-semibold text-sm">Recent Sessions</span>
              <Badge variant="outline" className="text-xs">{stats.sessions.length}</Badge>
            </div>
            {showHistory ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>

          {showHistory && (
            <div className="mt-3 space-y-2 max-h-64 overflow-y-auto custom-scrollbar">
              {last5Sessions.length === 0 ? (
                <div className="text-center py-4 text-muted-foreground text-sm">
                  <Timer className="h-8 w-8 mx-auto mb-2 opacity-30" />
                  No sessions yet. Start your first focus session!
                </div>
              ) : (
                last5Sessions.map((session) => (
                  <div key={session.id} className="flex items-center gap-3 p-2 rounded-lg bg-muted/30">
                    <div className={`p-1.5 rounded-lg ${
                      session.type === 'focus' ? 'bg-teal-100 dark:bg-teal-900/30'
                        : session.type === 'short_break' ? 'bg-amber-100 dark:bg-amber-900/30'
                        : 'bg-emerald-100 dark:bg-emerald-900/30'
                    }`}>
                      {session.type === 'focus' ? (
                        <Brain className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                      ) : (
                        <Coffee className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">
                        {session.type === 'focus' ? 'Focus' : session.type === 'short_break' ? 'Short Break' : 'Long Break'}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(session.completedAt).toLocaleDateString()} {new Date(session.completedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                    <Badge variant="outline" className="text-xs flex-shrink-0">
                      {session.durationMinutes}m
                    </Badge>
                  </div>
                ))
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
