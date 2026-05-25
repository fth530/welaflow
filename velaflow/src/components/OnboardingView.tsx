import { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, Play } from 'lucide-react';
import { useT } from '../i18n';

interface OnboardingViewProps {
  onComplete: () => void;
}

export function OnboardingView({ onComplete }: OnboardingViewProps) {
  const [page, setPage] = useState(0);
  const next = () => { if (page < 3) setPage(p => p + 1); else onComplete(); };

  return (
    <div className="fixed inset-0 bg-[#07070f] flex flex-col items-center z-[200]">
      <div className="w-full max-w-[410px] h-full flex flex-col">
        <div className="flex-1 overflow-hidden relative">
          <div
            className="flex h-full transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${page * 100}%)`, width: '400%' }}
          >
            <Page1 />
            <Page2 />
            <Page3 />
            <Page4 onComplete={onComplete} />
          </div>
        </div>
        <div className="flex items-center justify-between px-8 pb-12 pt-4">
          <div className="flex gap-2">
            {[0, 1, 2, 3].map(i => (
              <div key={i} className="h-1.5 rounded-full transition-all duration-300"
                style={{ width: i === page ? 20 : 6, background: i === page ? '#f59e0b' : 'rgba(255,255,255,0.15)' }} />
            ))}
          </div>
          {page < 3 && (
            <button onClick={next}
              className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-semibold text-black transition-transform active:scale-95"
              style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }}>
              <NextLabel /> <ArrowRight size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function NextLabel() {
  const { t } = useT();
  return <>{t('next')}</>;
}

function Page1() {
  const { t } = useT();
  const [visible, setVisible] = useState(false);
  useEffect(() => { const id = setTimeout(() => setVisible(true), 80); return () => clearTimeout(id); }, []);
  return (
    <div className="w-1/4 h-full flex-shrink-0 flex flex-col items-center justify-center px-10 text-center">
      <div className="transition-all duration-700" style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(16px)' }}>
        <div className="relative flex items-center justify-center mb-12">
          <div className="absolute rounded-full" style={{ width: 180, height: 180, background: 'radial-gradient(circle, rgba(245,158,11,0.12) 0%, transparent 70%)', animation: 'pulse 3s ease-in-out infinite' }} />
          <div className="w-32 h-32 rounded-full border border-[rgba(245,158,11,0.2)] flex items-center justify-center">
            <div className="w-24 h-24 rounded-full border border-[rgba(245,158,11,0.4)] flex items-center justify-center">
              <Sparkles size={44} strokeWidth={1} style={{ color: '#f59e0b', filter: 'drop-shadow(0 0 16px #f59e0b)' }} />
            </div>
          </div>
        </div>
        <div className="flex items-baseline justify-center gap-0 mb-3">
          <span className="text-4xl font-serif italic text-white">Vela</span>
          <span className="text-3xl font-extralight text-white/40 tracking-[6px]">Flow</span>
        </div>
        <p className="text-sm font-light text-white/40 tracking-widest">{t('tagline')}</p>
      </div>
    </div>
  );
}

function Page2() {
  const { t } = useT();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setVisible(true), 80);
    const t2 = setTimeout(() => setProgress(0.72), 200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  const r = 54; const circ = 2 * Math.PI * r; const offset = circ * (1 - progress);
  return (
    <div className="w-1/4 h-full flex-shrink-0 flex flex-col items-center justify-center px-8 text-center">
      <div className="transition-all duration-500" style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(12px)' }}>
        <div className="relative flex items-center justify-center mb-10">
          <svg width="140" height="140" viewBox="0 0 140 140">
            <circle cx="70" cy="70" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
            <circle cx="70" cy="70" r={r} fill="none" stroke="url(#grad2)" strokeWidth="10" strokeLinecap="round"
              strokeDasharray={circ} strokeDashoffset={offset} transform="rotate(-90 70 70)"
              style={{ transition: 'stroke-dashoffset 1.8s ease-out' }} />
            <defs><linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fbbf24" /><stop offset="100%" stopColor="#ea580c" />
            </linearGradient></defs>
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-3xl font-thin tabular-nums text-white">25:00</span>
            <span className="text-[10px] font-medium tracking-[3px] uppercase" style={{ color: '#f59e0b' }}>{t('mode_focus')}</span>
          </div>
        </div>
        <h2 className="text-xl font-semibold text-white mb-3">{t('pomodoro_title')}</h2>
        <p className="text-sm font-light text-white/45 leading-relaxed mb-8" style={{ whiteSpace: 'pre-line' }}>{t('pomodoro_desc')}</p>
        <div className="flex items-end justify-center gap-5">
          {[t('focus_label'), t('focus_label'), t('focus_label'), t('long_break_label')].map((label, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <div className="rounded-full transition-all duration-500" style={{
                width: 10, height: 10,
                background: i < Math.round(progress * 4) ? '#f59e0b' : 'rgba(255,255,255,0.1)',
                boxShadow: i < Math.round(progress * 4) ? '0 0 8px #f59e0b' : 'none',
                transitionDelay: `${i * 0.15}s`,
              }} />
              <span className="text-[9px] text-white/30 whitespace-pre-line text-center">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Page3() {
  const { t } = useT();
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  useEffect(() => { const id = setTimeout(() => setVisible(true), 80); return () => clearTimeout(id); }, []);
  const themes = [
    { icon: '🕯️', name: t('theme_candle'),    color: '#f59e0b' },
    { icon: '⏳', name: t('theme_hourglass'), color: '#06b6d4' },
    { icon: '🧊', name: t('theme_icecube'),   color: '#a855f7' },
    { icon: '🌳', name: t('theme_tree'),      color: '#22c55e' },
    { icon: '🪐', name: t('theme_space'),     color: '#ec4899' },
  ];
  return (
    <div className="w-1/4 h-full flex-shrink-0 flex flex-col items-center justify-center px-7">
      <div className="w-full transition-all duration-500" style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(12px)' }}>
        <h2 className="text-xl font-semibold text-white text-center mb-2">{t('themes_title')}</h2>
        <p className="text-sm font-light text-white/45 text-center mb-6 leading-relaxed" style={{ whiteSpace: 'pre-line' }}>{t('themes_desc')}</p>
        <div className="flex gap-2 justify-center mb-6">
          {themes.map((th, i) => (
            <button key={i} onClick={() => setActive(i)} className="flex flex-col items-center gap-1.5 transition-all duration-200">
              <div className="w-11 h-11 rounded-2xl flex items-center justify-center text-xl transition-all duration-200"
                style={{ background: active === i ? `${th.color}20` : 'rgba(255,255,255,0.04)', border: `1px solid ${active === i ? `${th.color}66` : 'rgba(255,255,255,0.07)'}`, boxShadow: active === i ? `0 0 12px ${th.color}40` : 'none', transform: active === i ? 'scale(1.08)' : 'scale(1)' }}>
                {th.icon}
              </div>
              <span className="text-[8px] font-medium text-center leading-tight max-w-[44px]"
                style={{ color: active === i ? th.color : 'rgba(255,255,255,0.25)' }}>{th.name}</span>
            </button>
          ))}
        </div>
        <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.03)' }}>
          {[
            { text: t('example_task1'), done: 4, goal: 4, completed: true },
            { text: t('example_task2'), done: 1, goal: 3, completed: false, isActive: true },
          ].map((task, i) => (
            <div key={i}>
              {i > 0 && <div style={{ height: 1, background: 'rgba(255,255,255,0.05)' }} />}
              <div className="flex items-center gap-2.5 px-4 py-3">
                <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ border: `1.5px solid ${task.completed ? '#f59e0b' : 'rgba(255,255,255,0.2)'}`, background: task.completed ? 'rgba(245,158,11,0.15)' : 'transparent' }}>
                  {task.completed && <span style={{ color: 'white', fontSize: 8, fontWeight: 700 }}>✓</span>}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] truncate" style={{ color: task.completed ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.85)', textDecoration: task.completed ? 'line-through' : 'none' }}>{task.text}</p>
                  <div className="flex gap-1 mt-1 items-center">
                    {Array.from({ length: task.goal }, (_, j) => (
                      <div key={j} className="rounded-full" style={{ width: 5, height: 5, background: j < task.done ? '#f59e0b' : 'rgba(255,255,255,0.12)' }} />
                    ))}
                    <span className="text-[8px] text-white/30 ml-0.5">{task.done}/{task.goal}</span>
                  </div>
                </div>
                {task.isActive && <Play size={10} style={{ color: '#f59e0b', flexShrink: 0 }} fill="#f59e0b" />}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Page4({ onComplete }: { onComplete: () => void }) {
  const { t } = useT();
  const [visible, setVisible] = useState(false);
  useEffect(() => { const id = setTimeout(() => setVisible(true), 80); return () => clearTimeout(id); }, []);
  return (
    <div className="w-1/4 h-full flex-shrink-0 flex flex-col items-center justify-center px-8 text-center">
      <div className="w-full transition-all duration-700" style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(16px)' }}>
        <div className="relative flex items-center justify-center mb-12">
          {[0, 1, 2].map(i => (
            <div key={i} className="absolute rounded-full" style={{ width: 110 + i * 40, height: 110 + i * 40, border: '1px solid rgba(245,158,11,0.06)' }} />
          ))}
          <div className="w-28 h-28 rounded-full flex items-center justify-center"
            style={{ background: 'radial-gradient(circle at 35% 35%, rgba(245,158,11,0.3), rgba(234,88,12,0.1))', boxShadow: '0 0 32px rgba(245,158,11,0.25)' }}>
            <Play size={36} fill="white" style={{ color: 'white', transform: 'translateX(3px)', filter: 'drop-shadow(0 0 12px rgba(245,158,11,0.6))' }} />
          </div>
        </div>
        <h2 className="text-2xl font-semibold text-white mb-3">{t('ready_title')}</h2>
        <p className="text-sm font-light text-white/45 leading-relaxed mb-10" style={{ whiteSpace: 'pre-line' }}>{t('ready_desc')}</p>
        <button onClick={onComplete}
          className="w-full flex items-center justify-center gap-2.5 h-14 rounded-2xl text-base font-semibold text-black transition-transform active:scale-95"
          style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)', boxShadow: '0 8px 24px rgba(245,158,11,0.35)' }}>
          {t('start')} <ArrowRight size={16} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}
