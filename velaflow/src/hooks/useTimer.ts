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
  const timeLeftRef = useRef(timeLeft);
  timeLeftRef.current = timeLeft;

  // Clock tick
  useEffect(() => {
    const t = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  // Countdown — Date.now() reference eliminates setInterval drift
  useEffect(() => {
    if (!isActive || timeLeftRef.current === 0) return;
    const startedAt = Date.now();
    const startedWith = timeLeftRef.current;
    const id = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startedAt) / 1000);
      setTimeLeft(Math.max(0, startedWith - elapsed));
    }, 250);
    return () => clearInterval(id);
  }, [isActive]); // eslint-disable-line react-hooks/exhaustive-deps

  // Session complete + auto-cycle (fires when timeLeft hits 0 while active)
  useEffect(() => {
    if (timeLeft !== 0 || !isActive) return;
    setIsActive(false);
    const completedMode = modeRef.current;
    onCompleteRef.current?.(completedMode, durRef.current[completedMode]);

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
  }, [timeLeft, isActive]);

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
