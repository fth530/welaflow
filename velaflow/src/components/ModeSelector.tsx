import type { ComponentType } from 'react';
import { MODES_UI } from '../constants/modes';
import type { ModeData } from '../types';
import { useT } from '../i18n';

interface ModeSelectorProps {
  currentMode: string;
  modeData: ModeData & { icon: ComponentType<{ size?: number; className?: string }> };
  onChangeMode: (modeId: string) => void;
}

export function ModeSelector({ currentMode, modeData, onChangeMode }: ModeSelectorProps) {
  const { t } = useT();
  return (
    <div className="flex justify-center px-5 relative z-20 mt-2">
      <div className="glass-panel flex bg-[#0a0a0a]/60 p-1.5 rounded-[36px] backdrop-blur-3xl border border-white/[0.08] w-full justify-between shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
        {Object.values(MODES_UI).map(mode => {
          const Icon = mode.icon;
          const isSelected = currentMode === mode.id;
          return (
            <button
              key={mode.id}
              onClick={() => onChangeMode(mode.id)}
              aria-label={t('mode_' + mode.id)}
              aria-pressed={isSelected}
              className={`flex-1 flex flex-col items-center py-3.5 px-1 rounded-[28px] transition-all duration-500 ease-out relative overflow-hidden ${isSelected ? 'bg-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.4)] border border-white/[0.06]' : 'opacity-40 scale-95 hover:opacity-80 hover:bg-white/5'}`}
            >
              {isSelected && <div className="absolute inset-0 bg-gradient-to-b from-white/[0.1] to-transparent pointer-events-none" />}
              <Icon size={22} strokeWidth={isSelected ? 2.5 : 1.5} className={isSelected ? modeData.textColor : 'text-white/70'} style={isSelected ? { filter: `drop-shadow(0 0 10px ${modeData.shadow})` } : {}} />
              <span className={`text-[10px] mt-2.5 font-bold tracking-widest uppercase ${isSelected ? 'text-white' : 'text-white/70'}`}>{t('mode_' + mode.id)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
