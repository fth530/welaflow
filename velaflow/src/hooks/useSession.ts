import { useState, useCallback } from 'react';
import type { SessionEntry, Task, DayStats } from '../types';

const todayStr = () => new Date().toISOString().slice(0, 10);

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch { return fallback; }
}

function save<T>(key: string, val: T): void {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* quota */ }
}

export function useSession() {
  const [history, setHistory] = useState<SessionEntry[]>(() => load('vela_history', []));
  const [tasks, setTasks] = useState<Task[]>(() => load('vela_tasks', []));
  const [activeTaskId, setActiveTaskIdState] = useState<string | null>(() =>
    localStorage.getItem('vela_active_task') || null
  );

  const today = todayStr();
  const todaySessions = history.filter(s => s.date === today && s.mode === 'focus');
  const todayCount = todaySessions.length;
  const todayMinutes = todaySessions.reduce((sum, s) => sum + s.durationMinutes, 0);

  const streak = (() => {
    const focusDays = new Set(history.filter(s => s.mode === 'focus').map(s => s.date));
    let count = 0;
    const d = new Date();
    while (true) {
      const ds = d.toISOString().slice(0, 10);
      if (focusDays.has(ds)) { count++; d.setDate(d.getDate() - 1); }
      else break;
    }
    return count;
  })();

  const weeklyData: DayStats[] = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const ds = d.toISOString().slice(0, 10);
    const sessions = history.filter(s => s.date === ds && s.mode === 'focus');
    return {
      date: ds,
      dayLabel: d.toLocaleDateString('tr', { weekday: 'short' }),
      count: sessions.length,
      minutes: sessions.reduce((sum, s) => sum + s.durationMinutes, 0),
    };
  });

  const activeTask = tasks.find(t => t.id === activeTaskId) ?? null;

  const addSession = useCallback((mode: string, durationMinutes: number, taskText?: string) => {
    const entry: SessionEntry = {
      id: crypto.randomUUID(),
      date: todayStr(),
      mode,
      durationMinutes,
      completedAt: Date.now(),
      taskText,
    };
    setHistory(prev => {
      const next = [entry, ...prev].slice(0, 500);
      save('vela_history', next);
      return next;
    });
    if (mode === 'focus') {
      setTasks(prev => {
        const activeId = localStorage.getItem('vela_active_task');
        if (!activeId) return prev;
        const next = prev.map(t =>
          t.id === activeId ? { ...t, pomodorosDone: t.pomodorosDone + 1 } : t
        );
        save('vela_tasks', next);
        return next;
      });
    }
  }, []);

  const setActiveTask = useCallback((id: string | null) => {
    setActiveTaskIdState(id);
    if (id) localStorage.setItem('vela_active_task', id);
    else localStorage.removeItem('vela_active_task');
  }, []);

  const addTask = useCallback((text: string, goal = 4) => {
    const task: Task = {
      id: crypto.randomUUID(),
      text: text.trim(),
      pomodoroGoal: goal,
      pomodorosDone: 0,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks(prev => {
      const next = [task, ...prev];
      save('vela_tasks', next);
      return next;
    });
    return task.id;
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks(prev => {
      const next = prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
      save('vela_tasks', next);
      return next;
    });
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => {
      const next = prev.filter(t => t.id !== id);
      save('vela_tasks', next);
      return next;
    });
    setActiveTaskIdState(prev => { if (prev === id) localStorage.removeItem('vela_active_task'); return prev === id ? null : prev; });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    save('vela_history', []);
  }, []);

  return {
    history, tasks, activeTask, activeTaskId,
    todayCount, todayMinutes, streak, weeklyData,
    addSession, setActiveTask,
    addTask, toggleTask, deleteTask, clearHistory,
  };
}
