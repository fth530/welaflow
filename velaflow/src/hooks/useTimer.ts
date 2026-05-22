import { useState, useEffect } from 'react';
import { DEFAULT_DURATIONS } from '../constants/modes';

export function useTimer() {
  const [durations, setDurations] = useState<Record<string, number>>(DEFAULT_DURATIONS);
  const [currentMode, setCurrentMode] = useState('focus');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Countdown
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
    }
    return () => { if (interval) clearInterval(interval); };
  }, [isActive, timeLeft]);

  // Reset on mode/duration change (only when not active)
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
    if (!isNaN(mins)) setDurations(prev => ({ ...prev, [mode]: mins }));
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
