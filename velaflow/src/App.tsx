import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Play, Pause, RotateCcw, Settings, Coffee, Brain, Moon, Sparkles, Clock, Sliders, X, Flame, Bomb, Leaf, Hourglass, Aperture, Sun, SendHorizontal, Building, Snowflake, Rocket, Zap, Box, Command, Droplets, Disc, Waves, Mountain, RadioTower, Beaker, Wind, GlassWater, Route, BatteryCharging, Blocks } from 'lucide-react';

const MODES_UI: Record<string, any> = {
  focus: {
    id: 'focus', label: 'Odak', icon: Brain,
    color: 'from-amber-400 via-orange-600 to-red-950', baseBg: 'bg-[#030201]', textColor: 'text-amber-50',
    shadow: 'rgba(245, 158, 11, 0.7)', glow1: 'rgba(245, 158, 11, 0.3)', glow2: 'rgba(220, 38, 38, 0.25)',
    flame: 'linear-gradient(-45deg, #c2410c 0%, #ea580c 30%, #f59e0b 60%, #fef08a 100%)',
    flameCore: '#fef3c7', particleColor: '#fbbf24', ringColor: '#f59e0b'
  },
  shortBreak: {
    id: 'shortBreak', label: 'Kısa Mola', icon: Coffee,
    color: 'from-cyan-200 via-cyan-600 to-slate-950', baseBg: 'bg-[#010308]', textColor: 'text-cyan-50',
    shadow: 'rgba(6, 182, 212, 0.7)', glow1: 'rgba(6, 182, 212, 0.3)', glow2: 'rgba(59, 130, 246, 0.25)',
    flame: 'linear-gradient(-45deg, #0369a1 0%, #0284c7 30%, #06b6d4 60%, #cffafe 100%)',
    flameCore: '#ecfeff', particleColor: '#67e8f9', ringColor: '#06b6d4'
  },
  longBreak: {
    id: 'longBreak', label: 'Uzun Mola', icon: Moon,
    color: 'from-fuchsia-300 via-purple-600 to-black', baseBg: 'bg-[#030108]', textColor: 'text-purple-50',
    shadow: 'rgba(168, 85, 247, 0.7)', glow1: 'rgba(168, 85, 247, 0.3)', glow2: 'rgba(79, 70, 229, 0.25)',
    flame: 'linear-gradient(-45deg, #4338ca 0%, #6d28d9 30%, #a855f7 60%, #f3e8ff 100%)',
    flameCore: '#faf5ff', particleColor: '#d8b4fe', ringColor: '#a855f7'
  },
  custom: {
    id: 'custom', label: 'Özel', icon: Sliders,
    color: 'from-emerald-300 via-teal-600 to-emerald-950', baseBg: 'bg-[#010503]', textColor: 'text-emerald-50',
    shadow: 'rgba(16, 185, 129, 0.7)', glow1: 'rgba(16, 185, 129, 0.3)', glow2: 'rgba(20, 184, 166, 0.25)',
    flame: 'linear-gradient(-45deg, #0f766e 0%, #0d9488 30%, #10b981 60%, #a7f3d0 100%)',
    flameCore: '#ecfdf5', particleColor: '#34d399', ringColor: '#10b981'
  }
};

const THEMES: Record<string, any> = {
  candle:       { id: 'candle',       label: 'Eriyen Mum',       desc: 'Sakinlik ve akış',                   icon: Flame },
  hourglass:    { id: 'hourglass',    label: 'Kum Saati',        desc: 'Klasik ve zarif',                    icon: Hourglass },
  origami:      { id: 'origami',      label: 'Origami',          desc: 'Kağıttan bir dönüşüm',               icon: SendHorizontal },
  tree:         { id: 'tree',         label: 'Büyüyen Ağaç',     desc: 'Tohumdan ulu bir ağaca',             icon: Leaf },
  lava:         { id: 'lava',         label: 'Lav Lambası',      desc: 'Ağır çekimde organik sıvı',          icon: Droplets },
  vinyl:        { id: 'vinyl',        label: 'Dönen Plak',       desc: 'Nostaljik ritimler ve akış',         icon: Disc },
  bomb:         { id: 'bomb',         label: 'Saatli Bomba',     desc: 'Yüksek adrenalin',                   icon: Bomb },
  blackhole:    { id: 'blackhole',    label: 'Kara Delik',       desc: 'Derin uzay odaklanması',             icon: Aperture },
  gears:        { id: 'gears',        label: 'Mekanik Çarklar',  desc: 'Kenetlenmiş dişlilerin enerjisi',    icon: Settings },
  space:        { id: 'space',        label: 'Uzay Görevi',      desc: 'Yörüngeye hazırlık ve fırlatma',     icon: Rocket },
  battery:      { id: 'battery',      label: 'Zihinsel Şarj',    desc: 'Enerjini %100 doldur',               icon: BatteryCharging },
  blocks:       { id: 'blocks',       label: 'Düşen Bloklar',    desc: 'Kusursuz birleşen parçalar',         icon: Blocks },
  construction: { id: 'construction', label: 'İzometrik İnşaat', desc: 'Sıfırdan yükselen anıt',            icon: Building },
  icecube:      { id: 'icecube',      label: 'Eriyen Buz',       desc: 'Zihni sakinleştiren ferahlık',       icon: Snowflake },
  volcano:      { id: 'volcano',      label: 'Uyanan Volkan',    desc: 'Derinlerden gelen enerji',           icon: Mountain },
  jellyfish:    { id: 'jellyfish',    label: 'Derin Deniz',      desc: 'Biyolüminesans denizanası',          icon: Wind },
  potion:       { id: 'potion',       label: 'Büyülü İksir',     desc: 'Fokurdayan simya kazanı',            icon: Beaker },
  cyberpunk:    { id: 'cyberpunk',    label: 'Neon Şehir',       desc: 'Yağmurlu distopya gecesi',           icon: RadioTower },
  prism:        { id: 'prism',        label: 'Işık Yansıması',   desc: 'Aynalardan sekerek hedefe',          icon: Zap },
  rubik:        { id: 'rubik',        label: 'Zeka Küpü',        desc: 'Kendi kendine çözülen karmaşa',      icon: Box },
  zen:          { id: 'zen',          label: 'Zen Bahçesi',      desc: 'Kumların üzerindeki huzur',          icon: Waves },
  maze:         { id: 'maze',         label: 'Mini Labirent',    desc: 'Işığın çıkış yolu',                 icon: Route },
};

const treeBranches = [
  { id: 'trunk',   d: "M 100 280 C 100 200, 100 120, 100 70", s: 0,  e: 40, w: 12 },
  { id: 'branch1', d: "M 100 180 C 70 170, 50 160, 40 120",   s: 15, e: 45, w: 8  },
  { id: 'branch2', d: "M 100 160 C 130 150, 150 140, 160 100",s: 20, e: 50, w: 8  },
  { id: 'branch3', d: "M 100 110 C 80 90, 70 80, 60 50",      s: 35, e: 60, w: 6  },
  { id: 'branch4', d: "M 100 90 C 120 70, 130 60, 140 30",    s: 40, e: 65, w: 6  }
];

const treeLeaves = [
  { x: 50,  y: 140, r: -60, s: 30, e: 45, sc: 0.8 }, { x: 30,  y: 125, r: -80, s: 35, e: 50, sc: 1.0 }, { x: 45,  y: 110, r: -30, s: 40, e: 55, sc: 1.1 },
  { x: 145, y: 120, r: 60,  s: 35, e: 50, sc: 0.8 }, { x: 165, y: 105, r: 80,  s: 40, e: 55, sc: 1.0 }, { x: 155, y: 90,  r: 30,  s: 45, e: 60, sc: 1.1 },
  { x: 75,  y: 70,  r: -50, s: 50, e: 65, sc: 0.8 }, { x: 50,  y: 55,  r: -70, s: 55, e: 70, sc: 1.0 }, { x: 65,  y: 40,  r: -20, s: 60, e: 75, sc: 1.1 },
  { x: 125, y: 50,  r: 50,  s: 55, e: 70, sc: 0.8 }, { x: 145, y: 35,  r: 70,  s: 60, e: 75, sc: 1.0 }, { x: 135, y: 20,  r: 20,  s: 65, e: 80, sc: 1.1 },
  { x: 100, y: 80,  r: 0,   s: 65, e: 85, sc: 1.2 }, { x: 80,  y: 65,  r: -40, s: 70, e: 90, sc: 1.1 }, { x: 120, y: 65,  r: 40,  s: 70, e: 90, sc: 1.1 },
  { x: 90,  y: 50,  r: -20, s: 75, e: 95, sc: 1.3 }, { x: 110, y: 50,  r: 20,  s: 75, e: 95, sc: 1.3 }, { x: 100, y: 30,  r: 0,   s: 80, e: 100, sc: 1.6 }
];

export default function App() {
  const [durations, setDurations] = useState({ focus: 25, shortBreak: 5, longBreak: 15, custom: 45 });
  const [currentMode, setCurrentMode] = useState('focus');
  const [currentTheme, setCurrentTheme] = useState('candle');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const modeData = MODES_UI[currentMode];
  const maxTime = durations[currentMode] * 60;
  const progressPercentage = (timeLeft / maxTime) * 100;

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

  const interp = (p1: string, p2: string, t: number) => {
    const pts1 = p1.split(' ').map(p => p.split(',').map(Number));
    const pts2 = p2.split(' ').map(p => p.split(',').map(Number));
    return pts1.map((pt, i) => `${pt[0] + (pts2[i][0] - pt[0]) * t},${pt[1] + (pts2[i][1] - pt[1]) * t}`).join(' ');
  };

  const getOrigamiPoints = (polyId: string) => {
    const t = smoothProgress / 100;
    const foldT = 1 - t;
    if (polyId === 'poly1') return interp("10,10 50,50 10,90", "50,20 90,50 50,60", foldT);
    if (polyId === 'poly2') return interp("10,10 90,10 50,50", "50,20 50,60 10,50", foldT);
    if (polyId === 'poly3') return interp("90,10 90,90 50,50", "50,60 90,50 50,80", foldT);
    if (polyId === 'poly4') return interp("90,90 10,90 50,50", "50,60 10,50 50,80", foldT);
    return "";
  };

  const iso = (x: number, y: number, z: number) => {
    const angle = Math.PI / 6;
    return { x: (x - y) * Math.cos(angle), y: (x + y) * Math.sin(angle) - z };
  };

  const isoSolid = { top: '#2c2c35', left: '#1e1e24', right: '#0f0f13' };
  const isoGlass = { top: 'rgba(255,255,255,0.05)', left: 'rgba(255,255,255,0.02)', right: 'rgba(255,255,255,0.01)' };
  const isCmp = progressPercentage === 0;

  const renderIsoBlock = (x: number, y: number, z: number, w: number, d: number, h: number, colors: any, stroke = 'none', strokeWidth = 0, key: string) => {
    if (h <= 0.01) return null;
    const pTL = iso(x, y, z+h), pTR = iso(x+w, y, z+h), pBR = iso(x+w, y+d, z+h), pBL = iso(x, y+d, z+h);
    const pB_BL = iso(x, y+d, z), pB_BR = iso(x+w, y+d, z), pB_TR = iso(x+w, y, z);
    return (
      <g key={key}>
        <polygon points={`${pBL.x},${pBL.y} ${pBR.x},${pBR.y} ${pB_BR.x},${pB_BR.y} ${pB_BL.x},${pB_BL.y}`} fill={colors.left} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
        <polygon points={`${pBR.x},${pBR.y} ${pTR.x},${pTR.y} ${pB_TR.x},${pB_TR.y} ${pB_BR.x},${pB_BR.y}`} fill={colors.right} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
        <polygon points={`${pTL.x},${pTL.y} ${pTR.x},${pTR.y} ${pBR.x},${pBR.y} ${pBL.x},${pBL.y}`} fill={colors.top} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
      </g>
    );
  };

  const renderGear = (x: number, y: number, radius: number, teeth: number, color: string, isReverse: boolean, speed: number, baseRotation: number, key: string) => {
    const rects = [];
    for (let i = 0; i < teeth / 2; i++) {
      rects.push(<rect key={i} x={-radius * 1.15} y={-radius * 0.15} width={radius * 2.3} height={radius * 0.3} rx="2" fill={color} transform={`rotate(${(180 / (teeth / 2)) * i})`} />);
    }
    return (
      <g key={key} transform={`translate(${x}, ${y})`}>
        <g className={isReverse ? 'gear-spin-reverse' : 'gear-spin'} style={{ '--speed': `${speed}s`, animationPlayState: isActive ? 'running' : 'paused' } as any}>
          <g transform={`rotate(${baseRotation})`}>
            <circle cx="0" cy="0" r={radius} fill={color} />
            {rects}
            <circle cx="0" cy="0" r={radius * 0.65} fill="#050505" />
            <circle cx="0" cy="0" r={radius * 0.3} fill={color} />
            <circle cx="0" cy="0" r={radius * 0.1} fill="#050505" />
            <rect x={-radius * 0.65} y={-radius * 0.08} width={radius * 1.3} height={radius * 0.16} fill={color} />
            <rect x={-radius * 0.65} y={-radius * 0.08} width={radius * 1.3} height={radius * 0.16} fill={color} transform="rotate(90)" />
          </g>
        </g>
      </g>
    );
  };

  const cityLayout = useMemo(() => [
    { id: 'b1', x: -70, y: -70, w: 35, d: 35, h: 45, start: 5,  end: 45 },
    { id: 'b3', x: -70, y: -20, w: 35, d: 40, h: 65, start: 20, end: 65 },
    { id: 'b2', x:  10, y: -70, w: 55, d: 35, h: 35, start: 10, end: 55 },
    { id: 'main', x:-20, y:-20, w: 50, d: 50, h:100, start: 0,  end: 100 },
    { id: 'b5', x: -70, y:  35, w: 40, d: 35, h: 30, start: 40, end: 80 },
    { id: 'b6', x:  35, y:  35, w: 35, d: 35, h: 55, start: 50, end: 95 },
  ].sort((a, b) => (a.x + a.y) - (b.x + b.y)), []);

  const particles = useMemo(() => {
    const count = currentTheme === 'bomb' ? 25 : 18;
    return Array.from({ length: count }).map((_, i) => ({
      id: i, left: `${15 + Math.random() * 70}%`,
      animationDuration: `${2.5 + Math.random() * 3.5}s`,
      animationDelay: `${Math.random() * 4}s`,
      size: `${1.5 + Math.random() * 3.5}px`,
      driftDirection: Math.random() > 0.5 ? 1 : -1
    }));
  }, [currentMode, currentTheme]);

  const blackHoleParticles = useMemo(() => Array.from({ length: 45 }).map((_, i) => {
    const angle = Math.random() * Math.PI * 2;
    const distance = 80 + Math.random() * 120;
    return { id: i, tx: `${Math.cos(angle) * distance}px`, ty: `${Math.sin(angle) * distance}px`, delay: Math.random() * 3, duration: 2 + Math.random() * 3, size: `${1 + Math.random() * 3}px` };
  }), [currentTheme]);

  const rubikCubies = useMemo(() => {
    const cubies: any[] = [];
    const baseColors = ['#f4f4f5','#f97316','#0ea5e9','#ef4444','#22c55e','#eab308'];
    let cIdx = 0;
    for (let z = 0; z < 3; z++) for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) {
      if (x !== 2 && y !== 2 && z !== 2) continue;
      cIdx++;
      cubies.push({ id: `c_${x}_${y}_${z}`, x, y, z, solveTime: 10 + ((x*17+y*23+z*31) % 80), scrambledTop: baseColors[(cIdx*3)%6], scrambledRight: baseColors[(cIdx*5+1)%6], scrambledLeft: baseColors[(cIdx*7+2)%6], solvedTop: '#f4f4f5', solvedRight: '#0ea5e9', solvedLeft: '#f97316' });
    }
    return cubies;
  }, []);

  const mazeData = useMemo(() => {
    const walls = [
      [0,0,3,0],[3,0,6,0],[6,0,9,0],[9,0,12,0],
      [0,0,0,3],[0,3,0,6],[0,6,0,9],[0,9,0,12],
      [12,0,12,3],[12,3,12,6],[12,6,12,9],[12,9,12,12],
      [0,12,3,12],[3,12,6,12],[6,12,9,12],[9,12,12,12],
      [3,0,3,3],[6,3,6,6],[9,3,9,6],[3,6,6,6],[3,6,3,9],[9,6,12,6],[6,9,6,12],[3,9,9,9]
    ];
    const path = [[0,0],[1,0],[2,0],[3,0],[3,1],[3,2],[4,2],[5,2],[6,2],[6,3],[6,4],[7,4],[8,4],[9,4],[9,5],[9,6],[10,6],[11,6],[12,6],[12,7],[12,8],[12,9],[12,10],[12,11],[12,12]];
    return { walls, path };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
    }
    return () => { if (interval) clearInterval(interval); };
  }, [isActive, timeLeft]);

  useEffect(() => {
    if (!isActive) setTimeLeft(durations[currentMode] * 60);
  }, [durations, currentMode]);

  const toggleTimer = () => {
    if (timeLeft === 0) { setTimeLeft(durations[currentMode] * 60); setIsActive(true); }
    else setIsActive(!isActive);
  };
  const resetTimer = () => { setIsActive(false); setTimeLeft(durations[currentMode] * 60); };
  const changeMode = (modeId: string) => { setIsActive(false); setCurrentMode(modeId); setTimeLeft(durations[modeId] * 60); };

  const formatTime = (s: number) => `${Math.floor(s/60).toString().padStart(2,'0')}:${(s%60).toString().padStart(2,'0')}`;
  const getEndTime = () => new Date(currentTime.getTime() + timeLeft * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const handleDurationChange = (mode: string, value: string) => {
    setDurations(prev => ({ ...prev, [mode]: parseInt(value) }));
  };

  const cssVars = {
    '--flame-core': modeData.flameCore,
    '--ring-color': modeData.ringColor,
    '--particle-color': modeData.particleColor,
    '--flame-shadow': modeData.shadow,
    '--glow-size': isActive ? '20px' : '8px',
  } as React.CSSProperties;

  // ── TEMA RENDER ──────────────────────────────────────────────────────────────
  const renderTheme = () => {
    switch (currentTheme) {

      // ── MUMU ─────────────────────────────────────────────────────────────────
      case 'candle': {
        const meltPct = 1 - smoothProgress / 100;
        const candleH = 160 - meltPct * 80;
        return (
          <div className="relative flex flex-col items-center justify-end h-full">
            <div className="relative flex flex-col items-center">
              {/* Alev */}
              <div className="relative mb-0" style={{ width: 40, height: 60 }}>
                <div className="candle-flame-outer absolute inset-0 rounded-full" style={{ background: `radial-gradient(ellipse at 50% 80%, ${modeData.ringColor}, transparent)`, borderRadius: '50% 50% 30% 30%' }} />
                <div className="candle-flame-core absolute" style={{ left: '25%', right: '25%', bottom: '10%', top: '20%', background: `radial-gradient(ellipse at 50% 80%, ${modeData.flameCore}, ${modeData.particleColor}, ${modeData.ringColor})`, borderRadius: '50% 50% 30% 30%', boxShadow: `0 0 30px 10px ${modeData.glow1}` }} />
              </div>
              {/* Gövde */}
              <div className="relative" style={{ width: 44, height: candleH, background: `linear-gradient(to right, rgba(255,255,255,0.05), rgba(255,255,255,0.15), rgba(255,255,255,0.05))`, backgroundColor: '#1a1a2e', borderRadius: 4, borderTop: `3px solid ${modeData.flameCore}`, boxShadow: `0 0 20px ${modeData.glow1}` }}>
                {[0,1,2].map(i => (
                  <div key={i} className="candle-drip absolute" style={{ left: `${20 + i*25}%`, top: 0, width: 6, height: 20, background: modeData.flameCore, borderRadius: '0 0 50% 50%', '--dur': `${3+i*1.5}s`, '--del': `${i*1.2}s`, '--dist': `${20+i*8}px` } as any} />
                ))}
              </div>
              {/* Tabak */}
              <div style={{ width: 70, height: 8, background: '#27272a', borderRadius: 4, marginTop: -2 }} />
            </div>
          </div>
        );
      }

      // ── KUM SAATİ ─────────────────────────────────────────────────────────────
      case 'hourglass': {
        const fill = smoothProgress / 100;
        const topSand = fill;
        const botSand = 1 - fill;
        return (
          <div className="flex items-center justify-center h-full">
            <svg viewBox="0 0 100 180" width="140" height="240">
              <defs>
                <linearGradient id="hg-glass" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.15)" />
                  <stop offset="50%" stopColor="rgba(255,255,255,0.05)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
                </linearGradient>
                <clipPath id="top-clip"><rect x="10" y="5"  width="80" height="82" /></clipPath>
                <clipPath id="bot-clip"><rect x="10" y="93" width="80" height="82" /></clipPath>
              </defs>
              {/* Frame */}
              <rect x="5"  y="0"   width="90" height="8"   rx="4" fill={modeData.ringColor} opacity="0.8" />
              <rect x="5"  y="172" width="90" height="8"   rx="4" fill={modeData.ringColor} opacity="0.8" />
              <line x1="10" y1="8" x2="50" y2="88"  stroke={modeData.ringColor} strokeWidth="2" opacity="0.4" />
              <line x1="90" y1="8" x2="50" y2="88"  stroke={modeData.ringColor} strokeWidth="2" opacity="0.4" />
              <line x1="10" y1="172" x2="50" y2="92" stroke={modeData.ringColor} strokeWidth="2" opacity="0.4" />
              <line x1="90" y1="172" x2="50" y2="92" stroke={modeData.ringColor} strokeWidth="2" opacity="0.4" />
              {/* Top sand */}
              <polygon points={`10,8 90,8 ${50+(topSand*40)},${8+(topSand*78)} ${50-(topSand*40)},${8+(topSand*78)}`} fill={modeData.particleColor} opacity="0.8" clipPath="url(#top-clip)" />
              {/* Bottom sand */}
              <polygon points={`${50-(botSand*40)},${172-(botSand*78)} ${50+(botSand*40)},${172-(botSand*78)} 90,172 10,172`} fill={modeData.particleColor} opacity="0.9" clipPath="url(#bot-clip)" />
              {/* Falling particle */}
              {isActive && fill > 0.02 && (
                <circle cx="50" cy="90" r="2" fill={modeData.flameCore} opacity="0.9" className="shishi-drop" />
              )}
              {/* Glass overlay */}
              <polygon points="10,8 90,8 50,88" fill="url(#hg-glass)" clipPath="url(#top-clip)" />
              <polygon points="10,172 90,172 50,92" fill="url(#hg-glass)" clipPath="url(#bot-clip)" />
            </svg>
          </div>
        );
      }

      // ── ORİGAMİ ───────────────────────────────────────────────────────────────
      case 'origami': {
        return (
          <div className="flex items-center justify-center h-full">
            <svg viewBox="0 0 100 100" width="200" height="200" style={{ filter: `drop-shadow(0 0 20px ${modeData.shadow})` }}>
              {(['poly1','poly2','poly3','poly4'] as const).map((id, i) => (
                <polygon key={id} points={getOrigamiPoints(id)}
                  fill={i % 2 === 0 ? modeData.glow1 : modeData.glow2}
                  stroke={modeData.ringColor} strokeWidth="0.5" opacity="0.9" />
              ))}
              <polygon points={getOrigamiPoints('poly2')} fill="none" stroke={modeData.flameCore} strokeWidth="0.3" opacity="0.3" />
            </svg>
          </div>
        );
      }

      // ── AĞAÇ ─────────────────────────────────────────────────────────────────
      case 'tree': {
        return (
          <div className="flex items-center justify-center h-full">
            <svg viewBox="0 0 200 300" width="160" height="240" style={{ overflow: 'visible' }}>
              {treeBranches.map(b => {
                const prog = getDrawProgress(b.s, b.e);
                return (
                  <path key={b.id} d={b.d} fill="none" stroke={modeData.ringColor} strokeWidth={b.w}
                    strokeLinecap="round" strokeDasharray="1000" strokeDashoffset={prog * 10}
                    style={{ filter: `drop-shadow(0 0 6px ${modeData.shadow})`, transition: 'stroke-dashoffset 0.5s ease' }} />
                );
              })}
              {treeLeaves.map((leaf, i) => {
                const sc = getScale(leaf.s, leaf.e) * leaf.sc;
                return (
                  <ellipse key={i} cx={leaf.x} cy={leaf.y} rx={10 * sc} ry={14 * sc}
                    fill={modeData.particleColor} opacity={sc * 0.8}
                    transform={`rotate(${leaf.r}, ${leaf.x}, ${leaf.y})`}
                    style={{ filter: `drop-shadow(0 0 4px ${modeData.glow1})`, transition: 'all 0.5s ease' }} />
                );
              })}
            </svg>
          </div>
        );
      }

      // ── LAV LAMBASI ───────────────────────────────────────────────────────────
      case 'lava': {
        return (
          <div className="flex flex-col items-center justify-center h-full gap-0" style={cssVars}>
            <div style={{ width: 60, height: 14, background: 'linear-gradient(to right, #27272a, #52525b, #27272a)', borderRadius: '6px 6px 0 0', border: '1px solid #18181b' }} />
            <div className={`lava-glass ${!isActive ? 'lava-paused' : ''}`} style={{ width: 90, height: 200 }}>
              <div className="lava-blobs-container">
                <div className="lava-blob-base" style={{ left: 12, right: 12 }} />
                {[1,2,3,4].map(i => (
                  <div key={i} className={`lava-blob blob-${i} ${isCmp ? 'active-glow' : ''}`} />
                ))}
              </div>
              {isCmp && <div className="lava-overdrive-glow" />}
            </div>
            <div style={{ width: 100, height: 28, background: 'linear-gradient(to right, #18181b, #3f3f46, #18181b)', borderRadius: '0 0 15px 15px', border: '1px solid #09090b' }} />
          </div>
        );
      }

      // ── VİNYL PLAK ────────────────────────────────────────────────────────────
      case 'vinyl': {
        return (
          <div className="flex items-center justify-center h-full" style={cssVars}>
            <div style={{ position: 'relative', width: 200, height: 200 }}>
              <svg viewBox="0 0 200 200" width="200" height="200"
                className={isActive ? 'vinyl-record' : 'vinyl-record vinyl-paused'}
                style={{ '--speed': '3s' } as any}>
                <circle cx="100" cy="100" r="95" fill="#111" stroke={modeData.ringColor} strokeWidth="1" />
                {[85,70,55,40].map((r,i) => (
                  <circle key={i} cx="100" cy="100" r={r} fill="none" stroke={modeData.ringColor} strokeWidth="0.5" opacity={0.3-i*0.05} />
                ))}
                <circle cx="100" cy="100" r="20" fill={modeData.glow1} stroke={modeData.ringColor} strokeWidth="2" />
                <circle cx="100" cy="100" r="6"  fill={modeData.flameCore} />
                <circle cx="100" cy="100" r="2"  fill="#000" />
              </svg>
              {/* Tonearm */}
              <svg style={{ position: 'absolute', top: 0, left: 0 }} viewBox="0 0 200 200" width="200" height="200">
                <line x1="170" y1="20" x2="115" y2="105" stroke={modeData.ringColor} strokeWidth="3" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 8px ${modeData.shadow})` }} />
                <circle cx="170" cy="20" r="8" fill={modeData.glow1} stroke={modeData.ringColor} strokeWidth="1.5" />
                <circle cx="115" cy="105" r="4" fill={modeData.flameCore} />
              </svg>
              {/* Notes */}
              {isActive && ['n-1','n-2','n-3'].map(cls => (
                <div key={cls} className={`music-note ${cls}`} style={{ position: 'absolute', bottom: 20 }}>♪</div>
              ))}
            </div>
          </div>
        );
      }

      // ── SAATLİ BOMBA ─────────────────────────────────────────────────────────
      case 'bomb': {
        const fuseLen = 80;
        const fuseDash = fuseLen - (fuseLen * (1 - smoothProgress / 100));
        const danger = smoothProgress < 20;
        return (
          <div className="flex items-center justify-center h-full" style={cssVars}>
            <div style={{ position: 'relative', width: 200, height: 220 }}>
              <svg viewBox="0 0 200 220" width="200" height="220">
                {/* Fitil */}
                <path d="M 100 40 C 120 10, 150 20, 155 5" fill="none" stroke="#8B4513" strokeWidth="3" strokeLinecap="round" strokeDasharray={fuseLen} strokeDashoffset={fuseDash} className="bomb-fuse" />
                {isActive && smoothProgress > 2 && (
                  <circle cx="155" cy="5" r="5" fill={modeData.flameCore} style={{ filter: `drop-shadow(0 0 8px ${modeData.ringColor})` }} className="candle-flame-core" />
                )}
                {/* Gövde */}
                <circle cx="100" cy="130" r="70" fill={danger ? '#1a0000' : '#111'} stroke={danger ? '#ef4444' : modeData.ringColor} strokeWidth={danger ? 3 : 1.5} style={{ filter: danger ? 'drop-shadow(0 0 20px #ef4444)' : 'none', transition: 'all 0.3s' }} />
                <text x="100" y="138" textAnchor="middle" fontSize="32" fontWeight="bold" fill={danger ? '#ef4444' : modeData.flameCore} fontFamily="monospace" style={{ filter: danger ? 'drop-shadow(0 0 10px #ef4444)' : 'none' }}>
                  {formatTime(timeLeft)}
                </text>
                {/* Dekor */}
                <circle cx="100" cy="130" r="60" fill="none" stroke={modeData.ringColor} strokeWidth="0.5" opacity="0.3" />
                <circle cx="75" cy="110" r="8" fill="rgba(255,255,255,0.05)" />
              </svg>
            </div>
          </div>
        );
      }

      // ── KARA DELİK ────────────────────────────────────────────────────────────
      case 'blackhole': {
        return (
          <div className="flex items-center justify-center h-full" style={{ position: 'relative' }}>
            <svg viewBox="0 0 200 200" width="200" height="200" style={{ overflow: 'visible' }}>
              <defs>
                <radialGradient id="bh-grad">
                  <stop offset="0%"  stopColor="#000" stopOpacity="1" />
                  <stop offset="40%" stopColor={modeData.glow2} stopOpacity="0.8" />
                  <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                </radialGradient>
              </defs>
              {/* Accretion disk */}
              {[90,75,60,45].map((r,i) => (
                <ellipse key={i} cx="100" cy="100" rx={r} ry={r*0.3} fill="none"
                  stroke={i===0 ? modeData.ringColor : modeData.particleColor}
                  strokeWidth={3-i*0.5} opacity={0.8-i*0.15}
                  style={{ filter: `drop-shadow(0 0 ${10-i*2}px ${modeData.shadow})` }}
                  className="blackhole-swirl" />
              ))}
              <circle cx="100" cy="100" r="35" fill="url(#bh-grad)" />
              <circle cx="100" cy="100" r="20" fill="#000" style={{ filter: `drop-shadow(0 0 15px ${modeData.shadow})` }} />
              {blackHoleParticles.slice(0,20).map(p => (
                <circle key={p.id} cx="100" cy="100" r={parseFloat(p.size)} fill={modeData.particleColor}
                  style={{ animation: `spiral-in ${p.duration}s ${p.delay}s infinite ease-in`, '--startX': p.tx, '--startY': p.ty } as any} />
              ))}
            </svg>
          </div>
        );
      }

      // ── MEKANİK ÇARKLAR ───────────────────────────────────────────────────────
      case 'gears': {
        return (
          <div className="flex items-center justify-center h-full">
            <svg viewBox="0 0 200 200" width="200" height="200">
              {renderGear(70, 90, 45, 16, modeData.ringColor, false, 4, 0, 'g1')}
              {renderGear(145, 65, 28, 12, modeData.particleColor, true, 2.5, 15, 'g2')}
              {renderGear(148, 135, 22, 10, modeData.flameCore, false, 2, 5, 'g3')}
              {renderGear(30, 150, 18, 8, modeData.particleColor, true, 1.5, 0, 'g4')}
            </svg>
          </div>
        );
      }

      // ── UZAY GÖREVİ ───────────────────────────────────────────────────────────
      case 'space': {
        const launched = smoothProgress < 5;
        return (
          <div className="flex items-center justify-center h-full" style={{ position: 'relative', overflow: 'hidden' }}>
            <svg viewBox="0 0 200 260" width="170" height="220" style={{ overflow: 'visible' }}>
              {/* Stars */}
              {Array.from({length:20}).map((_,i) => (
                <circle key={i} cx={Math.sin(i*37)*90+100} cy={Math.cos(i*53)*110+110} r="1" fill="white" opacity={0.3+Math.sin(fractalTime+i)*0.3} />
              ))}
              {/* Launchpad */}
              {!launched && (
                <g>
                  <rect x="70" y="210" width="60" height="8" rx="2" fill={modeData.ringColor} opacity="0.8" />
                  <rect x="85" y="200" width="8"  height="10" rx="1" fill={modeData.ringColor} opacity="0.6" transform="rotate(-35, 89, 205)" />
                  <rect x="107" y="200" width="8" height="10" rx="1" fill={modeData.ringColor} opacity="0.6" transform="rotate(35, 111, 205)" />
                </g>
              )}
              {/* Rocket */}
              <g transform={launched ? `translate(0, -500)` : 'translate(0,0)'} style={{ transition: launched ? 'transform 3s cubic-bezier(0.4,0,0.2,1)' : 'none' }}>
                <polygon points="100,120 88,200 112,200" fill={modeData.glow1} stroke={modeData.ringColor} strokeWidth="1.5" />
                <ellipse cx="100" cy="120" rx="12" ry="20" fill={modeData.glow2} stroke={modeData.ringColor} strokeWidth="1.5" />
                <ellipse cx="100" cy="125" rx="6" ry="6" fill={modeData.flameCore} opacity="0.8" />
                <polygon points="88,180 78,200 88,200" fill={modeData.ringColor} opacity="0.6" />
                <polygon points="112,180 122,200 112,200" fill={modeData.ringColor} opacity="0.6" />
                {/* Flame */}
                {isActive && (
                  <ellipse cx="100" cy="205" rx="8" ry="20" fill={modeData.ringColor} opacity="0.9" className="main-flame" style={{ filter: `drop-shadow(0 0 12px ${modeData.shadow})` }} />
                )}
              </g>
            </svg>
          </div>
        );
      }

      // ── BATARYA ───────────────────────────────────────────────────────────────
      case 'battery': {
        const fillH = (1 - smoothProgress/100) * 160;
        const fillColor = smoothProgress > 60 ? '#22c55e' : smoothProgress > 30 ? modeData.ringColor : '#ef4444';
        return (
          <div className="flex items-center justify-center h-full" style={cssVars}>
            <svg viewBox="0 0 100 220" width="100" height="220">
              <rect x="35" y="5" width="30" height="10" rx="4" fill={modeData.ringColor} opacity="0.7" />
              <rect x="10" y="15" width="80" height="190" rx="10" fill="none" stroke={modeData.ringColor} strokeWidth="3" style={{ filter: `drop-shadow(0 0 10px ${modeData.shadow})` }} />
              <rect x="16" y={205-fillH} width="68" height={fillH} rx="6" fill={fillColor} style={{ transition: 'all 0.5s ease', filter: `drop-shadow(0 0 8px ${fillColor})` }} />
              {isCmp && (
                <text x="50" y="115" textAnchor="middle" fontSize="24" fill="white" fontWeight="bold" className="battery-bolt">⚡</text>
              )}
            </svg>
          </div>
        );
      }

      // ── DÜŞEN BLOKLAR ─────────────────────────────────────────────────────────
      case 'blocks': {
        const filled = Math.floor((1 - smoothProgress/100) * 16);
        const cols = 4, rows = 4;
        const bW = 36, bH = 20, gap = 2;
        return (
          <div className="flex items-center justify-center h-full">
            <svg viewBox="0 0 160 100" width="220" height="140">
              {Array.from({length: rows}).map((_,r) => Array.from({length: cols}).map((_,c) => {
                const idx = r * cols + c;
                const isFilled = idx < filled;
                const colors = [modeData.particleColor, modeData.ringColor, modeData.flameCore];
                return (
                  <rect key={`${r}-${c}`} x={c*(bW+gap)} y={r*(bH+gap)} width={bW} height={bH} rx="3"
                    fill={isFilled ? colors[idx % 3] : 'rgba(255,255,255,0.05)'}
                    stroke={isFilled ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.1)'}
                    strokeWidth="1.5"
                    style={{ filter: isFilled ? `drop-shadow(0 0 6px ${colors[idx%3]})` : 'none', transition: 'all 0.4s ease' }} />
                );
              }))}
            </svg>
          </div>
        );
      }

      // ── İZOMETRİK İNŞAAT ──────────────────────────────────────────────────────
      case 'construction': {
        return (
          <div className="flex items-center justify-center h-full">
            <svg viewBox="-120 -120 240 240" width="220" height="220">
              {cityLayout.map(b => {
                const h = b.h * Math.max(0, Math.min(1, (growth - b.start) / (b.end - b.start)));
                if (h < 0.5) return null;
                const colors = b.id === 'main' ? { top: modeData.glow1, left: modeData.glow2, right: 'rgba(0,0,0,0.3)' } : isoSolid;
                return renderIsoBlock(b.x, b.y, 0, b.w, b.d, h, colors, modeData.ringColor, 0.5, b.id);
              })}
              {/* Ground */}
              {renderIsoBlock(-90, -90, -5, 180, 180, 5, { top: 'rgba(255,255,255,0.02)', left: 'rgba(0,0,0,0.5)', right: 'rgba(0,0,0,0.3)' }, 'none', 0, 'ground')}
            </svg>
          </div>
        );
      }

      // ── ERİYEN BUZ ────────────────────────────────────────────────────────────
      case 'icecube': {
        const melt = 1 - smoothProgress / 100;
        const iceH = 160 * (1 - melt * 0.7);
        const iceW = 100 + melt * 20;
        const pudW = 40 + melt * 80;
        return (
          <div className="flex flex-col items-center justify-end h-full pb-8">
            <svg viewBox="0 0 200 220" width="180" height="200">
              {/* Puddle */}
              <ellipse cx="100" cy="200" rx={pudW/2} ry={10} fill={modeData.glow1} opacity={0.6+melt*0.3} style={{ transition: 'all 0.5s ease' }} />
              {[0,1,2].map(i => (
                <ellipse key={i} cx="100" cy="200" rx={pudW/2*(1+i*0.3)} ry={10*(1+i*0.3)} fill="none" stroke={modeData.ringColor} strokeWidth="1" opacity={0.4-i*0.12} className="water-ripple" style={{ '--del': `${i*0.8}s` } as any} />
              ))}
              {/* Ice block */}
              <rect x={100-iceW/2} y={200-iceH} width={iceW} height={iceH} rx="8"
                fill={modeData.glow1} stroke={modeData.ringColor} strokeWidth="2"
                style={{ filter: `drop-shadow(0 0 15px ${modeData.shadow})`, transition: 'all 0.5s ease' }} />
              {/* Shine */}
              <rect x={100-iceW/2+8} y={200-iceH+10} width={iceW*0.25} height={iceH*0.6} rx="4" fill="rgba(255,255,255,0.15)" className="ice-inner-shine" />
              {/* Drips */}
              {[0,1].map(i => (
                <circle key={i} cx={100-15+i*30} cy={200-iceH} r="4" fill={modeData.particleColor} className="ice-drop"
                  style={{ '--dur': `${2+i}s`, '--del': `${i*0.7}s`, '--dist': `${iceH}px` } as any} />
              ))}
            </svg>
          </div>
        );
      }

      // ── VOLKAN ────────────────────────────────────────────────────────────────
      case 'volcano': {
        const erupting = isActive && smoothProgress < 30;
        return (
          <div className="flex items-center justify-end h-full flex-col pb-0" style={cssVars}>
            <svg viewBox="0 0 200 200" width="200" height="200" className={erupting ? 'volcano-shake-anim' : ''}>
              {erupting && [0,1,2,3].map(i => (
                <g key={i}>
                  <ellipse cx={100+Math.sin(i*90)*15} cy={60} rx="6" ry="6" fill={modeData.particleColor}
                    className="lava-bomb" style={{ '--dur': `${0.8+i*0.2}s`, '--tx': `${Math.sin(i*90)*60}px`, '--ty': `-${40+i*20}px` } as any} />
                </g>
              ))}
              {erupting && (
                <rect x="94" y="10" width="12" height="50" rx="6" fill={modeData.ringColor} opacity="0.9"
                  className="eruption-beam" style={{ filter: `drop-shadow(0 0 15px ${modeData.shadow})` }} />
              )}
              {/* Volcano body */}
              <polygon points="100,55 30,190 170,190" fill="linear-gradient" />
              <defs><linearGradient id="vol-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3f1515" /><stop offset="100%" stopColor="#1a0a0a" /></linearGradient></defs>
              <polygon points="100,55 30,190 170,190" fill="url(#vol-grad)" />
              {/* Lava flow */}
              <path d={`M 100 55 C 90 80, 75 100, 70 130 C 65 155, 60 170, 55 190`} fill="none" stroke={modeData.ringColor} strokeWidth="8" strokeLinecap="round" opacity={erupting ? 1 : 0.3} style={{ filter: `drop-shadow(0 0 10px ${modeData.shadow})`, transition: 'opacity 0.5s' }} />
              <path d={`M 100 55 C 110 80, 118 100, 120 130 C 124 155, 128 170, 132 190`} fill="none" stroke={modeData.particleColor} strokeWidth="5" strokeLinecap="round" opacity={erupting ? 0.8 : 0.2} style={{ transition: 'opacity 0.5s' }} />
              {/* Crater */}
              <ellipse cx="100" cy="58" rx="20" ry="8" fill="#0a0000" stroke={modeData.ringColor} strokeWidth="2" style={{ filter: erupting ? `drop-shadow(0 0 20px ${modeData.shadow})` : 'none' }} />
              {/* Smoke */}
              {!erupting && [0,1].map(i => (
                <ellipse key={i} cx={100+(i-0.5)*10} cy={40-i*15} rx={8+i*4} ry={8+i*4} fill="rgba(80,80,80,0.3)"
                  className="volcano-smoke" style={{ '--dx': `${(i-0.5)*20}px` } as any} />
              ))}
            </svg>
          </div>
        );
      }

      // ── DENİZANASI ────────────────────────────────────────────────────────────
      case 'jellyfish': {
        return (
          <div className="flex items-center justify-center h-full" style={{ position: 'relative', overflow: 'hidden' }}>
            <svg viewBox="0 0 200 240" width="180" height="220" style={{ overflow: 'visible' }}>
              <defs>
                <radialGradient id="jelly-grad" cx="50%" cy="30%">
                  <stop offset="0%" stopColor={modeData.flameCore} stopOpacity="0.6" />
                  <stop offset="100%" stopColor={modeData.glow2} stopOpacity="0.3" />
                </radialGradient>
              </defs>
              <g className="jelly-body">
                {/* Bell */}
                <path d="M 100 40 C 60 40, 30 70, 30 100 C 30 120, 100 130, 100 130 C 100 130, 170 120, 170 100 C 170 70, 140 40, 100 40 Z"
                  fill="url(#jelly-grad)" stroke={modeData.ringColor} strokeWidth="1.5" style={{ filter: `drop-shadow(0 0 20px ${modeData.shadow})` }} />
                {/* Inner pattern */}
                <path d="M 100 55 C 75 55, 55 75, 55 95 C 55 108, 100 115, 100 115 C 100 115, 145 108, 145 95 C 145 75, 125 55, 100 55 Z"
                  fill="none" stroke={modeData.ringColor} strokeWidth="0.8" opacity="0.5" />
                {/* Tentacles */}
                {[-30,-15,0,15,30].map((x,i) => (
                  <g key={i} className="tentacle" style={{ '--dur': `${2+i*0.4}s`, '--del': `${i*0.3}s` } as any}>
                    <path d={`M ${100+x} 128 C ${100+x+5} 155, ${100+x-5} 175, ${100+x} 200`}
                      fill="none" stroke={modeData.particleColor} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
                  </g>
                ))}
              </g>
            </svg>
          </div>
        );
      }

      // ── BÜYÜLEYİCİ İKSİR ─────────────────────────────────────────────────────
      case 'potion': {
        const liquidH = (1 - smoothProgress/100) * 120;
        return (
          <div className="flex items-center justify-center h-full" style={cssVars}>
            <svg viewBox="0 0 120 180" width="140" height="210" className="flask-glow">
              <defs>
                <clipPath id="flask-clip">
                  <path d="M 60 20 L 60 60 C 30 80, 15 110, 15 140 C 15 165, 35 175, 60 175 C 85 175, 105 165, 105 140 C 105 110, 90 80, 60 60 L 60 20 Z" />
                </clipPath>
              </defs>
              {/* Flask body */}
              <path d="M 60 20 L 60 60 C 30 80, 15 110, 15 140 C 15 165, 35 175, 60 175 C 85 175, 105 165, 105 140 C 105 110, 90 80, 60 60 L 60 20 Z"
                fill="rgba(255,255,255,0.04)" stroke={modeData.ringColor} strokeWidth="2" />
              {/* Liquid */}
              <rect x="15" y={175-liquidH} width="90" height={liquidH} fill={modeData.glow1} clipPath="url(#flask-clip)"
                className="potion-liquid" style={{ filter: `drop-shadow(0 0 10px ${modeData.shadow})` }} />
              {/* Bubbles */}
              {[0,1,2].map(i => (
                <circle key={i} cx={35+i*25} cy={165-liquidH/2} r={4+i*2} fill={modeData.particleColor} opacity="0.6"
                  className="potion-bubble" style={{ '--dur': `${1.5+i*0.5}s`, '--tx': `${(i-1)*10}px` } as any} />
              ))}
              {/* Neck */}
              <rect x="50" y="5" width="20" height="20" rx="3" fill="rgba(255,255,255,0.05)" stroke={modeData.ringColor} strokeWidth="1.5" />
              {/* Shine */}
              <path d="M 25 100 C 20 120, 18 140, 20 160" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
        );
      }

      // ── CYBERPUNK ─────────────────────────────────────────────────────────────
      case 'cyberpunk': {
        return (
          <div className="flex items-center justify-center h-full" style={{ position: 'relative', overflow: 'hidden' }}>
            <svg viewBox="0 0 200 200" width="200" height="200" style={{ overflow: 'visible' }}>
              {/* Buildings */}
              {[
                {x:10,w:30,h:120}, {x:45,w:20,h:80}, {x:70,w:35,h:150}, {x:110,w:25,h:100}, {x:140,w:30,h:130}, {x:175,w:20,h:90}
              ].map((b,i) => (
                <g key={i}>
                  <rect x={b.x} y={200-b.h} width={b.w} height={b.h} fill="#0a0a12" stroke={modeData.ringColor} strokeWidth="0.5" opacity="0.8" />
                  {Array.from({length: Math.floor(b.h/12)}).map((_,j) => (
                    j % 3 !== 0 && <rect key={j} x={b.x+4} y={200-b.h+j*12+3} width={4} height={4} fill={Math.random()>0.5 ? modeData.ringColor : modeData.particleColor} opacity="0.7" />
                  ))}
                  {i % 2 === 0 && <line x1={b.x+b.w/2} y1={200-b.h} x2={b.x+b.w/2} y2={200-b.h-15} stroke={modeData.ringColor} strokeWidth="1" className="cyber-neon" />}
                </g>
              ))}
              {/* Neon signs */}
              <rect x="75" y="55" width="50" height="15" rx="3" fill="none" stroke={modeData.ringColor} strokeWidth="1.5" className="cyber-neon" style={{ filter: `drop-shadow(0 0 8px ${modeData.shadow})` }} />
              <text x="100" y="66" textAnchor="middle" fontSize="8" fill={modeData.flameCore} fontFamily="monospace">VELAFLOW</text>
              {/* Rain */}
              {isActive && Array.from({length:15}).map((_,i) => (
                <line key={i} x1={10+i*13} y1={-5+(i*7)%30} x2={8+i*13} y2={15+(i*7)%30}
                  stroke={modeData.ringColor} strokeWidth="0.5" opacity="0.4"
                  className="cyber-rain" style={{ animationDuration: `${0.6+i*0.05}s`, animationDelay: `${i*0.1}s` }} />
              ))}
              {/* Ground */}
              <rect x="0" y="195" width="200" height="5" fill={modeData.glow1} />
            </svg>
          </div>
        );
      }

      // ── PRİZMA ────────────────────────────────────────────────────────────────
      case 'prism': {
        const beamAngle = (1 - smoothProgress/100) * 120;
        return (
          <div className="flex items-center justify-center h-full">
            <svg viewBox="0 0 200 200" width="200" height="200">
              {/* Prism */}
              <polygon points="100,30 150,130 50,130" fill={modeData.glow1} stroke={modeData.ringColor} strokeWidth="2"
                style={{ filter: `drop-shadow(0 0 15px ${modeData.shadow})` }} />
              {/* Input beam */}
              <line x1="30" y1="80" x2="75" y2="80" stroke="white" strokeWidth="3" strokeLinecap="round"
                style={{ filter: 'drop-shadow(0 0 8px white)' }} />
              {/* Output beams */}
              {[modeData.ringColor, modeData.particleColor, modeData.flameCore].map((c,i) => (
                <line key={i} x1="125" y1="80" x2={160+i*10} y2={60+i*25}
                  stroke={c} strokeWidth="2.5" strokeLinecap="round"
                  style={{ filter: `drop-shadow(0 0 8px ${c})`, opacity: smoothProgress < 5 ? 1 : 0.7 }} />
              ))}
              {/* Sparkle at prism */}
              <circle cx="100" cy="80" r="5" fill={modeData.flameCore} className="prism-spark"
                style={{ filter: `drop-shadow(0 0 12px ${modeData.flameCore})` }} />
            </svg>
          </div>
        );
      }

      // ── RUBİK KÜPÜ ────────────────────────────────────────────────────────────
      case 'rubik': {
        const solved = smoothProgress < 10;
        return (
          <div className="flex items-center justify-center h-full">
            <svg viewBox="-70 -80 200 200" width="200" height="200" className={solved ? 'rubik-solved' : 'rubik-float'}>
              {rubikCubies.map(c => {
                const isSolved = growth >= c.solveTime;
                const topC = isSolved ? c.solvedTop : c.scrambledTop;
                const rightC = isSolved ? c.solvedRight : c.scrambledRight;
                const leftC = isSolved ? c.solvedLeft : c.scrambledLeft;
                const s = 16, g = 1;
                const bx = c.x * (s+g) - 25, by = c.y * (s+g) - 25;
                const p = iso(bx, by, c.z * (s+g));
                return renderIsoBlock(bx, by, c.z*(s+g), s, s, s, { top: topC, left: leftC, right: rightC }, 'rgba(0,0,0,0.3)', 0.5, c.id);
              })}
            </svg>
          </div>
        );
      }

      // ── ZEN BAHÇESİ ───────────────────────────────────────────────────────────
      case 'zen': {
        const rakeLines = Math.floor((1 - smoothProgress/100) * 8);
        return (
          <div className="flex items-center justify-center h-full">
            <svg viewBox="0 0 200 160" width="200" height="160">
              {/* Sand */}
              <rect x="10" y="10" width="180" height="140" rx="8" fill="rgba(255,255,255,0.03)" stroke={modeData.ringColor} strokeWidth="1" opacity="0.5" />
              {/* Rake patterns */}
              {Array.from({length: rakeLines}).map((_,i) => (
                <path key={i} d={`M ${20+i*20} 20 C ${20+i*20-10} 80, ${20+i*20+10} 100, ${20+i*20} 140`}
                  fill="none" stroke={modeData.ringColor} strokeWidth="1" opacity="0.4"
                  style={{ filter: `drop-shadow(0 0 3px ${modeData.shadow})` }} />
              ))}
              {/* Stones */}
              <ellipse cx="80"  cy="90" rx="20" ry="14" fill={modeData.glow2} stroke={modeData.ringColor} strokeWidth="1.5" style={{ filter: `drop-shadow(0 0 10px ${modeData.shadow})` }} />
              <ellipse cx="140" cy="70" rx="14" ry="10" fill={modeData.glow1} stroke={modeData.ringColor} strokeWidth="1" />
              <ellipse cx="60"  cy="120" rx="10" ry="7" fill={modeData.glow2} stroke={modeData.ringColor} strokeWidth="1" opacity="0.7" />
              {/* Concentric rings around stones */}
              {[25,35,45].map(r => (
                <ellipse key={r} cx="80" cy="90" rx={r} ry={r*0.6} fill="none" stroke={modeData.ringColor} strokeWidth="0.5" opacity="0.2" />
              ))}
            </svg>
          </div>
        );
      }

      // ── LABİRENT ─────────────────────────────────────────────────────────────
      case 'maze': {
        const pathProgress = Math.floor((1 - smoothProgress/100) * mazeData.path.length);
        const cellSize = 13;
        const offX = 8, offY = 8;
        return (
          <div className="flex items-center justify-center h-full">
            <svg viewBox="0 0 190 190" width="190" height="190">
              {/* Walls */}
              {mazeData.walls.map((w,i) => (
                <line key={i} x1={offX+w[0]*cellSize} y1={offY+w[1]*cellSize} x2={offX+w[2]*cellSize} y2={offY+w[3]*cellSize}
                  stroke={modeData.ringColor} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
              ))}
              {/* Solved path */}
              {mazeData.path.slice(0, pathProgress).map((p,i) => (
                <circle key={i} cx={offX+p[0]*cellSize} cy={offY+p[1]*cellSize} r="2" fill={modeData.particleColor} opacity="0.6" />
              ))}
              {/* Light (player) */}
              {pathProgress > 0 && (
                <circle cx={offX+mazeData.path[pathProgress-1][0]*cellSize} cy={offY+mazeData.path[pathProgress-1][1]*cellSize} r="5"
                  fill={modeData.flameCore} style={{ filter: `drop-shadow(0 0 15px ${modeData.shadow})` }} className="maze-glow" />
              )}
              {/* Goal */}
              <circle cx={offX+12*cellSize} cy={offY+12*cellSize} r="6" fill={modeData.glow1} stroke={modeData.ringColor} strokeWidth="1.5" />
              <text x={offX+12*cellSize} y={offY+12*cellSize+4} textAnchor="middle" fontSize="8" fill={modeData.flameCore}>✦</text>
            </svg>
          </div>
        );
      }

      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center font-sans p-4 overflow-hidden" style={cssVars}>
      <svg width="0" height="0" className="absolute pointer-events-none">
        <filter id="goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur" />
          <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" result="goo" />
          <feBlend in="SourceGraphic" in2="goo" />
        </filter>
      </svg>

      <style dangerouslySetInnerHTML={{__html: `
        .focus-aura { animation: spin-slow 20s linear infinite; }
        .focus-aura-reverse { animation: spin-slow 25s linear infinite reverse; }
        @keyframes spin-slow { 100% { transform: rotate(360deg); } }
        @keyframes blob-float-1 { 0%,100%{transform:translate(0,0) scale(1);} 50%{transform:translate(40px,-40px) scale(1.2);} }
        @keyframes blob-float-2 { 0%,100%{transform:translate(0,0) scale(1);} 50%{transform:translate(-40px,40px) scale(1.3);} }
        .blob-1{animation:blob-float-1 18s ease-in-out infinite alternate;}
        .blob-2{animation:blob-float-2 22s ease-in-out infinite alternate;}
        .vinyl-record{animation:spin-record 2s linear infinite;}
        .vinyl-paused{animation-play-state:paused;}
        @keyframes spin-record{100%{transform:rotate(360deg);}}
        .music-note{position:absolute;font-size:16px;color:var(--flame-core);opacity:0;animation:float-note 3s ease-in infinite;filter:drop-shadow(0 0 5px var(--ring-color));}
        .n-1{left:20%;animation-delay:0s;} .n-2{left:50%;animation-delay:1.5s;font-size:20px;} .n-3{left:80%;animation-delay:0.7s;}
        @keyframes float-note{0%{transform:translateY(100px) scale(0.5);opacity:0;}20%{opacity:1;}80%{opacity:0.8;}100%{transform:translateY(-100px) scale(1.5) rotate(20deg);opacity:0;}}
        .shishi-drop{animation:water-drop 2s infinite ease-in;}
        @keyframes water-drop{0%{transform:translateY(0);opacity:1;}100%{transform:translateY(30px);opacity:0;}}
        .candle-flame-core{transform-origin:bottom center;animation:flicker-core 0.08s ease-in-out infinite alternate;}
        .candle-flame-outer{transform-origin:bottom center;animation:flicker-outer 0.12s ease-in-out infinite alternate;filter:blur(3px);}
        @keyframes flicker-core{0%{transform:scaleX(0.9) scaleY(0.95) rotate(-1deg);}100%{transform:scaleX(1.1) scaleY(1.05) rotate(1deg);}}
        @keyframes flicker-outer{0%{transform:scaleX(0.8) scaleY(0.9) rotate(-3deg);opacity:0.7;}100%{transform:scaleX(1.2) scaleY(1.1) rotate(3deg);opacity:1;}}
        .candle-drip{animation:wax-drip var(--dur) infinite ease-in;animation-delay:var(--del);}
        @keyframes wax-drip{0%{transform:translateY(0) scale(1);opacity:1;}70%{transform:translateY(var(--dist)) scale(0.8);opacity:0;}100%{transform:translateY(var(--dist)) scale(0);opacity:0;}}
        .water-ripple{transform-origin:center;animation:ripple-out 2s infinite ease-out;animation-delay:var(--del);}
        @keyframes ripple-out{0%{transform:scale(0.5);opacity:0.8;stroke-width:3;}100%{transform:scale(1.5);opacity:0;stroke-width:0;}}
        .ice-drop{animation:ice-droplet var(--dur) infinite ease-in;animation-delay:var(--del);}
        @keyframes ice-droplet{0%{transform:translateY(0) scale(1);opacity:1;}50%{transform:translateY(var(--dist)) scale(1.2);opacity:0.8;}100%{transform:translateY(var(--dist)) scale(0);opacity:0;}}
        .ice-inner-shine{animation:ice-shine 3s infinite alternate ease-in-out;}
        @keyframes ice-shine{0%{opacity:0.2;}100%{opacity:0.6;}}
        .jelly-body{animation:jelly-swim 5s ease-in-out infinite alternate;transform-origin:center top;}
        @keyframes jelly-swim{0%{transform:translateY(15px) scaleY(0.95) scaleX(1.05);}100%{transform:translateY(-15px) scaleY(1.05) scaleX(0.95);}}
        .tentacle{animation:jelly-sway var(--dur) ease-in-out infinite alternate;transform-origin:top center;animation-delay:var(--del);}
        @keyframes jelly-sway{0%{transform:rotate(-15deg);}100%{transform:rotate(15deg);}}
        .maze-glow{filter:drop-shadow(0 0 15px var(--ring-color));}
        .prism-spark{animation:prism-spark-pulse 0.5s infinite alternate;transform-origin:center;}
        @keyframes prism-spark-pulse{0%{transform:scale(0.8);opacity:0.8;filter:drop-shadow(0 0 5px var(--flame-core));}100%{transform:scale(1.5);opacity:1;filter:drop-shadow(0 0 15px var(--flame-core));}}
        .rubik-float{animation:rubik-bob 4s ease-in-out infinite;}
        @keyframes rubik-bob{0%,100%{transform:translateY(0px);}50%{transform:translateY(-15px);}}
        .rubik-solved{animation:rubik-glow 2s ease-out infinite alternate;}
        @keyframes rubik-glow{0%{filter:drop-shadow(0 0 10px var(--ring-color));}100%{filter:drop-shadow(0 0 40px var(--flame-core));}}
        .blackhole-swirl{animation:spin-slow 10s linear infinite;}
        @keyframes spiral-in{
          0%{transform:translate(-50%,-50%) translate(var(--startX),var(--startY)) scale(1);opacity:0;}
          10%{opacity:1;}
          100%{transform:translate(-50%,-50%) translate(0,0) scale(0.1);opacity:0;}
        }
        .gear-spin{animation:spin var(--speed) linear infinite;}
        .gear-spin-reverse{animation:spin-reverse var(--speed) linear infinite;}
        @keyframes spin{100%{transform:rotate(360deg);}}
        @keyframes spin-reverse{100%{transform:rotate(-360deg);}}
        .main-flame{animation:flame-flicker 0.05s infinite alternate;transform-origin:top center;}
        @keyframes flame-flicker{0%{transform:scaleY(0.9) scaleX(0.95);opacity:0.8;}100%{transform:scaleY(1.2) scaleX(1.05);opacity:1;}}
        .bomb-fuse{transition:stroke-dashoffset 0.1s linear;}
        .eruption-beam{transform-origin:bottom;animation:erupt-beam 1.5s ease-out forwards;}
        @keyframes erupt-beam{0%{transform:scaleY(0);opacity:0;}10%{transform:scaleY(1);opacity:1;}100%{transform:scaleY(1.2);opacity:0;}}
        .lava-bomb{animation:bomb-shoot var(--dur) cubic-bezier(0.25,1,0.5,1) forwards;}
        @keyframes bomb-shoot{0%{transform:translate(0,0) scale(1);opacity:1;}100%{transform:translate(var(--tx),var(--ty)) scale(0);opacity:0;}}
        .volcano-smoke{position:absolute;width:25px;height:25px;background:rgba(50,50,50,0.5);border-radius:50%;filter:blur(5px);opacity:0;animation:v-smoke 3s ease-out infinite;}
        @keyframes v-smoke{0%{transform:translate(0,0) scale(0.5);opacity:0.6;}100%{transform:translate(var(--dx),-80px) scale(2);opacity:0;}}
        .volcano-shake-anim{animation:volcano-shake 0.1s ease-in-out 15;}
        @keyframes volcano-shake{0%,100%{transform:translate(0,0);}20%{transform:translate(-3px,3px);}40%{transform:translate(3px,-3px);}60%{transform:translate(-3px,-3px);}80%{transform:translate(3px,3px);}}
        .cyber-neon{animation:neon-flicker 4s infinite alternate;}
        @keyframes neon-flicker{0%,18%,22%,25%,53%,57%,100%{opacity:1;}20%,24%,55%{opacity:0.2;}}
        .cyber-rain{animation:cyber-rain-fall linear infinite;}
        @keyframes cyber-rain-fall{0%{transform:translateY(0);}100%{transform:translateY(350px);}}
        .potion-bubble{position:absolute;background:rgba(255,255,255,0.6);border-radius:50%;animation:p-bubble-rise var(--dur) linear infinite;}
        @keyframes p-bubble-rise{0%{transform:translate(0,0) scale(1);opacity:1;}100%{transform:translate(var(--tx),-120px) scale(1.5);opacity:0;}}
        .hide-scrollbar::-webkit-scrollbar{display:none;}
        .hide-scrollbar{-ms-overflow-style:none;scrollbar-width:none;}
        .mask-edges-y{-webkit-mask-image:linear-gradient(to bottom,transparent,black 15%,black 85%,transparent);mask-image:linear-gradient(to bottom,transparent,black 15%,black 85%,transparent);}
        .text-glow{background:linear-gradient(180deg,#ffffff 0%,rgba(255,255,255,0.3) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0px 10px 20px var(--flame-shadow));}
        .timer-breathe{animation:text-breathe 4s ease-in-out infinite alternate;}
        @keyframes text-breathe{0%{transform:scale(1);filter:drop-shadow(0px 10px 20px var(--flame-shadow));}100%{transform:scale(1.02);filter:drop-shadow(0px 15px 35px var(--flame-shadow));}}
        .glass-panel{position:relative;overflow:hidden;}
        .glass-panel::after{content:'';position:absolute;top:0;left:-150%;width:50%;height:100%;background:linear-gradient(to right,transparent,rgba(255,255,255,0.2),transparent);transform:skewX(-30deg);animation:premium-shine 8s infinite;pointer-events:none;}
        @keyframes premium-shine{0%,60%{left:-150%;}100%{left:200%;}}
        input[type=range]{-webkit-appearance:none;width:100%;background:transparent;}
        input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;height:20px;width:20px;border-radius:50%;background:#fff;cursor:pointer;margin-top:-8px;box-shadow:0 0 10px rgba(0,0,0,0.5);}
        input[type=range]::-webkit-slider-runnable-track{width:100%;height:4px;cursor:pointer;background:rgba(255,255,255,0.2);border-radius:2px;}
        input[type=range]:focus{outline:none;}
        .lava-glass{border-radius:50% 50% 30% 30%/60% 60% 30% 30%;background:linear-gradient(135deg,rgba(255,255,255,0.08) 0%,rgba(255,255,255,0.01) 100%);border:2px solid rgba(255,255,255,0.15);border-top:1px solid rgba(255,255,255,0.3);border-left:1px solid rgba(255,255,255,0.2);box-shadow:inset 10px 0 20px rgba(255,255,255,0.1),inset -10px 0 20px rgba(0,0,0,0.5),0 20px 40px rgba(0,0,0,0.8);position:relative;overflow:hidden;backdrop-filter:blur(2px);z-index:20;}
        .lava-blobs-container{position:absolute;inset:-20px;filter:url('#goo');padding:20px;}
        .lava-blob-base{position:absolute;bottom:0;height:50px;background:var(--flame-core);border-radius:50%;transition:background 1s ease,filter 1s ease;}
        .lava-blob{position:absolute;background:var(--flame-core);border-radius:50%;transform-origin:center;transition:background 1s ease,filter 1s ease;}
        .lava-blob.active-glow{filter:brightness(1.2);background:var(--particle-color);}
        .blob-1{width:55px;height:55px;left:35px;bottom:10px;animation:float-lava-1 14s cubic-bezier(0.4,0.1,0.6,0.9) infinite;}
        .blob-2{width:40px;height:40px;left:65px;bottom:20px;animation:float-lava-2 18s cubic-bezier(0.4,0.1,0.6,0.9) infinite;animation-delay:3s;}
        .blob-3{width:30px;height:30px;left:45px;bottom:15px;animation:float-lava-3 22s cubic-bezier(0.4,0.1,0.6,0.9) infinite;animation-delay:7s;}
        .blob-4{width:20px;height:20px;left:75px;bottom:25px;animation:float-lava-4 12s cubic-bezier(0.4,0.1,0.6,0.9) infinite;animation-delay:1.5s;}
        @keyframes float-lava-1{0%,100%{transform:translateY(10px) scale(1.2);}50%{transform:translateY(-180px) scale(0.8);}}
        @keyframes float-lava-2{0%,100%{transform:translateY(20px) scale(0.9);}50%{transform:translateY(-160px) scale(1.3);}}
        @keyframes float-lava-3{0%,100%{transform:translateY(15px) scale(1);}50%{transform:translateY(-150px) scale(1.1);}}
        @keyframes float-lava-4{0%,100%{transform:translateY(5px) scale(1.1);}50%{transform:translateY(-190px) scale(0.9);}}
        .lava-paused .lava-blob{animation-play-state:paused;}
        .lava-overdrive-glow{position:absolute;inset:0;background:var(--flame-core);opacity:0.1;filter:blur(20px);animation:lava-pulse-glow 1s infinite alternate;z-index:10;}
        @keyframes lava-pulse-glow{0%{opacity:0.1;}100%{opacity:0.4;}}
        .particle{position:absolute;bottom:0;background:var(--particle-color);border-radius:50%;opacity:0;box-shadow:0 0 15px 4px var(--particle-color);}
        .particles-active .particle{animation:drift-up var(--duration) cubic-bezier(0.25,0.46,0.45,0.94) infinite;animation-delay:var(--delay);}
        @keyframes drift-up{0%{transform:translateY(0) scale(1) translateX(0);opacity:0;}15%{opacity:1;transform:translateY(-40px) scale(1.3) translateX(calc(10px * var(--drift)));}50%{transform:translateY(-120px) scale(0.8) translateX(calc(-15px * var(--drift)));}80%{opacity:0.2;}100%{transform:translateY(-260px) scale(0) translateX(calc(25px * var(--drift)));opacity:0;}}
      `}} />

      {/* Device frame */}
      <div className={`w-full max-w-[410px] h-[880px] rounded-[64px] shadow-[0_40px_120px_rgba(0,0,0,0.9),inset_0_0_0_1px_rgba(255,255,255,0.1)] relative overflow-hidden flex flex-col transition-all duration-1000 ${modeData.baseBg} border-[10px] border-[#050505]`}>

        {/* Settings overlay */}
        <div className={`absolute inset-0 z-50 bg-[#050505]/85 backdrop-blur-3xl flex flex-col px-6 py-14 transition-all duration-500 ease-out ${isSettingsOpen ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none translate-y-10'}`}>
          <div className="flex justify-between items-center mb-6 mt-4 px-2 shrink-0">
            <h2 className="text-3xl font-light text-white tracking-widest">Ayarlar</h2>
            <button onClick={() => setIsSettingsOpen(false)} className="p-3 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] transition-all text-white/70"><X size={24} /></button>
          </div>
          <div className="flex flex-col gap-8 overflow-y-auto flex-1 hide-scrollbar px-2 pb-24">
            <div className="flex flex-col gap-4">
              <h3 className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase ml-1">Süreler</h3>
              {Object.keys(MODES_UI).map(key => {
                const mode = MODES_UI[key];
                const Icon = mode.icon;
                return (
                  <div key={key} className="bg-white/[0.02] p-5 rounded-3xl border border-white/[0.05]">
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl" style={{ backgroundColor: mode.glow1 }}><Icon size={18} className="text-white" /></div>
                        <span className="text-white/90 font-medium tracking-wide">{mode.label}</span>
                      </div>
                      <span className="text-xl font-light tabular-nums" style={{ color: mode.ringColor }}>{durations[key]} dk</span>
                    </div>
                    <input type="range" min="1" max="120" value={durations[key]} onChange={e => handleDurationChange(key, e.target.value)} />
                  </div>
                );
              })}
            </div>
          </div>
          <div className="absolute bottom-8 left-8 right-8 shrink-0">
            <button onClick={() => setIsSettingsOpen(false)} className="w-full py-4 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white font-medium tracking-wider backdrop-blur-md transition-all shadow-[0_10px_20px_rgba(0,0,0,0.5)]">Kapat</button>
          </div>
        </div>

        {/* Screen glass */}
        <div className="absolute inset-0 rounded-[54px] shadow-[inset_0_0_30px_rgba(255,255,255,0.03)] z-40 pointer-events-none" />
        <div className="absolute inset-0 z-[1] opacity-[0.06] pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%221%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E")' }} />

        {/* BG glows */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none mix-blend-screen opacity-80">
          <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[350px] h-[350px] opacity-20 focus-aura">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <circle cx="50" cy="50" r="48" stroke={modeData.ringColor} strokeWidth="0.5" fill="none" strokeDasharray="4 6" />
            </svg>
          </div>
          <div className={`absolute top-0 left-[-20%] w-[120%] h-[70%] rounded-full blur-[120px] transition-colors duration-1000 blob-1 ${isActive ? '' : 'opacity-30'}`} style={{ background: `radial-gradient(ellipse, ${modeData.glow1} 0%, transparent 60%)` }} />
          <div className={`absolute top-[20%] right-[-30%] w-[100%] h-[60%] rounded-full blur-[100px] transition-colors duration-1000 blob-2 ${isActive ? '' : 'opacity-30'}`} style={{ background: `radial-gradient(circle, ${modeData.glow2} 0%, transparent 70%)` }} />
        </div>

        {/* Top bar */}
        <div className="flex justify-between items-center p-8 pt-16 relative z-20">
          <div className="flex items-center gap-3">
            <Sparkles size={26} className={modeData.textColor} style={{ filter: `drop-shadow(0 0 12px ${modeData.shadow})` }} />
            <h1 className="text-[26px] font-serif text-white tracking-[0.1em] italic">Vela<span className="font-sans not-italic font-light opacity-50 text-[22px] tracking-[0.2em] ml-1">Flow</span></h1>
          </div>
          <button onClick={() => setIsSettingsOpen(true)} className="p-4 rounded-full bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.06] transition-all text-white/80 backdrop-blur-3xl shadow-[0_8px_20px_rgba(0,0,0,0.5)]">
            <Settings size={22} strokeWidth={1.5} />
          </button>
        </div>

        {/* Mode selector */}
        <div className="flex justify-center px-5 relative z-20 mt-2">
          <div className="glass-panel flex bg-[#0a0a0a]/60 p-1.5 rounded-[36px] backdrop-blur-3xl border border-white/[0.08] w-full justify-between shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
            {Object.values(MODES_UI).map(mode => {
              const Icon = mode.icon;
              const isSelected = currentMode === mode.id;
              return (
                <button key={mode.id} onClick={() => changeMode(mode.id)}
                  className={`flex-1 flex flex-col items-center py-3.5 px-1 rounded-[28px] transition-all duration-500 ease-out relative overflow-hidden ${isSelected ? 'bg-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.4)] border border-white/[0.06]' : 'opacity-40 scale-95 hover:opacity-80 hover:bg-white/5'}`}>
                  {isSelected && <div className="absolute inset-0 bg-gradient-to-b from-white/[0.1] to-transparent pointer-events-none" />}
                  <Icon size={22} strokeWidth={isSelected ? 2.5 : 1.5} className={isSelected ? modeData.textColor : 'text-white/70'} style={isSelected ? { filter: `drop-shadow(0 0 10px ${modeData.shadow})` } : {}} />
                  <span className={`text-[10px] mt-2.5 font-bold tracking-widest uppercase ${isSelected ? 'text-white' : 'text-white/70'}`}>{mode.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Timer */}
        <div className="flex flex-col items-center mt-10 relative z-30 pointer-events-none">
          <h2 className={`text-[7rem] leading-[0.85] font-extralight tracking-tighter tabular-nums text-glow transition-all duration-1000 ${isActive ? 'timer-breathe' : ''}`} style={{ '--flame-shadow': modeData.shadow } as any}>
            {formatTime(timeLeft)}
          </h2>
          <div className="flex flex-col items-center mt-6 h-6">
            <div className={`flex items-center gap-1.5 text-white/50 transition-all duration-700 ${isActive && timeLeft > 0 ? 'opacity-100' : 'opacity-0'}`}>
              <Clock size={14} />
              <span className="text-[12px] tracking-wider font-semibold">Bitiş: {getEndTime()}</span>
            </div>
          </div>
        </div>

        {/* Theme dock — right side vertical */}
        <div className="absolute right-3 top-[30%] h-[320px] w-16 z-50 flex flex-col items-center pointer-events-auto">
          <div className="w-full h-full mask-edges-y relative">
            <div className="flex flex-col gap-4 overflow-y-auto hide-scrollbar snap-y snap-mandatory h-full w-full py-2">
              {Object.values(THEMES).map(theme => {
                const ThemeIcon = theme.icon;
                const isSelected = currentTheme === theme.id;
                return (
                  <button key={theme.id} onClick={e => {
                    setCurrentTheme(theme.id);
                    e.currentTarget.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                    className={`flex-none w-12 h-12 mx-auto rounded-2xl flex items-center justify-center transition-all duration-300 snap-center
                      ${isSelected ? 'bg-white/20 shadow-[0_0_15px_rgba(255,255,255,0.3)] border border-white/40 scale-110' : 'bg-[#0a0a0a]/60 border border-white/10 opacity-40 hover:opacity-100 hover:scale-105 backdrop-blur-md'}`}
                    title={theme.label}>
                    <ThemeIcon size={20} className={isSelected ? 'text-white' : 'text-white/60'} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Theme visualization */}
        <div className="flex-1 flex items-center justify-center relative z-20 overflow-hidden pr-16" style={{ minHeight: 0 }}>
          {renderTheme()}
          {/* Floating particles */}
          <div className={`absolute inset-0 pointer-events-none ${isActive ? 'particles-active' : ''}`}>
            {particles.map(p => (
              <div key={p.id} className="particle" style={{ left: p.left, width: p.size, height: p.size, '--duration': p.animationDuration, '--delay': p.animationDelay, '--drift': p.driftDirection } as any} />
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 pb-14 relative z-20">
          <button onClick={resetTimer}
            className="p-4 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-white/60 hover:text-white transition-all backdrop-blur-3xl shadow-[0_8px_20px_rgba(0,0,0,0.4)]">
            <RotateCcw size={22} strokeWidth={1.5} />
          </button>
          <button onClick={toggleTimer}
            className="w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 shadow-[0_20px_50px_rgba(0,0,0,0.6)] active:scale-95"
            style={{ background: `radial-gradient(circle at 35% 35%, rgba(255,255,255,0.25), rgba(255,255,255,0.05))`, border: `2px solid ${modeData.ringColor}`, boxShadow: `0 0 40px ${modeData.glow1}, 0 20px 50px rgba(0,0,0,0.6)` }}>
            {isActive
              ? <Pause size={36} strokeWidth={2} className="text-white" style={{ filter: `drop-shadow(0 0 12px ${modeData.shadow})` }} />
              : <Play  size={36} strokeWidth={2} className="text-white ml-1" style={{ filter: `drop-shadow(0 0 12px ${modeData.shadow})` }} />}
          </button>
          <div className="p-4 rounded-full bg-white/[0.04] border border-white/[0.08] text-white/40 backdrop-blur-3xl shadow-[0_8px_20px_rgba(0,0,0,0.4)]">
            <Sun size={22} strokeWidth={1.5} />
          </div>
        </div>
      </div>
    </div>
  );
}
