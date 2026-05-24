import { useState, useEffect, useRef } from 'react';
import { DEFAULT_DURATIONS } from '../constants/modes';

const CYCLING_MODES = ['focus', 'shortBreak', 'longBreak'];

export function useTimer(
  onSessionComplete?: (mode: string, durationMinutes: number) => void,
  initialCyclePos = 0,
) {
  const [durations, setDurations] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('vela_durations');
      return saved ? JSON.parse(saved) : DEFAULT_DURATIONS;
    } catch { return DEFAULT_DURATIONS; }
  });
  const [currentMode, setCurrentMode] = useState('focus');
  const [timeLeft, setTimeLeft] = useState(() => {
    try {
      const saved = localStorage.getItem('vela_durations');
      const d = saved ? JSON.parse(saved) : DEFAULT_DURATIONS;
      return d.focus * 60;
    } catch { return DEFAULT_DURATIONS.focus * 60; }
  });
  const [isActive, setIsActive] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  const cycleRef = useRef(initialCyclePos % 4);
  const durRef = useRef(durations);
  durRef.current = durations;
  const modeRef = useRef(currentMode);
  modeRef.current = currentMode;
  const onCompleteRef = useRef(onSessionComplete);
  onCompleteRef.current = onSessionComplete;

  // Clock tick
  useEffect(() => {
    const t = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  // Countdown + session complete + auto-cycle
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      const completedMode = modeRef.current;
      const durs = durRef.current;

      onCompleteRef.current?.(completedMode, durs[completedMode]);

      if (CYCLING_MODES.includes(completedMode)) {
        setTimeout(() => {
          let nextMode: string;
          if (completedMode === 'focus') {
            cycleRef.current = (cycleRef.current + 1) % 4;
            nextMode = cycleRef.current === 0 ? 'longBreak' : 'shortBreak';
          } else {
            nextMode = 'focus';
          }
          setCurrentMode(nextMode);
          setTimeLeft(durRef.current[nextMode] * 60);
          setIsActive(true);
        }, 1500);
      }
    }

    return () => { if (interval) clearInterval(interval); };
  }, [isActive, timeLeft]);

  // Reset time when mode or durations change (only when paused)
  useEffect(() => {
    if (!isActive) setTimeLeft(durations[currentMode] * 60);
  }, [durations, currentMode]); // eslint-disable-line react-hooks/exhaustive-deps

  const maxTime = durations[currentMode] * 60;
  const progressPercentage = (timeLeft / maxTime) * 100;

  const toggleTimer = () => {
    if (timeLeft === 0) { setTimeLeft(durations[currentMode] * 60); setIsActive(true); }
    else setIsActive(prev => !prev);
  };

  const resetTimer = () => { setIsActive(false); setTimeLeft(durations[currentMode] * 60); };

  const changeMode = (modeId: string) => {
    setIsActive(false);
    setCurrentMode(modeId);
    setTimeLeft(durations[modeId] * 60);
  };

  const handleDurationChange = (mode: string, value: string) => {
    const mins = parseInt(value, 10);
    if (!isNaN(mins) && mins >= 1 && mins <= 120) {
      setDurations(prev => {
        const next = { ...prev, [mode]: mins };
        localStorage.setItem('vela_durations', JSON.stringify(next));
        return next;
      });
    }
  };

  const formatTime = (s: number) =>
    `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  const getEndTime = () =>
    new Date(currentTime.getTime() + timeLeft * 1000)
      .toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return {
    durations, currentMode, timeLeft, isActive, currentTime,
    maxTime, progressPercentage,
    toggleTimer, resetTimer, changeMode, handleDurationChange, formatTime, getEndTime,
  };
}
