import { Play, Pause, RotateCcw, CheckSquare } from 'lucide-react';
import type { ModeData } from '../types';

interface ControlButtonsProps {
  isActive: boolean;
  modeData: ModeData;
  onToggle: () => void;
  onReset: () => void;
  onTasksOpen: () => void;
}

export function ControlButtons({ isActive, modeData, onToggle, onReset, onTasksOpen }: ControlButtonsProps) {
  return (
    <div className="flex items-center justify-center gap-6 pb-12 relative z-20">
      <button
        onClick={onReset}
        aria-label="Sıfırla"
        className="p-4 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-white/60 hover:text-white transition-all backdrop-blur-3xl shadow-[0_8px_20px_rgba(0,0,0,0.4)]"
      >
        <RotateCcw size={22} strokeWidth={1.5} />
      </button>

      <button
        onClick={onToggle}
        aria-label={isActive ? 'Duraklat' : 'Başlat'}
        className="w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 shadow-[0_20px_50px_rgba(0,0,0,0.6)] active:scale-95"
        style={{
          background: `radial-gradient(circle at 35% 35%, rgba(255,255,255,0.25), rgba(255,255,255,0.05))`,
          border: `2px solid ${modeData.ringColor}`,
          boxShadow: `0 0 40px ${modeData.glow1}, 0 20px 50px rgba(0,0,0,0.6)`
        }}
      >
        {isActive
          ? <Pause size={36} strokeWidth={2} className="text-white" style={{ filter: `drop-shadow(0 0 12px ${modeData.shadow})` }} />
          : <Play  size={36} strokeWidth={2} className="text-white ml-1" style={{ filter: `drop-shadow(0 0 12px ${modeData.shadow})` }} />}
      </button>

      <button
        onClick={onTasksOpen}
        aria-label="Görevler"
        className="p-4 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-white/60 hover:text-white transition-all backdrop-blur-3xl shadow-[0_8px_20px_rgba(0,0,0,0.4)]"
      >
        <CheckSquare size={22} strokeWidth={1.5} />
      </button>
    </div>
  );
}
