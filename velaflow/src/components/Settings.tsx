import { X } from 'lucide-react';
import { MODES_UI } from '../constants/modes';
import { useT, SUPPORTED_LOCALES, LOCALE_NAMES, LOCALE_FLAGS } from '../i18n';

interface SettingsProps {
  isOpen: boolean;
  durations: Record<string, number>;
  onClose: () => void;
  onDurationChange: (mode: string, value: string) => void;
}

export function Settings({ isOpen, durations, onClose, onDurationChange }: SettingsProps) {
  const { t, locale, setLocale } = useT();

  return (
    <div
      className={`absolute inset-0 z-50 bg-[#050505]/85 backdrop-blur-3xl flex flex-col px-6 py-14 transition-all duration-500 ease-out ${isOpen ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none translate-y-10'}`}
      role="dialog"
      aria-modal="true"
      aria-label={t('settings')}
    >
      <div className="flex justify-between items-center mb-6 mt-4 px-2 shrink-0">
        <h2 className="text-3xl font-light text-white tracking-widest">{t('settings')}</h2>
        <button onClick={onClose} aria-label={t('close')} className="p-3 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] transition-all text-white/70">
          <X size={24} />
        </button>
      </div>

      <div className="flex flex-col gap-8 overflow-y-auto flex-1 hide-scrollbar px-2 pb-24">

        {/* Language selector */}
        <div className="flex flex-col gap-3">
          <h3 className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase ml-1">{t('language')}</h3>
          <div className="grid grid-cols-4 gap-2">
            {SUPPORTED_LOCALES.map(l => (
              <button
                key={l}
                onClick={() => setLocale(l)}
                className="flex flex-col items-center gap-1 py-2.5 px-1 rounded-2xl border transition-all text-xs font-medium"
                style={{
                  background: locale === l ? 'rgba(245,158,11,0.1)' : 'rgba(255,255,255,0.02)',
                  borderColor: locale === l ? 'rgba(245,158,11,0.4)' : 'rgba(255,255,255,0.06)',
                  color: locale === l ? '#f59e0b' : 'rgba(255,255,255,0.45)',
                }}
              >
                <span className="text-base">{LOCALE_FLAGS[l]}</span>
                <span className="text-[9px] leading-tight">{LOCALE_NAMES[l]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Durations */}
        <div className="flex flex-col gap-4">
          <h3 className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase ml-1">{t('durations')}</h3>
          {Object.keys(MODES_UI).map(key => {
            const mode = MODES_UI[key];
            const Icon = mode.icon;
            return (
              <div key={key} className="bg-white/[0.02] p-5 rounded-3xl border border-white/[0.05]">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl" style={{ backgroundColor: mode.glow1 }}>
                      <Icon size={18} className="text-white" aria-hidden="true" />
                    </div>
                    <span className="text-white/90 font-medium tracking-wide">{t(`mode_${key}`)}</span>
                  </div>
                  <span className="text-xl font-light tabular-nums" style={{ color: mode.ringColor }}>{durations[key]} {t('unit_min')}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="120"
                  value={durations[key]}
                  onChange={e => onDurationChange(key, e.target.value)}
                  aria-label={`${t(`mode_${key}`)} ${t('durations')}`}
                  aria-valuemin={1}
                  aria-valuemax={120}
                  aria-valuenow={durations[key]}
                />
              </div>
            );
          })}
        </div>

      </div>

      <div className="absolute bottom-8 left-8 right-8 shrink-0">
        <button onClick={onClose} className="w-full py-4 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white font-medium tracking-wider backdrop-blur-md transition-all shadow-[0_10px_20px_rgba(0,0,0,0.5)]">{t('close')}</button>
      </div>
    </div>
  );
}
