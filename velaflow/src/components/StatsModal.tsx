import { X, Flame, Target, Clock } from 'lucide-react';
import type { DayStats } from '../types';
import { useT } from '../i18n';

interface StatsModalProps {
  onClose: () => void;
  todayCount: number;
  todayMinutes: number;
  streak: number;
  weeklyData: DayStats[];
  ringColor: string;
  onClearHistory: () => void;
}

export function StatsModal({ onClose, todayCount, todayMinutes, streak, weeklyData, ringColor, onClearHistory }: StatsModalProps) {
  const { t } = useT();
  const today = new Date().toISOString().slice(0, 10);
  const maxCount = Math.max(...weeklyData.map(d => d.count), 1);
  const totalWeek = weeklyData.reduce((s, d) => s + d.count, 0);
  const totalWeekMins = weeklyData.reduce((s, d) => s + d.minutes, 0);

  return (
    <div className="absolute inset-0 z-50 flex items-end" onClick={onClose}>
      <div
        className="w-full bg-[#07070f]/98 backdrop-blur-3xl rounded-t-[32px] border-t border-white/[0.08] shadow-[0_-20px_60px_rgba(0,0,0,0.9)] pb-10"
        onClick={e => e.stopPropagation()}
      >
        {/* Handle */}
        <div className="w-10 h-1 bg-white/20 rounded-full mx-auto mt-4" />

        <div className="px-6 pt-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-white text-lg font-semibold tracking-wide">{t('stats')}</h2>
            <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10 text-white/50 transition-all">
              <X size={20} />
            </button>
          </div>

          {/* Today stats */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-white/[0.04] rounded-2xl p-4 flex flex-col items-center gap-1 border border-white/[0.06]">
              <span className="text-2xl font-bold text-white">{todayCount}</span>
              <span className="text-[10px] text-white/40 uppercase tracking-widest">{t('today')}</span>
            </div>
            <div className="bg-white/[0.04] rounded-2xl p-4 flex flex-col items-center gap-1 border border-white/[0.06]">
              <span className="text-2xl font-bold text-white">{Math.round(todayMinutes)}</span>
              <span className="text-[10px] text-white/40 uppercase tracking-widest">{t('minutes')}</span>
            </div>
            <div className="bg-white/[0.04] rounded-2xl p-4 flex flex-col items-center gap-1 border border-white/[0.06]">
              <div className="flex items-center gap-1">
                <Flame size={18} className="text-orange-400" />
                <span className="text-2xl font-bold text-white">{streak}</span>
              </div>
              <span className="text-[10px] text-white/40 uppercase tracking-widest">{t('streak')}</span>
            </div>
          </div>

          {/* Weekly bar chart */}
          <div className="bg-white/[0.03] rounded-2xl p-4 border border-white/[0.06] mb-4">
            <div className="flex items-center justify-between mb-4">
              <span className="text-white/60 text-sm font-medium">{t('this_week')}</span>
              <div className="flex items-center gap-3 text-white/40 text-xs">
                <span className="flex items-center gap-1"><Target size={12} />{totalWeek} {t('focus_sessions')}</span>
                <span className="flex items-center gap-1"><Clock size={12} />{Math.round(totalWeekMins)} {t('unit_min')}</span>
              </div>
            </div>
            <div className="flex items-end justify-between gap-1" style={{ height: 80 }}>
              {weeklyData.map(day => {
                const barH = maxCount > 0 ? (day.count / maxCount) * 64 : 0;
                const isToday = day.date === today;
                return (
                  <div key={day.date} className="flex flex-col items-center gap-1 flex-1">
                    {day.count > 0 && (
                      <span className="text-[9px] text-white/50">{day.count}</span>
                    )}
                    <div
                      className="w-full rounded-t-md transition-all duration-500"
                      style={{
                        height: Math.max(barH, day.count > 0 ? 4 : 2),
                        background: isToday ? ringColor : 'rgba(255,255,255,0.12)',
                        boxShadow: isToday ? `0 0 8px ${ringColor}60` : 'none',
                      }}
                    />
                    <span className={`text-[9px] ${isToday ? 'text-white/80' : 'text-white/30'}`}>{day.dayLabel}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            onClick={() => { if (confirm(t('clear_history') + '?')) onClearHistory(); }}
            className="w-full text-center text-[11px] text-white/20 hover:text-white/40 transition-colors py-2"
          >
            {t('clear_history')}
          </button>
        </div>
      </div>
    </div>
  );
}
