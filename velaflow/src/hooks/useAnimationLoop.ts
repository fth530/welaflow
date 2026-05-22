import { useState, useEffect, useRef } from 'react';

export function useAnimationLoop(progressPercentage: number, isActive: boolean) {
  const [smoothProgress, setSmoothProgress] = useState(progressPercentage);
  const [fractalTime, setFractalTime] = useState(0);
  const progressRef = useRef(progressPercentage);
  const activeRef = useRef(isActive);

  useEffect(() => { progressRef.current = progressPercentage; }, [progressPercentage]);
  useEffect(() => { activeRef.current = isActive; }, [isActive]);

  useEffect(() => {
    let rId: number;
    const loop = () => {
      setSmoothProgress(prev => {
        const diff = progressRef.current - prev;
        if (Math.abs(diff) < 0.001) return progressRef.current;
        if (Math.abs(diff) > 5) return progressRef.current;
        return prev + diff * 0.08;
      });
      setFractalTime(prev => prev + (activeRef.current ? 0.012 : 0.003));
      rId = requestAnimationFrame(loop);
    };
    rId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rId);
  }, []);

  const growth = 100 - smoothProgress;

  const getScale = (start: number, end: number) => {
    if (growth <= start) return 0;
    if (growth >= end) return 1;
    const t = (growth - start) / (end - start);
    return t * (2 - t);
  };

  const getDrawProgress = (start: number, end: number) => {
    if (growth <= start) return 100;
    if (growth >= end) return 0;
    return 100 - ((growth - start) / (end - start)) * 100;
  };

  const getOrigamiPoints = (polyId: string) => {
    const t = smoothProgress / 100;
    const foldT = 1 - t;
    const interp = (p1: string, p2: string) => {
      const pts1 = p1.split(' ').map(p => p.split(',').map(Number));
      const pts2 = p2.split(' ').map(p => p.split(',').map(Number));
      return pts1.map((pt, i) => `${pt[0] + (pts2[i][0] - pt[0]) * foldT},${pt[1] + (pts2[i][1] - pt[1]) * foldT}`).join(' ');
    };
    if (polyId === 'poly1') return interp("10,10 50,50 10,90", "50,20 90,50 50,60");
    if (polyId === 'poly2') return interp("10,10 90,10 50,50", "50,20 50,60 10,50");
    if (polyId === 'poly3') return interp("90,10 90,90 50,50", "50,60 90,50 50,80");
    if (polyId === 'poly4') return interp("90,90 10,90 50,50", "50,60 10,50 50,80");
    return "";
  };

  return { smoothProgress, fractalTime, growth, getScale, getDrawProgress, getOrigamiPoints };
}
