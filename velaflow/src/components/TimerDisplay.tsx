import type { CSSProperties } from 'react';
import { Clock } from 'lucide-react';

interface TimerDisplayProps {
  timeLeft: number;
  isActive: boolean;
  shadow: string;
  formatTime: (s: number) => string;
  getEndTime: () => string;
}

export function TimerDisplay({ timeLeft, isActive, shadow, formatTime, getEndTime }: TimerDisplayProps) {
  return (
    <div className="flex flex-col items-center mt-10 relative z-30 pointer-events-none">
      <h2
        className={`text-[7rem] leading-[0.85] font-extralight tracking-tighter tabular-nums text-glow transition-all duration-1000 ${isActive ? 'timer-breathe' : ''}`}
        style={{ '--flame-shadow': shadow } as CSSProperties}
        aria-live="polite"
        aria-label={`Kalan süre: ${formatTime(timeLeft)}`}
      >
        {formatTime(timeLeft)}
      </h2>
      <div className="flex flex-col items-center mt-6 h-6">
        <div className={`flex items-center gap-1.5 text-white/50 transition-all duration-700 ${isActive && timeLeft > 0 ? 'opacity-100' : 'opacity-0'}`}>
          <Clock size={14} />
          <span className="text-[12px] tracking-wider font-semibold">Bitiş: {getEndTime()}</span>
        </div>
      </div>
    </div>
  );
}
