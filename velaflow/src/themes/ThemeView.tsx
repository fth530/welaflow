import { useMemo, type CSSProperties, type ReactElement } from 'react';
import type { ThemeProps } from '../types';
import { treeBranches, treeLeaves, mazeWalls, mazePath, cityLayout } from '../constants/animationData';

interface ThemeViewProps extends ThemeProps {
  currentTheme: string;
  getOrigamiPoints: (polyId: string) => string;
}

const iso = (x: number, y: number, z: number) => {
  const angle = Math.PI / 6;
  return { x: (x - y) * Math.cos(angle), y: (x + y) * Math.sin(angle) - z };
};
const isoSolid = { top: '#2c2c35', left: '#1e1e24', right: '#0f0f13' };

const renderIsoBlock = (x: number, y: number, z: number, w: number, d: number, h: number, colors: { top: string; left: string; right: string }, stroke = 'none', strokeWidth = 0, key: string): ReactElement | null => {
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

const renderGear = (x: number, y: number, radius: number, teeth: number, color: string, isReverse: boolean, speed: number, baseRotation: number, key: string, isActive: boolean): ReactElement => {
  const rects = [];
  for (let i = 0; i < teeth / 2; i++) {
    rects.push(<rect key={i} x={-radius * 1.15} y={-radius * 0.15} width={radius * 2.3} height={radius * 0.3} rx="2" fill={color} transform={`rotate(${(180 / (teeth / 2)) * i})`} />);
  }
  return (
    <g key={key} transform={`translate(${x}, ${y})`}>
      <g className={isReverse ? 'gear-spin-reverse' : 'gear-spin'} style={{ '--speed': `${speed}s`, animationPlayState: isActive ? 'running' : 'paused' } as CSSProperties}>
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

export function ThemeView({ currentTheme, modeData, smoothProgress, fractalTime, isActive, timeLeft, isCmp, formatTime, getOrigamiPoints }: ThemeViewProps): ReactElement | null {
  const blackHoleParticles = useMemo(() => Array.from({ length: 45 }).map((_, i) => {
    const angle = Math.random() * Math.PI * 2;
    const distance = 80 + Math.random() * 120;
    return { id: i, tx: `${Math.cos(angle) * distance}px`, ty: `${Math.sin(angle) * distance}px`, delay: Math.random() * 3, duration: 2 + Math.random() * 3, size: `${1 + Math.random() * 3}px` };
  }), []);

  const rubikCubies = useMemo(() => {
    const cubies: Array<{id:string;x:number;y:number;z:number;solveTime:number;scrambledFaces:string[]}> = [];
    const baseColors = ['#f4f4f5','#f97316','#0ea5e9','#ef4444','#22c55e','#eab308'];
    let cIdx = 0;
    for (let z = 0; z < 3; z++) for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) {
      if (x === 1 && y === 1 && z === 1) continue; // hidden center cubie
      cIdx++;
      cubies.push({
        id: `c_${x}_${y}_${z}`, x, y, z,
        solveTime: 5 + ((x * 17 + y * 23 + z * 31) % 90),
        scrambledFaces: Array.from({ length: 6 }, (_, fi) => baseColors[(cIdx * 7 + fi * 5 + 3) % 6]),
      });
    }
    return cubies;
  }, []);

  const cssVars = {
    '--flame-core': modeData.flameCore,
    '--ring-color': modeData.ringColor,
    '--particle-color': modeData.particleColor,
    '--flame-shadow': modeData.shadow,
    '--glow-size': isActive ? '20px' : '8px',
  } as CSSProperties;

  switch (currentTheme) {
    case 'candle': {
      const meltPct = 1 - smoothProgress / 100;
      const candleH = 160 - meltPct * 80;
      return (
        <div className="relative flex flex-col items-center justify-end h-full">
          <div className="relative flex flex-col items-center">
            <div className="relative mb-0" style={{ width: 40, height: 60 }}>
              <div className="candle-flame-outer absolute inset-0 rounded-full" style={{ background: `radial-gradient(ellipse at 50% 80%, ${modeData.ringColor}, transparent)`, borderRadius: '50% 50% 30% 30%' }} />
              <div className="candle-flame-core absolute" style={{ left: '25%', right: '25%', bottom: '10%', top: '20%', background: `radial-gradient(ellipse at 50% 80%, ${modeData.flameCore}, ${modeData.particleColor}, ${modeData.ringColor})`, borderRadius: '50% 50% 30% 30%', boxShadow: `0 0 30px 10px ${modeData.glow1}` }} />
            </div>
            <div className="relative" style={{ width: 44, height: candleH, background: `linear-gradient(to right, rgba(255,255,255,0.05), rgba(255,255,255,0.15), rgba(255,255,255,0.05))`, backgroundColor: '#1a1a2e', borderRadius: 4, borderTop: `3px solid ${modeData.flameCore}`, boxShadow: `0 0 20px ${modeData.glow1}` }}>
              {[0,1,2].map(i => (
                <div key={i} className="candle-drip absolute" style={{ left: `${20 + i*25}%`, top: 0, width: 6, height: 20, background: modeData.flameCore, borderRadius: '0 0 50% 50%', '--dur': `${3+i*1.5}s`, '--del': `${i*1.2}s`, '--dist': `${20+i*8}px` } as CSSProperties} />
              ))}
            </div>
            <div style={{ width: 70, height: 8, background: '#27272a', borderRadius: 4, marginTop: -2 }} />
          </div>
        </div>
      );
    }

    case 'hourglass': {
      const fill = smoothProgress / 100;
      const topSand = 1 - fill;  // top drains as time passes
      const botSand = fill;      // bottom fills as sand falls
      return (
        <div className="flex items-center justify-center h-full">
          <svg viewBox="0 0 100 180" width="140" height="240">
            <defs>
              <linearGradient id="hg-glass" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="rgba(255,255,255,0.15)" />
                <stop offset="50%" stopColor="rgba(255,255,255,0.05)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
              </linearGradient>
              <clipPath id="top-clip"><rect x="10" y="5" width="80" height="82" /></clipPath>
              <clipPath id="bot-clip"><rect x="10" y="93" width="80" height="82" /></clipPath>
            </defs>
            <rect x="5" y="0" width="90" height="8" rx="4" fill={modeData.ringColor} opacity="0.8" />
            <rect x="5" y="172" width="90" height="8" rx="4" fill={modeData.ringColor} opacity="0.8" />
            <line x1="10" y1="8" x2="50" y2="88" stroke={modeData.ringColor} strokeWidth="2" opacity="0.4" />
            <line x1="90" y1="8" x2="50" y2="88" stroke={modeData.ringColor} strokeWidth="2" opacity="0.4" />
            <line x1="10" y1="172" x2="50" y2="92" stroke={modeData.ringColor} strokeWidth="2" opacity="0.4" />
            <line x1="90" y1="172" x2="50" y2="92" stroke={modeData.ringColor} strokeWidth="2" opacity="0.4" />
            <polygon points={`10,8 90,8 ${50+(topSand*40)},${8+(topSand*78)} ${50-(topSand*40)},${8+(topSand*78)}`} fill={modeData.particleColor} opacity="0.8" clipPath="url(#top-clip)" />
            <polygon points={`${50-(botSand*40)},${172-(botSand*78)} ${50+(botSand*40)},${172-(botSand*78)} 90,172 10,172`} fill={modeData.particleColor} opacity="0.9" clipPath="url(#bot-clip)" />
            {isActive && fill > 0.02 && (
              <circle cx="50" cy="90" r="2" fill={modeData.flameCore} opacity="0.9" className="shishi-drop" />
            )}
            <polygon points="10,8 90,8 50,88" fill="url(#hg-glass)" clipPath="url(#top-clip)" />
            <polygon points="10,172 90,172 50,92" fill="url(#hg-glass)" clipPath="url(#bot-clip)" />
          </svg>
        </div>
      );
    }

    case 'origami': {
      const foldProgress = smoothProgress / 100;
      const polyColors = [modeData.ringColor, modeData.particleColor, modeData.ringColor, modeData.particleColor];
      const polyOpacity = [0.75, 0.75, 0.55, 0.55];
      return (
        <div className="flex items-center justify-center h-full">
          <svg viewBox="0 0 100 100" width="200" height="200" style={{ overflow: 'visible' }}>
            <defs>
              <filter id="origami-glow">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            {/* Blurred glow layer — mirrors iOS shadow canvas */}
            <g style={{ filter: 'blur(8px)', opacity: 0.35 }}>
              {(['poly1','poly2','poly3','poly4'] as const).map((id, i) => (
                <polygon key={id} points={getOrigamiPoints(id)} fill={polyColors[i]} />
              ))}
            </g>
            {/* Main panels */}
            {(['poly1','poly2','poly3','poly4'] as const).map((id, i) => (
              <polygon key={id} points={getOrigamiPoints(id)}
                fill={polyColors[i]}
                stroke={modeData.flameCore} strokeWidth="0.6"
                opacity={polyOpacity[i]} />
            ))}
            {/* Fold crease highlight */}
            <polygon points={getOrigamiPoints('poly1')} fill="none"
              stroke="rgba(255,255,255,0.18)" strokeWidth="0.4" />
            {/* Center focal dot */}
            <circle cx="50" cy="50" r={2 + foldProgress * 2}
              fill={modeData.flameCore}
              style={{ filter: `drop-shadow(0 0 ${4 + foldProgress * 8}px ${modeData.shadow})` }} />
          </svg>
        </div>
      );
    }

    case 'tree': {
      const sp = smoothProgress;
      return (
        <div className="flex items-center justify-center h-full">
          <svg viewBox="0 0 200 300" width="160" height="240" style={{ overflow: 'visible' }}>
            {treeBranches.map(b => {
              const t = Math.max(0, Math.min(1, (sp - b.s) / (b.e - b.s)));
              const dashoffset = (1 - t) * 1000;
              return (
                <path key={b.id} d={b.d} fill="none" stroke={modeData.ringColor} strokeWidth={b.w}
                  strokeLinecap="round" strokeDasharray="1000" strokeDashoffset={dashoffset}
                  style={{ filter: `drop-shadow(0 0 6px ${modeData.shadow})`, transition: 'stroke-dashoffset 0.5s ease' }} />
              );
            })}
            {treeLeaves.map((leaf, i) => {
              const t = Math.max(0, Math.min(1, (sp - leaf.s) / (leaf.e - leaf.s)));
              const sc = t * (2 - t) * leaf.sc;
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

    case 'lava': {
      const lp = smoothProgress / 100;
      const speedF = Math.max(0.28, 1 - lp * 0.72);
      const baseDurs = [14, 18, 22, 12];
      return (
        <div className="flex flex-col items-center justify-center h-full gap-0" style={cssVars}>
          <div style={{ width: 60, height: 14, background: 'linear-gradient(to right, #27272a, #52525b, #27272a)', borderRadius: '6px 6px 0 0', border: '1px solid #18181b' }} />
          <div className={`lava-glass ${!isActive ? 'lava-paused' : ''}`}
            style={{ width: 90, height: 200, filter: lp > 0.1 ? `drop-shadow(0 0 ${lp * 22}px ${modeData.flameCore})` : 'none' }}>
            <div className="lava-blobs-container">
              <div className="lava-blob-base" style={{ left: 12, right: 12 }} />
              {[1,2,3,4].map(i => (
                <div key={i} className={`lava-blob blob-${i} ${isCmp ? 'active-glow' : ''}`}
                  style={{
                    animationDuration: `${baseDurs[i-1] * speedF}s`,
                    background: lp > 0.65 ? modeData.particleColor : lp > 0.35 ? modeData.flameCore : modeData.ringColor,
                    transform: `scale(${1 + lp * 0.38})`,
                  }} />
              ))}
            </div>
            {/* Heat shimmer at bottom — intensifies with progress */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              height: `${20 + lp * 40}px`,
              background: `var(--flame-core)`,
              opacity: 0.05 + lp * 0.12,
              filter: 'blur(8px)',
              borderRadius: '0 0 30% 30%',
              pointerEvents: 'none'
            }} />
            {isCmp && <div className="lava-overdrive-glow" />}
          </div>
          <div style={{ width: 100, height: 28, background: 'linear-gradient(to right, #18181b, #3f3f46, #18181b)', borderRadius: '0 0 15px 15px', border: '1px solid #09090b' }} />
        </div>
      );
    }

    case 'vinyl': {
      const vp = smoothProgress / 100;
      const recordSpeed = Math.max(0.5, 3 - vp * 2.5);
      const needleAngle = Math.PI * 0.68 + vp * Math.PI * 0.22;
      const armLen = 101;
      const pivotX = 170, pivotY = 20;
      const tipX = pivotX + Math.cos(needleAngle) * armLen;
      const tipY = pivotY + Math.sin(needleAngle) * armLen;
      const noteCount = Math.max(3, Math.ceil(3 + vp * 4));
      const noteDur = Math.max(0.8, 3 - vp * 2.2);
      return (
        <div className="flex items-center justify-center h-full" style={cssVars}>
          <div style={{ position: 'relative', width: 200, height: 200 }}>
            {/* Record — spins faster as progress increases */}
            <svg viewBox="0 0 200 200" width="200" height="200"
              className={isActive ? 'vinyl-record' : 'vinyl-record vinyl-paused'}
              style={{ '--speed': `${recordSpeed}s` } as CSSProperties}>
              <circle cx="100" cy="100" r="95" fill="#111" stroke={modeData.ringColor} strokeWidth="1" />
              {[85,70,55,40].map((r,i) => (
                <circle key={i} cx="100" cy="100" r={r} fill="none" stroke={modeData.ringColor} strokeWidth="0.5" opacity={0.3-i*0.05} />
              ))}
              <circle cx="100" cy="100" r="20" fill={modeData.glow1} stroke={modeData.ringColor} strokeWidth="2" />
              <circle cx="100" cy="100" r="6" fill={modeData.flameCore} />
              <circle cx="100" cy="100" r="2" fill="#000" />
            </svg>
            {/* Tonearm — sweeps inward as progress increases */}
            <svg style={{ position: 'absolute', top: 0, left: 0 }} viewBox="0 0 200 200" width="200" height="200">
              <line x1={pivotX} y1={pivotY} x2={tipX} y2={tipY}
                stroke={modeData.ringColor} strokeWidth="3" strokeLinecap="round"
                style={{ filter: `drop-shadow(0 0 8px ${modeData.shadow})`, transition: 'x2 1s ease, y2 1s ease' }} />
              <circle cx={pivotX} cy={pivotY} r="8" fill={modeData.glow1} stroke={modeData.ringColor} strokeWidth="1.5" />
              <circle cx={tipX} cy={tipY} r="4" fill={modeData.flameCore}
                style={{ filter: `drop-shadow(0 0 6px ${modeData.flameCore})`, transition: 'cx 1s ease, cy 1s ease' }} />
            </svg>
            {/* Notes — more frequent and faster at higher progress */}
            {isActive && Array.from({length: noteCount}, (_, i) => (
              <div key={i} className="music-note" style={{
                left: `${15 + (i / noteCount) * 70}%`,
                fontSize: i % 2 === 0 ? '16px' : '20px',
                animationDuration: `${noteDur}s`,
                animationDelay: `${(i / noteCount) * noteDur * 0.9}s`,
              }}>♪</div>
            ))}
          </div>
        </div>
      );
    }

    case 'bomb': {
      const fuseLen = 80;
      const fuseDash = fuseLen - (fuseLen * (1 - smoothProgress / 100));
      const danger = smoothProgress > 80;
      return (
        <div className="flex items-center justify-center h-full" style={cssVars}>
          <div style={{ position: 'relative', width: 200, height: 220 }}>
            <svg viewBox="0 0 200 220" width="200" height="220">
              <path d="M 100 40 C 120 10, 150 20, 155 5" fill="none" stroke="#8B4513" strokeWidth="3" strokeLinecap="round" strokeDasharray={fuseLen} strokeDashoffset={fuseDash} className="bomb-fuse" />
              {isActive && smoothProgress >= 0 && (
                <circle cx="155" cy="5" r="5" fill={modeData.flameCore} style={{ filter: `drop-shadow(0 0 8px ${modeData.ringColor})` }} className="candle-flame-core" />
              )}
              <circle cx="100" cy="130" r="70" fill={danger ? '#1a0000' : '#111'} stroke={danger ? '#ef4444' : modeData.ringColor} strokeWidth={danger ? 3 : 1.5} style={{ filter: danger ? 'drop-shadow(0 0 20px #ef4444)' : 'none', transition: 'all 0.3s' }} />
              <text x="100" y="138" textAnchor="middle" fontSize="32" fontWeight="bold" fill={danger ? '#ef4444' : modeData.flameCore} fontFamily="monospace" style={{ filter: danger ? 'drop-shadow(0 0 10px #ef4444)' : 'none' }}>
                {formatTime(timeLeft)}
              </text>
              <circle cx="100" cy="130" r="60" fill="none" stroke={modeData.ringColor} strokeWidth="0.5" opacity="0.3" />
              <circle cx="75" cy="110" r="8" fill="rgba(255,255,255,0.05)" />
            </svg>
          </div>
        </div>
      );
    }

    case 'blackhole': {
      const bhp = smoothProgress / 100;
      const horizonR = 18 + bhp * 12;
      const activeParticles = Math.floor(6 + bhp * 39);
      const diskGlow = 10 + bhp * 20;
      return (
        <div className="flex items-center justify-center h-full" style={{ position: 'relative' }}>
          <svg viewBox="0 0 200 200" width="200" height="200" style={{ overflow: 'visible' }}>
            <defs>
              <radialGradient id="bh-grad">
                <stop offset="0%" stopColor="#000" stopOpacity="1" />
                <stop offset="40%" stopColor={modeData.glow2} stopOpacity={String(0.5 + bhp * 0.4)} />
                <stop offset="100%" stopColor="transparent" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Accretion disk rings — glow grows with progress */}
            {[90,75,60,45].map((r,i) => (
              <ellipse key={i} cx="100" cy="100" rx={r} ry={r*0.3} fill="none"
                stroke={i===0 ? modeData.ringColor : modeData.particleColor}
                strokeWidth={3-i*0.5 + bhp * 0.8} opacity={0.6 + bhp * 0.35 - i*0.1}
                style={{ filter: `drop-shadow(0 0 ${diskGlow - i*3}px ${modeData.shadow})` }}
                className="blackhole-swirl" />
            ))}
            {/* Gravitational lens glow halo */}
            <circle cx="100" cy="100" r={horizonR + 16}
              fill="none" stroke={modeData.ringColor}
              strokeWidth={bhp * 3} opacity={bhp * 0.4}
              style={{ filter: `drop-shadow(0 0 ${bhp * 18}px ${modeData.ringColor})` }} />
            <circle cx="100" cy="100" r="35" fill="url(#bh-grad)" />
            {/* Event horizon — grows with progress */}
            <circle cx="100" cy="100" r={horizonR} fill="#000"
              style={{ filter: `drop-shadow(0 0 ${15 + bhp * 20}px ${modeData.shadow})` }} />
            {/* Particles — more sucked in as progress increases */}
            {blackHoleParticles.slice(0, activeParticles).map(p => (
              <circle key={p.id} cx="100" cy="100" r={parseFloat(p.size)} fill={modeData.particleColor}
                style={{ animation: `spiral-in ${p.duration}s ${p.delay}s infinite ease-in`, '--startX': p.tx, '--startY': p.ty } as CSSProperties} />
            ))}
          </svg>
        </div>
      );
    }

    case 'gears': {
      const gp = smoothProgress / 100;
      const sf = Math.max(0.28, 1 - gp * 0.72);
      const arcR = 55;
      const arcCirc = 2 * Math.PI * arcR;
      const arcDash = arcCirc * gp;
      return (
        <div className="flex items-center justify-center h-full">
          <svg viewBox="0 0 200 200" width="200" height="200">
            {/* Progress arc around main gear */}
            <circle cx="70" cy="90" r={arcR} fill="none"
              stroke={modeData.ringColor} strokeWidth="2" opacity="0.12" />
            {gp > 0 && (
              <circle cx="70" cy="90" r={arcR} fill="none"
                stroke={modeData.flameCore} strokeWidth="2.5" strokeLinecap="round"
                strokeDasharray={`${arcDash} ${arcCirc}`}
                strokeDashoffset={arcCirc * 0.25}
                style={{ filter: `drop-shadow(0 0 6px ${modeData.flameCore})` }} />
            )}
            {renderGear(70,  90, 45, 16, modeData.ringColor,    false, 4   * sf, 0,  'g1', isActive)}
            {renderGear(145, 65, 28, 12, modeData.particleColor, true,  2.5 * sf, 15, 'g2', isActive)}
            {renderGear(148,135, 22, 10, modeData.flameCore,     false, 2   * sf, 5,  'g3', isActive)}
            {renderGear(30, 150, 18,  8, modeData.particleColor, true,  1.5 * sf, 0,  'g4', isActive)}
          </svg>
        </div>
      );
    }

    case 'space': {
      const sp = smoothProgress / 100;
      const launched = sp >= 0.05;
      const launchProg = launched ? Math.min(1, (sp - 0.05) / 0.95) : 0;
      const rocketOffset = launchProg * -225;
      const rocketScale = Math.max(0.28, 1 - launchProg * 0.72);
      const starCount = Math.floor(20 + launchProg * 22);
      const showPlanet = sp > 0.55;
      const planetOpacity = showPlanet ? Math.min(1, (sp - 0.55) / 0.3) : 0;
      return (
        <div className="flex items-center justify-center h-full" style={{ position: 'relative', overflow: 'hidden' }}>
          <svg viewBox="0 0 200 260" width="170" height="220" style={{ overflow: 'visible' }}>
            {/* Stars — more as rocket goes deeper */}
            {Array.from({length: starCount}).map((_, i) => (
              <circle key={i}
                cx={Math.sin(i*37)*90+100} cy={Math.cos(i*53)*110+110}
                r={i < 20 ? 1 : 0.7}
                fill="white"
                opacity={0.2 + Math.sin(fractalTime + i) * 0.35 + launchProg * 0.15} />
            ))}
            {/* Launch pad — only before launch */}
            {!launched && (
              <g>
                <rect x="70" y="210" width="60" height="8" rx="2" fill={modeData.ringColor} opacity="0.8" />
                <rect x="85" y="200" width="8" height="10" rx="1" fill={modeData.ringColor} opacity="0.6" transform="rotate(-35, 89, 205)" />
                <rect x="107" y="200" width="8" height="10" rx="1" fill={modeData.ringColor} opacity="0.6" transform="rotate(35, 111, 205)" />
              </g>
            )}
            {/* Rocket — continuously rises and shrinks */}
            {sp < 0.97 && (
              <g transform={`translate(100,${160 + rocketOffset}) scale(${rocketScale}) translate(-100,-160)`}>
                <polygon points="100,120 88,200 112,200" fill={modeData.glow1} stroke={modeData.ringColor} strokeWidth="1.5" />
                <ellipse cx="100" cy="120" rx="12" ry="20" fill={modeData.glow2} stroke={modeData.ringColor} strokeWidth="1.5" />
                <ellipse cx="100" cy="125" rx="6" ry="6" fill={modeData.flameCore} opacity="0.8" />
                <polygon points="88,180 78,200 88,200" fill={modeData.ringColor} opacity="0.6" />
                <polygon points="112,180 122,200 112,200" fill={modeData.ringColor} opacity="0.6" />
                {isActive && (
                  <ellipse cx="100" cy="205" rx="8" ry={20 + launchProg * 12} fill={modeData.ringColor} opacity="0.9"
                    className="main-flame" style={{ filter: `drop-shadow(0 0 ${12 + launchProg * 20}px ${modeData.shadow})` }} />
                )}
              </g>
            )}
            {/* Planet destination — appears at 55% */}
            {showPlanet && (
              <g opacity={planetOpacity}>
                <circle cx="160" cy="35" r={14 + launchProg * 8}
                  fill={modeData.glow2} stroke={modeData.ringColor} strokeWidth="1.5"
                  style={{ filter: `drop-shadow(0 0 12px ${modeData.ringColor})` }} />
                <ellipse cx="160" cy="35" rx={22 + launchProg * 10} ry="5"
                  fill="none" stroke={modeData.particleColor} strokeWidth="1.5" opacity="0.7" />
              </g>
            )}
          </svg>
        </div>
      );
    }

    case 'battery': {
      const fillH = (smoothProgress / 100) * 160;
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

    case 'blocks': {
      const filled = Math.floor((smoothProgress / 100) * 16);
      const cols = 4, rows = 4, bW = 36, bH = 20, gap = 2;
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

    case 'construction': {
      return (
        <div className="flex items-center justify-center h-full">
          <svg viewBox="-120 -120 240 240" width="220" height="220">
            {cityLayout.map(b => {
              const h = b.h * Math.max(0, Math.min(1, (smoothProgress - b.start) / (b.end - b.start)));
              if (h < 0.5) return null;
              const colors = b.id === 'main' ? { top: modeData.glow1, left: modeData.glow2, right: 'rgba(0,0,0,0.3)' } : isoSolid;
              return renderIsoBlock(b.x, b.y, 0, b.w, b.d, h, colors, modeData.ringColor, 0.5, b.id);
            })}
            {renderIsoBlock(-90, -90, -5, 180, 180, 5, { top: 'rgba(255,255,255,0.02)', left: 'rgba(0,0,0,0.5)', right: 'rgba(0,0,0,0.3)' }, 'none', 0, 'ground')}
          </svg>
        </div>
      );
    }

    case 'icecube': {
      const melt = smoothProgress / 100;       // 0 = solid, 1 = fully melted
      const iceH = 160 * (1 - melt * 0.7);    // shrinks as it melts
      const iceW = 100 + melt * 20;            // spreads wider as it melts
      const pudW = 40 + melt * 80;             // puddle grows
      return (
        <div className="flex flex-col items-center justify-end h-full pb-8">
          <svg viewBox="0 0 200 220" width="180" height="200">
            <ellipse cx="100" cy="200" rx={pudW/2} ry={10} fill={modeData.glow1} opacity={0.6+melt*0.3} style={{ transition: 'all 0.5s ease' }} />
            {[0,1,2].map(i => (
              <ellipse key={i} cx="100" cy="200" rx={pudW/2*(1+i*0.3)} ry={10*(1+i*0.3)} fill="none" stroke={modeData.ringColor} strokeWidth="1" opacity={0.4-i*0.12} className="water-ripple" style={{ '--del': `${i*0.8}s` } as CSSProperties} />
            ))}
            <rect x={100-iceW/2} y={200-iceH} width={iceW} height={iceH} rx="8"
              fill={modeData.glow1} stroke={modeData.ringColor} strokeWidth="2"
              style={{ filter: `drop-shadow(0 0 15px ${modeData.shadow})`, transition: 'all 0.5s ease' }} />
            <rect x={100-iceW/2+8} y={200-iceH+10} width={iceW*0.25} height={iceH*0.6} rx="4" fill="rgba(255,255,255,0.15)" className="ice-inner-shine" />
            {[0,1].map(i => (
              <circle key={i} cx={100-15+i*30} cy={200-iceH} r="4" fill={modeData.particleColor} className="ice-drop"
                style={{ '--dur': `${2+i}s`, '--del': `${i*0.7}s`, '--dist': `${iceH}px` } as CSSProperties} />
            ))}
          </svg>
        </div>
      );
    }

    case 'volcano': {
      const vp = smoothProgress / 100;
      // Build up: smoke → glow → rivers → eruption
      const lavaRiverOpacity = Math.max(0, (vp - 0.25) / 0.75);
      const craterGlow = vp > 0.4 ? `drop-shadow(0 0 ${(vp - 0.4) / 0.6 * 30}px ${modeData.shadow})` : 'none';
      const showBombs = isActive && vp > 0.55;
      const showBeam  = isActive && vp > 0.70;
      const shaking   = isActive && vp > 0.88;
      const smokeOpacity = Math.max(0, 1 - (vp - 0.45) / 0.25);
      const smokeCount = smokeOpacity > 0 ? 2 : 0;
      return (
        <div className="flex items-center justify-end h-full flex-col pb-0" style={cssVars}>
          <svg viewBox="0 0 200 200" width="200" height="200" className={shaking ? 'volcano-shake-anim' : ''}>
            <defs>
              <linearGradient id="vol-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3f1515" />
                <stop offset="100%" stopColor="#1a0a0a" />
              </linearGradient>
            </defs>
            {/* Lava bombs — only at high progress */}
            {showBombs && [0,1,2,3].map(i => (
              <ellipse key={i} cx={100+Math.sin(i*90)*15} cy={60} rx="6" ry="6" fill={modeData.particleColor}
                className="lava-bomb"
                style={{ '--dur': `${0.8+i*0.2}s`, '--tx': `${Math.sin(i*90)*60}px`, '--ty': `-${40+i*20}px` } as CSSProperties} />
            ))}
            {/* Eruption beam — only near completion */}
            {showBeam && (
              <rect x="94" y="10" width="12" height="50" rx="6" fill={modeData.ringColor} opacity={Math.min(0.95, (vp - 0.7) / 0.3)}
                className="eruption-beam" style={{ filter: `drop-shadow(0 0 15px ${modeData.shadow})` }} />
            )}
            {/* Mountain */}
            <polygon points="100,55 30,190 170,190" fill="url(#vol-grad)" />
            {/* Lava rivers — appear at 25% and intensify */}
            <path d="M 100 55 C 90 80, 75 100, 70 130 C 65 155, 60 170, 55 190"
              fill="none" stroke={modeData.ringColor} strokeWidth="8" strokeLinecap="round"
              opacity={lavaRiverOpacity}
              style={{ filter: `drop-shadow(0 0 ${lavaRiverOpacity * 12}px ${modeData.shadow})`, transition: 'opacity 0.8s' }} />
            <path d="M 100 55 C 110 80, 118 100, 120 130 C 124 155, 128 170, 132 190"
              fill="none" stroke={modeData.particleColor} strokeWidth="5" strokeLinecap="round"
              opacity={lavaRiverOpacity * 0.85}
              style={{ transition: 'opacity 0.8s' }} />
            {/* Crater — glows brighter with progress */}
            <ellipse cx="100" cy="58" rx="20" ry="8" fill="#0a0000"
              stroke={modeData.ringColor} strokeWidth={1 + vp * 2}
              style={{ filter: craterGlow, transition: 'filter 0.5s' }} />
            {/* Smoke — only before major eruption */}
            {Array.from({length: smokeCount}).map((_, i) => (
              <ellipse key={i} cx={100+(i-0.5)*10} cy={40-i*15} rx={8+i*4} ry={8+i*4}
                fill="rgba(80,80,80,0.3)" opacity={smokeOpacity}
                className="volcano-smoke" style={{ '--dx': `${(i-0.5)*20}px` } as CSSProperties} />
            ))}
          </svg>
        </div>
      );
    }

    case 'jellyfish': {
      const jp = smoothProgress / 100;
      const glowR = 20 + jp * 35;
      const bodyPulseX = 1 + Math.sin(fractalTime * 2.2) * 0.035;
      const bodyPulseY = 1 / bodyPulseX;
      return (
        <div className="flex items-center justify-center h-full" style={{ position: 'relative', overflow: 'hidden' }}>
          <svg viewBox="0 0 200 240" width="180" height="220" style={{ overflow: 'visible' }}>
            <defs>
              <radialGradient id="jelly-grad" cx="50%" cy="30%">
                <stop offset="0%" stopColor={modeData.flameCore} stopOpacity={String(0.45 + jp * 0.35)} />
                <stop offset="100%" stopColor={modeData.glow2} stopOpacity={String(0.2 + jp * 0.2)} />
              </radialGradient>
            </defs>
            {/* Ambient bioluminescent glow — expands with progress */}
            <ellipse cx="100" cy="85" rx={55 + jp * 22} ry={42 + jp * 14}
              fill={modeData.glow1} opacity={jp * 0.3}
              style={{ filter: 'blur(14px)' }} />
            {/* Bell with breathing transform */}
            <g style={{ transform: `scaleX(${bodyPulseX}) scaleY(${bodyPulseY})`, transformOrigin: '100px 85px' }}>
              <g className="jelly-body">
                <path d="M 100 40 C 60 40, 30 70, 30 100 C 30 120, 100 130, 100 130 C 100 130, 170 120, 170 100 C 170 70, 140 40, 100 40 Z"
                  fill="url(#jelly-grad)" stroke={modeData.ringColor} strokeWidth="1.5"
                  style={{ filter: `drop-shadow(0 0 ${glowR}px ${modeData.shadow})` }} />
                {/* Inner membrane — brightens with progress */}
                <path d="M 100 55 C 75 55, 55 75, 55 95 C 55 108, 100 115, 100 115 C 100 115, 145 108, 145 95 C 145 75, 125 55, 100 55 Z"
                  fill="none" stroke={modeData.ringColor} strokeWidth="0.8" opacity={0.3 + jp * 0.55} />
                {/* Radial bioluminescent lines */}
                {Array.from({length: 8}, (_, i) => {
                  const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
                  return (
                    <line key={i}
                      x1={100 + Math.cos(a) * 22} y1={85 + Math.sin(a) * 20}
                      x2={100 + Math.cos(a) * (36 + jp * 12)} y2={85 + Math.sin(a) * (32 + jp * 10)}
                      stroke={modeData.particleColor} strokeWidth="0.7"
                      opacity={jp * 0.65} strokeLinecap="round" />
                  );
                })}
                {/* Center nucleus glow */}
                <circle cx="100" cy="85" r={4 + jp * 5}
                  fill={modeData.flameCore} opacity={0.35 + jp * 0.5}
                  style={{ filter: `drop-shadow(0 0 ${6 + jp * 14}px ${modeData.flameCore})` }} />
              </g>
            </g>
            {/* Tentacles — grow thicker and brighter with progress */}
            {[-30,-15,0,15,30].map((x,i) => (
              <g key={i} className="tentacle" style={{ '--dur': `${2+i*0.4}s`, '--del': `${i*0.3}s` } as CSSProperties}>
                <path d={`M ${100+x} 128 C ${100+x+5} 155, ${100+x-5} 175, ${100+x} 200`}
                  fill="none" stroke={modeData.particleColor}
                  strokeWidth={1.5 + jp * 1.8} strokeLinecap="round"
                  opacity={0.45 + jp * 0.45} />
              </g>
            ))}
          </svg>
        </div>
      );
    }

    case 'potion': {
      const liquidH = (1 - smoothProgress / 100) * 120;
      return (
        <div className="flex items-center justify-center h-full" style={cssVars}>
          <svg viewBox="0 0 120 180" width="140" height="210" className="flask-glow">
            <defs>
              <clipPath id="flask-clip">
                <path d="M 60 20 L 60 60 C 30 80, 15 110, 15 140 C 15 165, 35 175, 60 175 C 85 175, 105 165, 105 140 C 105 110, 90 80, 60 60 L 60 20 Z" />
              </clipPath>
            </defs>
            <path d="M 60 20 L 60 60 C 30 80, 15 110, 15 140 C 15 165, 35 175, 60 175 C 85 175, 105 165, 105 140 C 105 110, 90 80, 60 60 L 60 20 Z"
              fill="rgba(255,255,255,0.04)" stroke={modeData.ringColor} strokeWidth="2" />
            <rect x="15" y={175-liquidH} width="90" height={liquidH} fill={modeData.glow1} clipPath="url(#flask-clip)"
              className="potion-liquid" style={{ filter: `drop-shadow(0 0 10px ${modeData.shadow})` }} />
            {[0,1,2].map(i => (
              <circle key={i} cx={35+i*25} cy={165-liquidH/2} r={4+i*2} fill={modeData.particleColor} opacity="0.6"
                className="potion-bubble" style={{ '--dur': `${1.5+i*0.5}s`, '--tx': `${(i-1)*10}px` } as CSSProperties} />
            ))}
            <rect x="50" y="5" width="20" height="20" rx="3" fill="rgba(255,255,255,0.05)" stroke={modeData.ringColor} strokeWidth="1.5" />
            <path d="M 25 100 C 20 120, 18 140, 20 160" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
      );
    }

    case 'cyberpunk': {
      const cp = smoothProgress / 100;
      const neonGlow = 8 + cp * 22;
      const rainDur = Math.max(0.18, 0.7 - cp * 0.52);
      const bldgs = [
        {x:10,w:30,h:120}, {x:45,w:20,h:80}, {x:70,w:35,h:150},
        {x:110,w:25,h:100}, {x:140,w:30,h:130}, {x:175,w:20,h:90}
      ];
      return (
        <div className="flex items-center justify-center h-full" style={{ position: 'relative', overflow: 'hidden' }}>
          <svg viewBox="0 0 200 200" width="200" height="200" style={{ overflow: 'visible' }}>
            {/* Buildings — light up left→right as progress increases */}
            {bldgs.map((b, i) => {
              const threshold = i / bldgs.length;
              const litI = Math.max(0, Math.min(1, (cp - threshold) * bldgs.length));
              const isLit = litI > 0;
              return (
                <g key={i}>
                  <rect x={b.x} y={200-b.h} width={b.w} height={b.h}
                    fill="#0a0a12" stroke={modeData.ringColor}
                    strokeWidth={0.5 + litI * 0.6} opacity={0.8 + litI * 0.15} />
                  {Array.from({length: Math.floor(b.h/12)}).map((_, j) => {
                    if (j % 3 === 0) return null;
                    const windowLit = isLit && ((i * 3 + j) % 4 !== 0);
                    return (
                      <rect key={j} x={b.x+4} y={200-b.h+j*12+3} width={4} height={4}
                        fill={(i+j) % 2 === 0 ? modeData.ringColor : modeData.particleColor}
                        opacity={windowLit ? 0.35 + litI * 0.55 : 0.07} />
                    );
                  })}
                  {i % 2 === 0 && (
                    <line x1={b.x+b.w/2} y1={200-b.h} x2={b.x+b.w/2} y2={200-b.h-15}
                      stroke={modeData.ringColor} strokeWidth="1"
                      opacity={0.15 + litI * 0.75}
                      style={isLit ? { filter: `drop-shadow(0 0 ${3 + litI * 7}px ${modeData.ringColor})` } : {}} />
                  )}
                </g>
              );
            })}
            {/* Neon sign — glow intensifies with progress */}
            <rect x="72" y="50" width="56" height="20" rx="3"
              fill="none" stroke={modeData.ringColor} strokeWidth="1.5"
              className="cyber-neon"
              style={{ filter: `drop-shadow(0 0 ${neonGlow}px ${modeData.shadow})` }} />
            <text x="100" y="64" textAnchor="middle" fontSize="8"
              fill={modeData.flameCore} fontFamily="monospace"
              style={{ filter: `drop-shadow(0 0 ${neonGlow * 0.55}px ${modeData.flameCore})` }}>VELAFLOW</text>
            {/* Progress bar on sign bottom edge */}
            {cp > 0 && (
              <line x1="73" y1="70" x2={73 + cp * 54} y2="70"
                stroke={modeData.flameCore} strokeWidth="1.5" strokeLinecap="round"
                style={{ filter: `drop-shadow(0 0 5px ${modeData.flameCore})` }} />
            )}
            {/* Rain — accelerates with progress */}
            {isActive && Array.from({length: 18}).map((_, i) => (
              <line key={i}
                x1={8+i*11} y1={-5+(i*7)%30} x2={6+i*11} y2={15+(i*7)%30}
                stroke={modeData.ringColor} strokeWidth="0.5"
                opacity={0.2 + cp * 0.35}
                className="cyber-rain"
                style={{ animationDuration: `${Math.max(0.18, rainDur + i*0.04)}s`, animationDelay: `${i*0.08}s` }} />
            ))}
            {/* Ground glow */}
            <rect x="0" y="195" width="200" height="5"
              fill={modeData.glow1}
              style={{ filter: `drop-shadow(0 0 ${4 + cp * 10}px ${modeData.glow1})` }} />
          </svg>
        </div>
      );
    }

    case 'prism': {
      const lp = smoothProgress / 100;
      // Incoming white ray draws in [0→25%]
      const incomingProg = Math.min(1, lp * 4);
      // Outgoing spectrum fans out in [25%→100%]
      const outProg = Math.max(0, (lp - 0.25) / 0.75);
      const prismHitX = 88, prismHitY = 105;
      const inFromX = 0, inFromY = 78;
      const inToX = prismHitX, inToY = prismHitY;
      const outRays = [
        { x: 198, y: 48,  color: modeData.ringColor },
        { x: 202, y: 105, color: modeData.particleColor },
        { x: 194, y: 162, color: modeData.flameCore },
      ];
      // Spark: tip of incoming ray while drawing, then prism hit point after
      const sparkX = inFromX + (inToX - inFromX) * incomingProg;
      const sparkY = inFromY + (inToY - inFromY) * incomingProg;
      const sparkR = 3 + Math.sin(fractalTime * 7) * 1.5;
      return (
        <div className="flex items-center justify-center h-full">
          <svg viewBox="0 0 200 200" width="200" height="200" style={{ overflow: 'visible' }}>
            {/* Prism */}
            <polygon points="100,25 175,165 25,165"
              fill={modeData.glow1} fillOpacity="0.12"
              stroke={modeData.ringColor} strokeWidth="1.5"
              style={{ filter: `drop-shadow(0 0 14px ${modeData.shadow})` }} />
            {/* Glass highlight */}
            <line x1="62" y1="95" x2="100" y2="25" stroke="white" strokeWidth="0.8" opacity="0.18" strokeLinecap="round" />
            {/* Incoming white ray — draws progressively */}
            {incomingProg > 0 && (
              <g>
                <line x1={inFromX} y1={inFromY} x2={sparkX} y2={sparkY}
                  stroke="white" strokeWidth="5" strokeLinecap="round" opacity="0.15" />
                <line x1={inFromX} y1={inFromY} x2={sparkX} y2={sparkY}
                  stroke="white" strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />
              </g>
            )}
            {/* Refracted colored rays — fan out after ray hits prism */}
            {outProg > 0 && outRays.map((r, i) => {
              const rx = prismHitX + (r.x - prismHitX) * outProg;
              const ry = prismHitY + (r.y - prismHitY) * outProg;
              return (
                <g key={i}>
                  <line x1={prismHitX} y1={prismHitY} x2={rx} y2={ry}
                    stroke={r.color} strokeWidth="5" strokeLinecap="round" opacity="0.2" />
                  <line x1={prismHitX} y1={prismHitY} x2={rx} y2={ry}
                    stroke={r.color} strokeWidth="2" strokeLinecap="round" opacity="0.9"
                    style={{ filter: `drop-shadow(0 0 6px ${r.color})` }} />
                </g>
              );
            })}
            {/* Spark at ray front */}
            {lp > 0.01 && (
              <circle cx={incomingProg < 1 ? sparkX : prismHitX} cy={incomingProg < 1 ? sparkY : prismHitY}
                r={sparkR} fill={modeData.flameCore}
                style={{ filter: `drop-shadow(0 0 ${sparkR * 3}px ${modeData.flameCore})` }} />
            )}
          </svg>
        </div>
      );
    }

    case 'rubik': {
      // Continuous 3D rotation
      const rotY = fractalTime * 0.38;
      const rotX = 0.45 + Math.sin(fractalTime * 0.11) * 0.08;
      const cY = Math.cos(rotY), sY = Math.sin(rotY);
      const cX = Math.cos(rotX), sX = Math.sin(rotX);
      const H = 0.44; // half-size (gap ≈ 0.12 between cubies)

      const project3D = (px: number, py: number, pz: number) => {
        const x1 = px * cY + pz * sY, y1 = py, z1 = -px * sY + pz * cY;
        return { sx: x1 * 28, sy: (y1 * cX - z1 * sX) * 28, depth: y1 * sX + z1 * cX };
      };

      // Rubik face colors per outward direction
      const solvedColor: Record<string, string> = {
        pz: '#f0f0f0', nz: '#eab308', px: '#f97316', nx: '#0ea5e9', py: '#ef4444', ny: '#22c55e',
      };

      // 6 face definitions: corner offsets + outward normal + direction key
      const FACE_DEFS = [
        { offs: [[-H,-H,H],[H,-H,H],[H,H,H],[-H,H,H]], nx:0, ny:0, nz:1, dir:'pz' },
        { offs: [[-H,-H,-H],[H,-H,-H],[H,H,-H],[-H,H,-H]], nx:0, ny:0, nz:-1, dir:'nz' },
        { offs: [[H,-H,-H],[H,H,-H],[H,H,H],[H,-H,H]], nx:1, ny:0, nz:0, dir:'px' },
        { offs: [[-H,-H,-H],[-H,H,-H],[-H,H,H],[-H,-H,H]], nx:-1, ny:0, nz:0, dir:'nx' },
        { offs: [[-H,H,-H],[H,H,-H],[H,H,H],[-H,H,H]], nx:0, ny:1, nz:0, dir:'py' },
        { offs: [[-H,-H,-H],[H,-H,-H],[H,-H,H],[-H,-H,H]], nx:0, ny:-1, nz:0, dir:'ny' },
      ];

      const polys: { depth: number; pts: string; fill: string; k: string }[] = [];

      rubikCubies.forEach((c, ci) => {
        const cx0 = c.x - 1, cy0 = c.y - 1, cz0 = c.z - 1;
        const isSolved = smoothProgress >= c.solveTime;
        const delta = smoothProgress - c.solveTime;

        FACE_DEFS.forEach((face, fi) => {
          // Backface culling: rotate face normal, skip if facing away
          const rnz_rot = -face.nx * sY + face.nz * cY;
          const tnz = face.ny * sX + rnz_rot * cX;
          if (tnz <= 0.04) return;

          const pts = face.offs.map(([ox, oy, oz]) => project3D(cx0 + ox, cy0 + oy, cz0 + oz));
          const avgDepth = pts.reduce((s, p) => s + p.depth, 0) / 4;
          const ptStr = pts.map(p => `${p.sx.toFixed(1)},${p.sy.toFixed(1)}`).join(' ');
          const baseColor = isSolved ? solvedColor[face.dir] : c.scrambledFaces[fi];

          polys.push({ depth: avgDepth, pts: ptStr, fill: baseColor, k: `${c.id}_${fi}` });

          // Pre-solve energy shimmer: pulses faster as solve approaches
          const toSolve = c.solveTime - smoothProgress;
          if (!isSolved && toSolve < 10) {
            const intensity = (1 - toSolve / 10) * 0.45;
            const pulse = intensity * Math.abs(Math.sin(fractalTime * (5 + intensity * 10) + ci * 2.1));
            if (pulse > 0.02) polys.push({ depth: avgDepth + 0.001, pts: ptStr, fill: `rgba(255,255,255,${pulse.toFixed(2)})`, k: `${c.id}_${fi}_e` });
          }
          // Post-solve flash: bright snap that fades
          if (isSolved && delta < 1.5) {
            const flash = (1 - delta / 1.5) * 0.9;
            polys.push({ depth: avgDepth + 0.001, pts: ptStr, fill: `rgba(255,255,255,${flash.toFixed(2)})`, k: `${c.id}_${fi}_f` });
          }
        });
      });

      polys.sort((a, b) => a.depth - b.depth);
      const allSolved = rubikCubies.every(c => smoothProgress >= c.solveTime);

      return (
        <div className="flex items-center justify-center h-full">
          <svg viewBox="-88 -88 176 176" width="220" height="220" className={allSolved ? 'rubik-solved' : ''}>
            {polys.map(p => (
              <polygon key={p.k} points={p.pts} fill={p.fill} stroke="#050508" strokeWidth={0.5} strokeLinejoin="round" />
            ))}
          </svg>
        </div>
      );
    }

    case 'zen': {
      const rakeLines = Math.floor((1 - smoothProgress / 100) * 8);
      return (
        <div className="flex items-center justify-center h-full">
          <svg viewBox="0 0 200 160" width="200" height="160">
            <rect x="10" y="10" width="180" height="140" rx="8" fill="rgba(255,255,255,0.03)" stroke={modeData.ringColor} strokeWidth="1" opacity="0.5" />
            {Array.from({length: rakeLines}).map((_,i) => (
              <path key={i} d={`M ${20+i*20} 20 C ${20+i*20-10} 80, ${20+i*20+10} 100, ${20+i*20} 140`}
                fill="none" stroke={modeData.ringColor} strokeWidth="1" opacity="0.4"
                style={{ filter: `drop-shadow(0 0 3px ${modeData.shadow})` }} />
            ))}
            <ellipse cx="80" cy="90" rx="20" ry="14" fill={modeData.glow2} stroke={modeData.ringColor} strokeWidth="1.5" style={{ filter: `drop-shadow(0 0 10px ${modeData.shadow})` }} />
            <ellipse cx="140" cy="70" rx="14" ry="10" fill={modeData.glow1} stroke={modeData.ringColor} strokeWidth="1" />
            <ellipse cx="60" cy="120" rx="10" ry="7" fill={modeData.glow2} stroke={modeData.ringColor} strokeWidth="1" opacity="0.7" />
            {[25,35,45].map(r => (
              <ellipse key={r} cx="80" cy="90" rx={r} ry={r*0.6} fill="none" stroke={modeData.ringColor} strokeWidth="0.5" opacity="0.2" />
            ))}
          </svg>
        </div>
      );
    }

    case 'maze': {
      const pathProgress = Math.floor((smoothProgress / 100) * mazePath.length);
      const cellSize = 13, offX = 8, offY = 8;
      return (
        <div className="flex items-center justify-center h-full">
          <svg viewBox="0 0 190 190" width="190" height="190">
            {mazeWalls.map((w,i) => (
              <line key={i} x1={offX+w[0]*cellSize} y1={offY+w[1]*cellSize} x2={offX+w[2]*cellSize} y2={offY+w[3]*cellSize}
                stroke={modeData.ringColor} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
            ))}
            {mazePath.slice(0, pathProgress).map((p,i) => (
              <circle key={i} cx={offX+p[0]*cellSize} cy={offY+p[1]*cellSize} r="2" fill={modeData.particleColor} opacity="0.6" />
            ))}
            {pathProgress > 0 && (
              <circle cx={offX+mazePath[pathProgress-1][0]*cellSize} cy={offY+mazePath[pathProgress-1][1]*cellSize} r="5"
                fill={modeData.flameCore} style={{ filter: `drop-shadow(0 0 15px ${modeData.shadow})` }} className="maze-glow" />
            )}
            <circle cx={offX+12*cellSize} cy={offY+12*cellSize} r="6" fill={modeData.glow1} stroke={modeData.ringColor} strokeWidth="1.5" />
            <text x={offX+12*cellSize} y={offY+12*cellSize+4} textAnchor="middle" fontSize="8" fill={modeData.flameCore}>✦</text>
          </svg>
        </div>
      );
    }

    case 'aurora': {
      const ap = smoothProgress / 100;
      const allStars = [{x:18,y:14},{x:58,y:8},{x:128,y:19},{x:168,y:11},{x:88,y:5},{x:153,y:28},{x:42,y:24},{x:105,y:16},{x:75,y:10},{x:35,y:6},{x:142,y:4},{x:190,y:22}];
      const visibleStars = Math.max(5, Math.floor(5 + ap * (allStars.length - 5)));
      return (
        <div className="flex items-center justify-center h-full" style={{ position: 'relative', overflow: 'hidden' }}>
          <svg viewBox="0 0 200 200" width="200" height="200" style={{ overflow: 'visible' }}>
            <defs>
              {[0,1,2,3,4].map(i => (
                <linearGradient key={i} id={`aurora-grad-${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="transparent" />
                  <stop offset="30%" stopColor={i % 2 === 0 ? modeData.flameCore : modeData.ringColor}
                    stopOpacity={String(Math.min(0.9, (0.3 + ap * 0.35) - i * 0.05))} />
                  <stop offset="65%" stopColor={i % 2 === 0 ? modeData.ringColor : modeData.particleColor}
                    stopOpacity={String(Math.min(0.8, (0.25 + ap * 0.3) - i * 0.04))} />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
              ))}
              <filter id="aurora-blur"><feGaussianBlur stdDeviation="7" /></filter>
            </defs>
            {/* Stars — more appear as progress increases */}
            {allStars.slice(0, visibleStars).map((s,i) => (
              <circle key={i} cx={s.x} cy={s.y} r={0.7 + (i % 3) * 0.5} fill="white"
                className="aurora-star" style={{ '--del': `${i * 0.45}s` } as CSSProperties} />
            ))}
            {/* Shooting star after 50% */}
            {ap > 0.5 && (
              <line
                x1={20 + ((fractalTime * 40) % 160)} y1={10 + ((fractalTime * 18) % 30)}
                x2={20 + ((fractalTime * 40) % 160) + 30} y2={10 + ((fractalTime * 18) % 30) + 8}
                stroke="white" strokeWidth="1" strokeLinecap="round"
                opacity={(ap - 0.5) * 0.7}
                style={{ filter: 'drop-shadow(0 0 4px white)' }} />
            )}
            {/* Aurora bands — taller and brighter with progress */}
            {[0,1,2,3,4].map(i => (
              <ellipse key={i} cx="100" cy={55 + i * 24} rx={88 - i * 5}
                ry={10 + i * 2 + ap * 7}
                fill={`url(#aurora-grad-${i})`} filter="url(#aurora-blur)"
                className="aurora-band"
                style={{ '--del': `${i * 0.55}s`, '--amp': `${-(8 + i * 4)}px` } as CSSProperties} />
            ))}
            {/* Horizon glow — brightens with progress */}
            <ellipse cx="100" cy="185" rx={80 + ap * 20} ry={16 + ap * 8}
              fill={modeData.glow2} opacity={0.15 + ap * 0.2} style={{ filter: 'blur(10px)' }} />
          </svg>
        </div>
      );
    }

    case 'fireflies': {
      const activeCount = Math.max(3, Math.round(smoothProgress / 100 * 15));
      const ffs = [
        {x:30,y:140},{x:70,y:80},{x:120,y:150},{x:160,y:90},{x:50,y:50},
        {x:90,y:170},{x:145,y:40},{x:20,y:110},{x:178,y:130},{x:80,y:30},
        {x:130,y:110},{x:40,y:170},{x:100,y:60},{x:165,y:65},{x:60,y:130}
      ];
      return (
        <div className="flex items-center justify-center h-full" style={{ position: 'relative', overflow: 'hidden' }}>
          <svg viewBox="0 0 200 200" width="200" height="200">
            <defs>
              <radialGradient id="ff-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={modeData.flameCore} stopOpacity="0.9" />
                <stop offset="100%" stopColor={modeData.flameCore} stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Ground */}
            <path d="M 0 178 C 35 165, 70 172, 100 168 C 135 163, 165 173, 200 168 L 200 200 L 0 200 Z"
              fill={modeData.glow2} opacity="0.12" />
            {/* Tree silhouettes */}
            {[{x:28,h:55},{x:75,h:45},{x:148,h:60},{x:178,h:40}].map((t,i) => (
              <g key={i}>
                <line x1={t.x} y1={185} x2={t.x} y2={185-t.h} stroke={modeData.ringColor} strokeWidth="2" opacity="0.15" />
                <ellipse cx={t.x} cy={185-t.h-12} rx={12} ry={16} fill={modeData.ringColor} opacity="0.08" />
              </g>
            ))}
            {/* Fireflies */}
            {ffs.slice(0, activeCount).map((f,i) => (
              <g key={i} className="firefly" style={{ '--del': `${i * 0.38}s`, '--dur': `${2.2 + (i % 4) * 0.45}s` } as CSSProperties}>
                <circle cx={f.x} cy={f.y} r="9" fill="url(#ff-glow)" opacity="0.5" />
                <circle cx={f.x} cy={f.y} r="2.2" fill={modeData.flameCore} />
              </g>
            ))}
          </svg>
        </div>
      );
    }

    case 'dna': {
      const t = fractalTime * 0.7;
      const segments = 28;
      const pts = Array.from({length: segments + 1}, (_, idx) => {
        const frac = idx / segments;
        const angle = frac * Math.PI * 4 + t;
        const y = 10 + frac * 180;
        return { x1: 100 + Math.cos(angle) * 52, x2: 100 + Math.cos(angle + Math.PI) * 52, y, depth: Math.cos(angle) };
      });
      const rungPts = pts.filter((_, i) => i % 3 === 0 && i > 0 && i < segments);
      return (
        <div className="flex items-center justify-center h-full">
          <svg viewBox="0 0 200 200" width="160" height="200">
            {/* Rungs (behind strands) */}
            {rungPts.map((p,i) => (
              <line key={i} x1={p.x1} y1={p.y} x2={p.x2} y2={p.y}
                stroke={p.depth > 0 ? modeData.flameCore : modeData.glow2}
                strokeWidth={1.2 + Math.abs(p.depth) * 0.8}
                strokeLinecap="round"
                opacity={0.3 + Math.abs(p.depth) * 0.65} />
            ))}
            {/* Strand 1 */}
            <polyline points={pts.map(p => `${p.x1},${p.y}`).join(' ')}
              fill="none" stroke={modeData.ringColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
              style={{ filter: `drop-shadow(0 0 5px ${modeData.shadow})` }} />
            {/* Strand 2 */}
            <polyline points={pts.map(p => `${p.x2},${p.y}`).join(' ')}
              fill="none" stroke={modeData.particleColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
              style={{ filter: `drop-shadow(0 0 5px ${modeData.shadow})` }} />
            {/* Nodes */}
            {rungPts.map((p,i) => (
              <g key={i}>
                <circle cx={p.x1} cy={p.y} r={2.5 + Math.abs(p.depth) * 0.5} fill={modeData.ringColor} opacity="0.9" />
                <circle cx={p.x2} cy={p.y} r={2.5 + Math.abs(p.depth) * 0.5} fill={modeData.particleColor} opacity="0.9" />
              </g>
            ))}
          </svg>
        </div>
      );
    }

    default:
      return null;
  }
}
