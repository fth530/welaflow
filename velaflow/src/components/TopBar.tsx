import { Sparkles, Settings, BarChart2 } from 'lucide-react';
import { useT } from '../i18n';

interface TopBarProps {
  shadow: string;
  textColor: string;
  onSettingsOpen: () => void;
  onStatsOpen: () => void;
  todayCount: number;
  streak: number;
}

export function TopBar({ shadow, textColor, onSettingsOpen, onStatsOpen, todayCount, streak }: TopBarProps) {
  const { t } = useT();
  return (
    <div className="flex justify-between items-center px-8 pt-14 pb-4 relative z-20">
      <div className="flex items-center gap-3">
        <Sparkles size={26} className={textColor} style={{ filter: `drop-shadow(0 0 12px ${shadow})` }} />
        <div>
          <h1 className="text-[24px] font-serif text-white tracking-[0.1em] italic leading-none">
            Vela<span className="font-sans not-italic font-light opacity-50 text-[20px] tracking-[0.2em] ml-1">Flow</span>
          </h1>
          {(todayCount > 0 || streak > 0) && (
            <div className="flex items-center gap-2 mt-0.5">
              {todayCount > 0 && (
                <span className="text-[10px] text-white/35 flex items-center gap-0.5">
                  🍅 <span>{todayCount} {t('today').toLowerCase()}</span>
                </span>
              )}
              {todayCount > 0 && streak > 0 && <span className="text-white/20 text-[9px]">·</span>}
              {streak > 0 && (
                <span className="text-[10px] text-white/35 flex items-center gap-0.5">
                  🔥 <span>{streak} {t('unit_days')}</span>
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onStatsOpen}
          className="p-3.5 rounded-full bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.06] transition-all text-white/60 hover:text-white backdrop-blur-3xl shadow-[0_8px_20px_rgba(0,0,0,0.5)]"
          aria-label={t('aria_stats')}
        >
          <BarChart2 size={20} strokeWidth={1.5} />
        </button>
        <button
          onClick={onSettingsOpen}
          className="p-3.5 rounded-full bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.06] transition-all text-white/80 hover:text-white backdrop-blur-3xl shadow-[0_8px_20px_rgba(0,0,0,0.5)]"
          aria-label={t('aria_settings')}
        >
          <Settings size={20} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
