import { describe, it, expect } from 'vitest';
import { DEFAULT_DURATIONS } from '../constants/modes';
import { THEMES } from '../constants/themes';
import { MODES_UI } from '../constants/modes';

describe('DEFAULT_DURATIONS', () => {
  it('has correct default values', () => {
    expect(DEFAULT_DURATIONS.focus).toBe(25);
    expect(DEFAULT_DURATIONS.shortBreak).toBe(5);
    expect(DEFAULT_DURATIONS.longBreak).toBe(15);
    expect(DEFAULT_DURATIONS.custom).toBe(45);
  });
});

describe('MODES_UI', () => {
  it('contains all four modes', () => {
    expect(Object.keys(MODES_UI)).toHaveLength(4);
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
});

describe('THEMES', () => {
  it('contains exactly 22 themes', () => {
    expect(Object.keys(THEMES)).toHaveLength(22);
  });

  it('all themes have id, label, desc and icon', () => {
    for (const theme of Object.values(THEMES)) {
      expect(theme.id).toBeTruthy();
      expect(theme.label).toBeTruthy();
      expect(theme.desc).toBeTruthy();
      expect(theme.icon).toBeTruthy();
    }
  });
});

describe('formatTime', () => {
  const formatTime = (s: number) =>
    `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  it('formats 25 minutes correctly', () => {
    expect(formatTime(25 * 60)).toBe('25:00');
  });

  it('formats 0 seconds correctly', () => {
    expect(formatTime(0)).toBe('00:00');
  });

  it('formats 90 seconds correctly', () => {
    expect(formatTime(90)).toBe('01:30');
  });

  it('pads single-digit minutes', () => {
    expect(formatTime(5 * 60)).toBe('05:00');
  });
});
