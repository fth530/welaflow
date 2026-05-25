import React, { useMemo, useState, useEffect, useRef, useCallback } from 'react';
import { useTimer } from './hooks/useTimer';
import { useSession } from './hooks/useSession';
import { useAnimationLoop } from './hooks/useAnimationLoop';
import { useT } from './i18n';
import { MODES_UI } from './constants/modes';
import { TopBar } from './components/TopBar';
import { ModeSelector } from './components/ModeSelector';
import { TimerDisplay } from './components/TimerDisplay';
import { ControlButtons } from './components/ControlButtons';
import { CurrentTask } from './components/CurrentTask';
import { Settings } from './components/Settings';
import { ThemeDock } from './components/ThemeDock';
import { Particles } from './components/Particles';
import { AmbientGlow } from './components/AmbientGlow';
import { ThemeView } from './themes/ThemeView';
import { StatsModal } from './components/StatsModal';
import { TaskPanel } from './components/TaskPanel';
import { OnboardingView } from './components/OnboardingView';
import './styles/timer.css';

// Gentle chime via Web Audio API
function playChime() {
  try {
    const ctx = new AudioContext();
    const freqs = [880, 1100, 1320];
    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.connect(gain);
      gain.connect(ctx.destination);
      const t = ctx.currentTime + i * 0.18;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.18, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
      osc.start(t);
      osc.stop(t + 0.9);
    });
  } catch { /* AudioContext blocked in some cases */ }
}

const MODE_EMOJI: Record<string, string> = {
  focus: '🍅', shortBreak: '☕', longBreak: '🌙', custom: '⏱',
};

export default function App() {
  const [onboardingDone, setOnboardingDone] = useState(
    () => localStorage.getItem('vela_onboarding_done') === '1'
  );

  const handleOnboardingComplete = () => {
    localStorage.setItem('vela_onboarding_done', '1');
    setOnboardingDone(true);
  };

  if (!onboardingDone) {
    return <OnboardingView onComplete={handleOnboardingComplete} />;
  }

  return <AppMain />;
}

function AppMain() {
  const session = useSession();
  const { t } = useT();

  const handleSessionComplete = useCallback((mode: string, durationMinutes: number) => {
    session.addSession(mode, durationMinutes, session.activeTask?.text);
    playChime();
    if ('Notification' in window && Notification.permission === 'granted') {
      const isBreak = mode !== 'focus';
      new Notification(isBreak ? t('notif_break_title') : t('notif_focus_title'), {
        body: isBreak ? t('notif_break_body') : t('notif_focus_body'),
      });
    }
  }, [session.activeTask, session.addSession, t]);

  const timer = useTimer(handleSessionComplete, session.todayCount);
  const { smoothProgress, fractalTime, getOrigamiPoints } =
    useAnimationLoop(timer.progressPercentage, timer.isActive);

  const [currentTheme, setCurrentTheme] = useState(() =>
    localStorage.getItem('vela_theme') || 'candle'
  );
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isStatsOpen, setIsStatsOpen] = useState(false);
  const [isTasksOpen, setIsTasksOpen] = useState(false);
  const notifRequestedRef = useRef(false);

  // Persist theme
  const handleThemeChange = (theme: string) => {
    setCurrentTheme(theme);
    localStorage.setItem('vela_theme', theme);
  };

  // Tab title
  useEffect(() => {
    const emoji = MODE_EMOJI[timer.currentMode] ?? '⏱';
    document.title = timer.isActive
      ? `${emoji} ${timer.formatTime(timer.timeLeft)} · VelaFlow`
      : 'VelaFlow';
  }, [timer.timeLeft, timer.isActive, timer.currentMode, timer.formatTime]);

  // Request notification permission on first start
  useEffect(() => {
    if (timer.isActive && !notifRequestedRef.current && 'Notification' in window && Notification.permission === 'default') {
      notifRequestedRef.current = true;
      Notification.requestPermission();
    }
  }, [timer.isActive]);

  const modeData = MODES_UI[timer.currentMode];
  const isCmp = timer.progressPercentage === 0;

  // Cycle position: how many focus sessions done in current 4-session cycle
  const cyclePosition = session.todayCount % 4;

  const particles = useMemo(() => {
    const count = currentTheme === 'bomb' ? 25 : 18;
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${15 + Math.random() * 70}%`,
      animationDuration: `${2.5 + Math.random() * 3.5}s`,
      animationDelay: `${Math.random() * 4}s`,
      size: `${1.5 + Math.random() * 3.5}px`,
      driftDirection: Math.random() > 0.5 ? 1 : -1,
    }));
  }, [currentTheme]);

  const cssVars = {
    '--flame-core': modeData.flameCore,
    '--ring-color': modeData.ringColor,
    '--particle-color': modeData.particleColor,
    '--flame-shadow': modeData.shadow,
    '--glow-size': timer.isActive ? '20px' : '8px',
  } as React.CSSProperties;

  return (
    <div
      className="min-h-screen bg-black flex items-center justify-center font-sans p-4 overflow-hidden"
      style={cssVars}
    >
      <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
        <filter id="goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur" />
          <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" result="goo" />
          <feBlend in="SourceGraphic" in2="goo" />
        </filter>
      </svg>

      <main
        className={`w-full max-w-[410px] h-[880px] rounded-[64px] shadow-[0_40px_120px_rgba(0,0,0,0.9),inset_0_0_0_1px_rgba(255,255,255,0.1)] relative overflow-hidden flex flex-col transition-all duration-1000 ${modeData.baseBg} border-[10px] border-[#050505]`}
        role="main"
      >
        <Settings
          isOpen={isSettingsOpen}
          durations={timer.durations}
          onClose={() => setIsSettingsOpen(false)}
          onDurationChange={timer.handleDurationChange}
        />

        {isStatsOpen && (
          <StatsModal
            onClose={() => setIsStatsOpen(false)}
            todayCount={session.todayCount}
            todayMinutes={session.todayMinutes}
            streak={session.streak}
            weeklyData={session.weeklyData}
            ringColor={modeData.ringColor}
            onClearHistory={session.clearHistory}
          />
        )}

        {isTasksOpen && (
          <TaskPanel
            onClose={() => setIsTasksOpen(false)}
            tasks={session.tasks}
            activeTaskId={session.activeTaskId}
            ringColor={modeData.ringColor}
            onAddTask={session.addTask}
            onToggleTask={session.toggleTask}
            onDeleteTask={session.deleteTask}
            onSetActive={session.setActiveTask}
          />
        )}

        <div className="absolute inset-0 rounded-[54px] shadow-[inset_0_0_30px_rgba(255,255,255,0.03)] z-40 pointer-events-none" aria-hidden="true" />
        <div
          className="absolute inset-0 z-[1] opacity-[0.06] pointer-events-none mix-blend-overlay"
          style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%221%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E")' }}
          aria-hidden="true"
        />

        <AmbientGlow
          glow1={modeData.glow1}
          glow2={modeData.glow2}
          ringColor={modeData.ringColor}
          isActive={timer.isActive}
        />

        <TopBar
          shadow={modeData.shadow}
          textColor={modeData.textColor}
          onSettingsOpen={() => setIsSettingsOpen(true)}
          onStatsOpen={() => setIsStatsOpen(true)}
          todayCount={session.todayCount}
          streak={session.streak}
        />

        <ModeSelector
          currentMode={timer.currentMode}
          modeData={modeData}
          onChangeMode={timer.changeMode}
        />

        <TimerDisplay
          timeLeft={timer.timeLeft}
          isActive={timer.isActive}
          shadow={modeData.shadow}
          formatTime={timer.formatTime}
          getEndTime={timer.getEndTime}
        />

        <CurrentTask
          taskText={session.activeTask?.text ?? ''}
          ringColor={modeData.ringColor}
          cyclePosition={cyclePosition}
        />

        <ThemeDock currentTheme={currentTheme} onChangeTheme={handleThemeChange} />

        <div className="flex-1 flex items-center justify-center relative z-20 overflow-hidden pr-16" style={{ minHeight: 0 }}>
          <ThemeView
            currentTheme={currentTheme}
            modeData={modeData}
            smoothProgress={smoothProgress}
            fractalTime={fractalTime}
            isActive={timer.isActive}
            timeLeft={timer.timeLeft}
            isCmp={isCmp}
            formatTime={timer.formatTime}
            getOrigamiPoints={getOrigamiPoints}
          />
          <Particles isActive={timer.isActive} particles={particles} />
        </div>

        <ControlButtons
          isActive={timer.isActive}
          modeData={modeData}
          onToggle={timer.toggleTimer}
          onReset={timer.resetTimer}
          onTasksOpen={() => setIsTasksOpen(true)}
        />
      </main>
    </div>
  );
}
