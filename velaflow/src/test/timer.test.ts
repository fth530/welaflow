import { describe, it, expect, beforeEach, vi } from 'vitest';
import { DEFAULT_DURATIONS } from '../constants/modes';
import { THEMES } from '../constants/themes';
import { MODES_UI } from '../constants/modes';

// ─── Constants ────────────────────────────────────────────────────────────────

describe('DEFAULT_DURATIONS', () => {
  it('has correct default values', () => {
    expect(DEFAULT_DURATIONS.focus).toBe(25);
    expect(DEFAULT_DURATIONS.shortBreak).toBe(5);
    expect(DEFAULT_DURATIONS.longBreak).toBe(15);
    expect(DEFAULT_DURATIONS.custom).toBe(45);
  });

  it('all values are positive integers', () => {
    for (const v of Object.values(DEFAULT_DURATIONS)) {
      expect(v).toBeGreaterThan(0);
      expect(Number.isInteger(v)).toBe(true);
    }
  });
});

describe('MODES_UI', () => {
  it('contains exactly four modes', () => {
    expect(Object.keys(MODES_UI)).toHaveLength(4);
  });

  it('each mode has correct id', () => {
    expect(MODES_UI.focus.id).toBe('focus');
    expect(MODES_UI.shortBreak.id).toBe('shortBreak');
    expect(MODES_UI.longBreak.id).toBe('longBreak');
    expect(MODES_UI.custom.id).toBe('custom');
  });

  it('all modes have required color fields', () => {
    for (const mode of Object.values(MODES_UI)) {
      expect(mode.ringColor).toBeTruthy();
      expect(mode.particleColor).toBeTruthy();
      expect(mode.shadow).toBeTruthy();
    }
  });

  it('ring colors are valid hex strings', () => {
    const hexRe = /^#[0-9a-fA-F]{6}$/;
    for (const mode of Object.values(MODES_UI)) {
      expect(mode.ringColor).toMatch(hexRe);
    }
  });
});

describe('THEMES', () => {
  it('contains at least 22 themes', () => {
    expect(Object.keys(THEMES).length).toBeGreaterThanOrEqual(22);
  });

  it('all themes have id, label, desc and icon', () => {
    for (const theme of Object.values(THEMES)) {
      expect(theme.id).toBeTruthy();
      expect(theme.label).toBeTruthy();
      expect(theme.desc).toBeTruthy();
      expect(theme.icon).toBeTruthy();
    }
  });

  it('theme ids are unique', () => {
    const ids = Object.values(THEMES).map(t => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

// ─── formatTime utility ───────────────────────────────────────────────────────

describe('formatTime', () => {
  const fmt = (s: number) =>
    `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  it('formats 25 minutes', () => expect(fmt(25 * 60)).toBe('25:00'));
  it('formats 0 seconds',   () => expect(fmt(0)).toBe('00:00'));
  it('formats 90 seconds',  () => expect(fmt(90)).toBe('01:30'));
  it('pads single-digit minutes', () => expect(fmt(5 * 60)).toBe('05:00'));
  it('formats max 99 minutes',    () => expect(fmt(99 * 60)).toBe('99:00'));
  it('formats 1 second',  () => expect(fmt(1)).toBe('00:01'));
});

// ─── Session / streak logic ───────────────────────────────────────────────────

describe('streak calculation', () => {
  const todayStr = () => new Date().toISOString().slice(0, 10);
  const dayOffset = (n: number) => {
    const d = new Date(); d.setDate(d.getDate() - n);
    return d.toISOString().slice(0, 10);
  };

  function calcStreak(focusDays: string[]): number {
    const set = new Set(focusDays);
    let count = 0;
    const d = new Date();
    while (true) {
      const ds = d.toISOString().slice(0, 10);
      if (set.has(ds)) { count++; d.setDate(d.getDate() - 1); }
      else break;
    }
    return count;
  }

  it('returns 0 with no sessions', () => {
    expect(calcStreak([])).toBe(0);
  });

  it('returns 1 for today only', () => {
    expect(calcStreak([todayStr()])).toBe(1);
  });

  it('returns 0 if only yesterday (gap today)', () => {
    expect(calcStreak([dayOffset(1)])).toBe(0);
  });

  it('counts consecutive days correctly', () => {
    expect(calcStreak([todayStr(), dayOffset(1), dayOffset(2)])).toBe(3);
  });

  it('stops at a gap', () => {
    // today + 2 days ago (day 1 missing)
    expect(calcStreak([todayStr(), dayOffset(2)])).toBe(1);
  });

  it('ignores duplicates', () => {
    expect(calcStreak([todayStr(), todayStr(), dayOffset(1)])).toBe(2);
  });
});

// ─── Timer cycle logic ────────────────────────────────────────────────────────

describe('pomodoro auto-cycle', () => {
  const CYCLING = ['focus', 'shortBreak', 'longBreak'];

  function nextMode(completedMode: string, cyclePos: number): { mode: string; newPos: number } {
    if (!CYCLING.includes(completedMode)) return { mode: completedMode, newPos: cyclePos };
    if (completedMode === 'focus') {
      const newPos = (cyclePos + 1) % 4;
      return { mode: newPos === 0 ? 'longBreak' : 'shortBreak', newPos };
    }
    return { mode: 'focus', newPos: cyclePos };
  }

  it('focus → shortBreak for cycles 1,2,3', () => {
    expect(nextMode('focus', 0).mode).toBe('shortBreak');
    expect(nextMode('focus', 1).mode).toBe('shortBreak');
    expect(nextMode('focus', 2).mode).toBe('shortBreak');
  });

  it('focus cycle 3 → longBreak (position wraps to 0)', () => {
    expect(nextMode('focus', 3).mode).toBe('longBreak');
    expect(nextMode('focus', 3).newPos).toBe(0);
  });

  it('shortBreak → focus', () => {
    expect(nextMode('shortBreak', 1).mode).toBe('focus');
  });

  it('longBreak → focus', () => {
    expect(nextMode('longBreak', 0).mode).toBe('focus');
  });

  it('custom mode does not cycle', () => {
    expect(nextMode('custom', 0).mode).toBe('custom');
  });

  it('full 4-session cycle ends in longBreak', () => {
    let pos = 0;
    let mode = 'focus';
    const modes: string[] = [];
    for (let i = 0; i < 8; i++) {
      const result = nextMode(mode, pos);
      mode = result.mode; pos = result.newPos;
      modes.push(mode);
    }
    // focus×4 → [sb, focus, sb, focus, sb, focus, lb, focus]
    expect(modes[0]).toBe('shortBreak');
    expect(modes[2]).toBe('shortBreak');
    expect(modes[4]).toBe('shortBreak');
    expect(modes[6]).toBe('longBreak');
  });
});

// ─── localStorage helpers ─────────────────────────────────────────────────────

describe('localStorage helpers', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  function load<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch { return fallback; }
  }

  function save<T>(key: string, val: T): void {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* quota */ }
  }

  it('returns fallback when key missing', () => {
    expect(load('missing', 42)).toBe(42);
  });

  it('round-trips arrays correctly', () => {
    save('arr', [1, 2, 3]);
    expect(load('arr', [])).toEqual([1, 2, 3]);
  });

  it('round-trips objects correctly', () => {
    const obj = { focus: 25, shortBreak: 5 };
    save('durations', obj);
    expect(load('durations', {})).toEqual(obj);
  });

  it('returns fallback on corrupt JSON', () => {
    localStorage.setItem('bad', '{invalid json}');
    expect(load('bad', 'default')).toBe('default');
  });

  it('handles missing key with null check', () => {
    expect(load('nonexistent', null)).toBeNull();
  });
});

// ─── Duration validation ──────────────────────────────────────────────────────

describe('duration change validation', () => {
  function isValidDuration(value: string): boolean {
    const mins = parseInt(value, 10);
    return !isNaN(mins) && mins >= 1 && mins <= 120;
  }

  it('accepts valid range', () => {
    expect(isValidDuration('1')).toBe(true);
    expect(isValidDuration('25')).toBe(true);
    expect(isValidDuration('120')).toBe(true);
  });

  it('rejects 0 and negatives', () => {
    expect(isValidDuration('0')).toBe(false);
    expect(isValidDuration('-5')).toBe(false);
  });

  it('rejects above 120', () => {
    expect(isValidDuration('121')).toBe(false);
  });

  it('rejects non-numeric', () => {
    expect(isValidDuration('abc')).toBe(false);
    expect(isValidDuration('')).toBe(false);
  });
});
