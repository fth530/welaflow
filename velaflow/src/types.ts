export interface ModeData {
  id: string;
  label: string;
  color: string;
  baseBg: string;
  textColor: string;
  shadow: string;
  glow1: string;
  glow2: string;
  flame: string;
  flameCore: string;
  particleColor: string;
  ringColor: string;
}

export interface ThemeConfig {
  id: string;
  label: string;
  desc: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

export interface ThemeProps {
  modeData: ModeData;
  smoothProgress: number;
  fractalTime: number;
  isActive: boolean;
  timeLeft: number;
  isCmp: boolean;
  formatTime: (s: number) => string;
}

export interface TimerState {
  durations: Record<string, number>;
  currentMode: string;
  currentTheme: string;
  timeLeft: number;
  isActive: boolean;
  isSettingsOpen: boolean;
  currentTime: Date;
}

export interface SessionEntry {
  id: string;
  date: string;
  mode: string;
  durationMinutes: number;
  completedAt: number;
  taskText?: string;
}

export interface Task {
  id: string;
  text: string;
  pomodoroGoal: number;
  pomodorosDone: number;
  completed: boolean;
  createdAt: number;
}

export interface DayStats {
  date: string;
  dayLabel: string;
  count: number;
  minutes: number;
}
