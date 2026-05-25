import { useState, useEffect, useRef } from 'react';
import { Sparkles, ArrowRight, Play } from 'lucide-react';
import { useT } from '../i18n';

interface OnboardingViewProps {
  onComplete: () => void;
}

export function OnboardingView({ onComplete }: OnboardingViewProps) {
  const [page, setPage] = useState(0);
  const touchStartX = useRef(0);
  const { t } = useT();

  const next = () => { if (page < 3) setPage(p => p + 1); else onComplete(); };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(delta) < 40) return;
    if (delta > 0 && page < 3) setPage(p => p + 1);
    else if (delta < 0 && page > 0) setPage(p => p - 1);
  };

  return (
    <div
      className="fixed inset-0 bg-[#07070f] flex flex-col items-center z-[200]"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="w-full max-w-[410px] h-full flex flex-col">
        <div className="flex-1 overflow-hidden relative">
          <div
            className="flex h-full"
            style={{ transform: `translateX(-${page * 100}%)`, width: '400%', transition: 'transform 0.45s cubic-bezier(0.4,0,0.2,1)' }}
          >
            <Page1 isActive={page === 0} />
            <Page2 isActive={page === 1} />
            <Page3 isActive={page === 2} />
            <Page4 isActive={page === 3} onComplete={onComplete} />
          </div>
        </div>

        <div className="flex items-center justify-between px-8 pb-12 pt-4">
          <div className="flex gap-2">
            {[0, 1, 2, 3].map(i => (
              <div
                key={i}
                onClick={() => i < page && setPage(i)}
                className="h-1.5 rounded-full"
                style={{
                  width: i === page ? 20 : 6,
                  background: i === page ? '#f59e0b' : i < page ? 'rgba(245,158,11,0.35)' : 'rgba(255,255,255,0.15)',
                  transition: 'width 0.3s ease, background 0.3s ease',
                  cursor: i < page ? 'pointer' : 'default',
                }}
              />
            ))}
          </div>
          {page < 3 && (
            <button
              onClick={next}
              className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-semibold text-black active:scale-95"
              style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)', transition: 'transform 0.15s ease' }}
            >
              {t('next')} <ArrowRight size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Page 1: Welcome with typewriter & floating particles ─────────────────────

function Page1({ isActive }: { isActive: boolean }) {
  const { t } = useT();
  const [visible, setVisible] = useState(false);
  const [charIdx, setCharIdx] = useState(0);
  const tagline = t('tagline');

  useEffect(() => {
    if (!isActive) {
      setVisible(false);
      setCharIdx(0);
      return;
    }
    const id = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(id);
  }, [isActive]);

  // Restart typewriter on locale change while on this page
  useEffect(() => {
    if (visible) setCharIdx(0);
  }, [tagline]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!visible || charIdx >= tagline.length) return;
    const id = setTimeout(() => setCharIdx(i => i + 1), 52);
    return () => clearTimeout(id);
  }, [visible, charIdx, tagline]);

  const floatParticles = [
    { dx: 68, dy: -38, size: 3,   animClass: 'onb-float-a', dur: '2.8s', del: '0s' },
    { dx: -72, dy: -24, size: 2,  animClass: 'onb-float-b', dur: '3.2s', del: '0.6s' },
    { dx: 55,  dy: 62,  size: 2.5, animClass: 'onb-float-c', dur: '2.5s', del: '1.1s' },
    { dx: -58, dy: 50,  size: 2,   animClass: 'onb-float-a', dur: '3.5s', del: '0.3s' },
    { dx: 80,  dy: 10,  size: 1.5, animClass: 'onb-float-b', dur: '2.2s', del: '1.8s' },
    { dx: -40, dy: -65, size: 3,   animClass: 'onb-float-c', dur: '3.8s', del: '0.9s' },
  ];

  return (
    <div className="w-1/4 h-full flex-shrink-0 flex flex-col items-center justify-center px-10 text-center">
      <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(18px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}>

        {/* Icon area with particles */}
        <div className="relative flex items-center justify-center mb-12" style={{ width: 160, height: 160 }}>
          {/* Ambient glow */}
          <div className="absolute rounded-full" style={{ width: 180, height: 180, background: 'radial-gradient(circle, rgba(245,158,11,0.14) 0%, transparent 70%)', animation: 'pulse 3s ease-in-out infinite' }} />
          {/* Floating sparkle particles */}
          {floatParticles.map((p, i) => (
            <div
              key={i}
              className="absolute rounded-full pointer-events-none"
              style={{
                width: p.size, height: p.size,
                background: '#f59e0b',
                boxShadow: `0 0 ${p.size * 2.5}px rgba(245,158,11,0.7)`,
                left: `calc(50% + ${p.dx}px - ${p.size / 2}px)`,
                top: `calc(50% + ${p.dy}px - ${p.size / 2}px)`,
                animationName: p.animClass,
                animationDuration: p.dur,
                animationTimingFunction: 'ease-in-out',
                animationIterationCount: 'infinite',
                animationDelay: p.del,
                opacity: visible ? 0.55 : 0,
                transition: `opacity 0.8s ease ${parseFloat(p.del) * 0.3}s`,
              } as React.CSSProperties}
            />
          ))}
          {/* Slowly rotating outer ring */}
          <div
            className="w-32 h-32 rounded-full border border-[rgba(245,158,11,0.18)] flex items-center justify-center"
            style={{ animation: 'pulse 4s ease-in-out infinite reverse' }}
          >
            <div className="w-24 h-24 rounded-full border border-[rgba(245,158,11,0.38)] flex items-center justify-center">
              {/* Slowly spinning sparkle icon */}
              <div style={{ animationName: 'onb-sparkle-spin', animationDuration: '14s', animationTimingFunction: 'linear', animationIterationCount: 'infinite' } as React.CSSProperties}>
                <Sparkles size={44} strokeWidth={1} style={{ color: '#f59e0b', filter: 'drop-shadow(0 0 16px #f59e0b)' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Logo with stagger */}
        <div className="flex items-baseline justify-center gap-0 mb-3">
          <span className="text-4xl font-serif italic text-white" style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(10px)', transition: 'all 0.55s ease 0.1s' }}>
            Vela
          </span>
          <span className="text-3xl font-extralight text-white/40 tracking-[6px]" style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(10px)', transition: 'all 0.55s ease 0.28s' }}>
            Flow
          </span>
        </div>

        {/* Typewriter tagline */}
        <p className="text-sm font-light text-white/40 tracking-widest" style={{ minHeight: 20 }}>
          {tagline.slice(0, charIdx)}
          {charIdx > 0 && charIdx < tagline.length && (
            <span style={{ animationName: 'onb-cursor-blink', animationDuration: '0.8s', animationTimingFunction: 'step-end', animationIterationCount: 'infinite' } as React.CSSProperties}>|</span>
          )}
        </p>
      </div>
    </div>
  );
}

// ─── Page 2: Pomodoro — re-animates ring + countdown on each visit ─────────────

function Page2({ isActive }: { isActive: boolean }) {
  const { t } = useT();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const [dotActive, setDotActive] = useState(0);
  const [timeStr, setTimeStr] = useState('25:00');
  const [ticking, setTicking] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setVisible(false);
      setProgress(0);
      setDotActive(0);
      setTimeStr('25:00');
      setTicking(false);
      return;
    }
    const timers: ReturnType<typeof setTimeout>[] = [];
    timers.push(setTimeout(() => setVisible(true), 80));
    timers.push(setTimeout(() => setProgress(0.72), 200));
    timers.push(setTimeout(() => setDotActive(1), 380));
    timers.push(setTimeout(() => setDotActive(2), 680));
    timers.push(setTimeout(() => setDotActive(3), 980));
    timers.push(setTimeout(() => setTicking(true), 2400));
    timers.push(setTimeout(() => setTimeStr('24:59'), 2400));
    timers.push(setTimeout(() => setTimeStr('24:58'), 2900));
    timers.push(setTimeout(() => setTimeStr('24:57'), 3400));
    timers.push(setTimeout(() => setTicking(false), 3600));
    return () => timers.forEach(clearTimeout);
  }, [isActive]);

  const r = 54;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - progress);
  const labels = [t('focus_label'), t('focus_label'), t('focus_label'), t('long_break_label')];

  return (
    <div className="w-1/4 h-full flex-shrink-0 flex flex-col items-center justify-center px-8 text-center">
      <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(12px)', transition: 'opacity 0.5s ease, transform 0.5s ease' }}>

        {/* Ring with breathing effect after fill */}
        <div className="relative flex items-center justify-center mb-10">
          <div style={{ animationName: progress > 0 ? 'onb-breathe' : 'none', animationDuration: '4s', animationTimingFunction: 'ease-in-out', animationIterationCount: 'infinite' } as React.CSSProperties}>
            <svg width="140" height="140" viewBox="0 0 140 140">
              <circle cx="70" cy="70" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
              <circle
                cx="70" cy="70" r={r} fill="none"
                stroke="url(#grad2)" strokeWidth="10" strokeLinecap="round"
                strokeDasharray={circ} strokeDashoffset={offset}
                transform="rotate(-90 70 70)"
                style={{ transition: 'stroke-dashoffset 1.8s ease-out' }}
              />
              <defs>
                <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#fbbf24" />
                  <stop offset="100%" stopColor="#ea580c" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Timer display with tick animation */}
          <div className="absolute flex flex-col items-center">
            <span
              className="text-3xl font-thin tabular-nums text-white"
              style={{
                animationName: ticking ? 'onb-tick' : 'none',
                animationDuration: '0.28s',
                animationTimingFunction: 'ease-out',
              } as React.CSSProperties}
            >
              {timeStr}
            </span>
            <span className="text-[10px] font-medium tracking-[3px] uppercase" style={{ color: '#f59e0b' }}>
              {t('mode_focus')}
            </span>
          </div>
        </div>

        <h2 className="text-xl font-semibold text-white mb-3">{t('pomodoro_title')}</h2>
        <p className="text-sm font-light text-white/45 leading-relaxed mb-8" style={{ whiteSpace: 'pre-line' }}>{t('pomodoro_desc')}</p>

        {/* Sequentially-lit cycle dots */}
        <div className="flex items-end justify-center gap-5">
          {labels.map((label, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <div style={{
                width: 10, height: 10,
                borderRadius: '50%',
                background: i < dotActive ? '#f59e0b' : 'rgba(255,255,255,0.1)',
                boxShadow: i < dotActive ? '0 0 8px #f59e0b, 0 0 18px rgba(245,158,11,0.4)' : 'none',
                transform: i === dotActive - 1 ? 'scale(1.35)' : 'scale(1)',
                transition: 'all 0.4s cubic-bezier(0.34,1.56,0.64,1)',
              }} />
              <span className="text-[9px] text-white/30 whitespace-pre-line text-center">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Page 3: Themes — dynamic accent color that follows selection ──────────────

function Page3({ isActive }: { isActive: boolean }) {
  const { t } = useT();
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);

  const themes = [
    { icon: '🕯️', name: t('theme_candle'),    color: '#f59e0b' },
    { icon: '⏳', name: t('theme_hourglass'), color: '#06b6d4' },
    { icon: '🧊', name: t('theme_icecube'),   color: '#a855f7' },
    { icon: '🌳', name: t('theme_tree'),      color: '#22c55e' },
    { icon: '🪐', name: t('theme_space'),     color: '#ec4899' },
  ];

  const color = themes[active].color;

  useEffect(() => {
    if (!isActive) { setVisible(false); return; }
    const id = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(id);
  }, [isActive]);

  return (
    <div className="w-1/4 h-full flex-shrink-0 flex flex-col items-center justify-center px-7 relative overflow-hidden">
      {/* Dynamic background tint that follows theme color */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at 50% 30%, ${color}14 0%, transparent 65%)`, transition: 'background 0.55s ease' }}
      />

      <div
        className="w-full relative z-10"
        style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(12px)', transition: 'opacity 0.5s ease, transform 0.5s ease' }}
      >
        <h2 className="text-xl font-semibold text-white text-center mb-2">{t('themes_title')}</h2>
        <p className="text-sm font-light text-white/45 text-center mb-6 leading-relaxed" style={{ whiteSpace: 'pre-line' }}>{t('themes_desc')}</p>

        {/* Theme picker with spring scale */}
        <div className="flex gap-2 justify-center mb-6">
          {themes.map((th, i) => (
            <button key={i} onClick={() => setActive(i)} className="flex flex-col items-center gap-1.5">
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center text-xl"
                style={{
                  background: active === i ? `${th.color}22` : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${active === i ? `${th.color}66` : 'rgba(255,255,255,0.07)'}`,
                  boxShadow: active === i ? `0 0 14px ${th.color}50, 0 0 5px ${th.color}30` : 'none',
                  transform: active === i ? 'scale(1.13)' : 'scale(1)',
                  transition: 'all 0.28s cubic-bezier(0.34,1.56,0.64,1)',
                }}
              >
                {th.icon}
              </div>
              <span
                className="text-[8px] font-medium text-center leading-tight max-w-[44px]"
                style={{ color: active === i ? th.color : 'rgba(255,255,255,0.25)', transition: 'color 0.3s ease' }}
              >
                {th.name}
              </span>
            </button>
          ))}
        </div>

        {/* Task card — accent color follows selected theme */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{
            border: `1px solid ${color}28`,
            background: `linear-gradient(135deg, ${color}07, rgba(255,255,255,0.02))`,
            transition: 'border-color 0.5s ease, background 0.5s ease',
          }}
        >
          {[
            { text: t('example_task1'), done: 4, goal: 4, completed: true },
            { text: t('example_task2'), done: 1, goal: 3, completed: false, isActive: true },
          ].map((task, i) => (
            <div key={i}>
              {i > 0 && <div style={{ height: 1, background: `${color}18`, transition: 'background 0.5s ease' }} />}
              <div className="flex items-center gap-2.5 px-4 py-3">
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    border: `1.5px solid ${task.completed ? color : 'rgba(255,255,255,0.2)'}`,
                    background: task.completed ? `${color}22` : 'transparent',
                    transition: 'all 0.5s ease',
                  }}
                >
                  {task.completed && <span style={{ color: 'white', fontSize: 8, fontWeight: 700 }}>✓</span>}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] truncate" style={{ color: task.completed ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.85)', textDecoration: task.completed ? 'line-through' : 'none' }}>{task.text}</p>
                  <div className="flex gap-1 mt-1 items-center">
                    {Array.from({ length: task.goal }, (_, j) => (
                      <div key={j} className="rounded-full" style={{ width: 5, height: 5, background: j < task.done ? color : 'rgba(255,255,255,0.12)', transition: 'background 0.5s ease' }} />
                    ))}
                    <span className="text-[8px] text-white/30 ml-0.5">{task.done}/{task.goal}</span>
                  </div>
                </div>
                {task.isActive && (
                  <Play size={10} style={{ color, flexShrink: 0, filter: `drop-shadow(0 0 4px ${color}90)`, transition: 'color 0.5s ease, filter 0.5s ease' }} fill={color} />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Page 4: Ready — rippling rings + heartbeat + shimmer CTA ─────────────────

function Page4({ isActive, onComplete }: { isActive: boolean; onComplete: () => void }) {
  const { t } = useT();
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (!isActive) { setVisible(false); setPressed(false); return; }
    const id = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(id);
  }, [isActive]);

  const handlePress = () => {
    setPressed(true);
    setTimeout(onComplete, 160);
  };

  return (
    <div className="w-1/4 h-full flex-shrink-0 flex flex-col items-center justify-center px-8 text-center">
      <div
        className="w-full"
        style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(16px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}
      >
        <div className="relative flex items-center justify-center mb-12">
          {/* Continuously rippling rings */}
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                width: 112, height: 112,
                border: '1.5px solid rgba(245,158,11,0.45)',
                animationName: visible ? 'onb-ripple-out' : 'none',
                animationDuration: '3s',
                animationTimingFunction: 'ease-out',
                animationIterationCount: 'infinite',
                animationDelay: `${i * 1}s`,
              } as React.CSSProperties}
            />
          ))}

          {/* Play button with heartbeat */}
          <div
            className="w-28 h-28 rounded-full flex items-center justify-center relative z-10"
            style={{
              background: 'radial-gradient(circle at 35% 35%, rgba(245,158,11,0.35), rgba(234,88,12,0.12))',
              boxShadow: '0 0 40px rgba(245,158,11,0.28), inset 0 0 20px rgba(245,158,11,0.1)',
              animationName: visible ? 'onb-heartbeat' : 'none',
              animationDuration: '2.4s',
              animationTimingFunction: 'ease-in-out',
              animationIterationCount: 'infinite',
            } as React.CSSProperties}
          >
            <Play size={36} fill="white" style={{ color: 'white', transform: 'translateX(3px)', filter: 'drop-shadow(0 0 16px rgba(245,158,11,0.8))' }} />
          </div>
        </div>

        <h2
          className="text-2xl font-semibold text-white mb-3"
          style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(8px)', transition: 'all 0.6s ease 0.2s' }}
        >
          {t('ready_title')}
        </h2>
        <p
          className="text-sm font-light text-white/45 leading-relaxed mb-10"
          style={{ whiteSpace: 'pre-line', opacity: visible ? 1 : 0, transition: 'opacity 0.6s ease 0.35s' }}
        >
          {t('ready_desc')}
        </p>

        {/* Shimmer CTA button */}
        <button
          onClick={handlePress}
          className="w-full flex items-center justify-center gap-2.5 h-14 rounded-2xl text-base font-semibold text-black relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
            boxShadow: pressed ? '0 4px 12px rgba(245,158,11,0.2)' : '0 8px 28px rgba(245,158,11,0.42)',
            transform: pressed ? 'scale(0.97)' : 'scale(1)',
            transition: 'transform 0.15s ease, box-shadow 0.15s ease, opacity 0.6s ease 0.5s',
            opacity: visible ? 1 : 0,
          }}
        >
          {/* Shimmer overlay */}
          <span
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.28) 50%, transparent 100%)',
              width: '60%',
              animationName: 'onb-shimmer',
              animationDuration: '2.6s',
              animationTimingFunction: 'ease-in-out',
              animationIterationCount: 'infinite',
              animationDelay: '1.2s',
            } as React.CSSProperties}
          />
          <span className="relative z-10 flex items-center gap-2.5">
            {t('start')} <ArrowRight size={16} strokeWidth={2.5} />
          </span>
        </button>
      </div>
    </div>
  );
}
