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
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const srText = mins > 0
    ? `${mins} dakika ${secs > 0 ? `${secs} saniye` : ''} kaldı`
    : `${secs} saniye kaldı`;

  return (
    <div className="flex flex-col items-center mt-10 relative z-30 pointer-events-none">
      {/* Screen reader: announces time every minute boundary to avoid excessive interruptions */}
      <div
        role="timer"
        aria-live="polite"
        aria-atomic="true"
        aria-label={srText}
        className="sr-only"
      >
        {secs === 0 ? srText : null}
      </div>

      <h2
        className={`text-[7rem] leading-[0.85] font-extralight tracking-tighter tabular-nums text-glow transition-all duration-1000 ${isActive ? 'timer-breathe' : ''}`}
        style={{ '--flame-shadow': shadow } as CSSProperties}
        aria-hidden="true"
      >
        {formatTime(timeLeft)}
      </h2>

      <div className="flex flex-col items-center mt-6 h-6">
        <div className={`flex items-center gap-1.5 text-white/50 transition-all duration-700 ${isActive && timeLeft > 0 ? 'opacity-100' : 'opacity-0'}`}>
          <Clock size={14} aria-hidden="true" />
          <span className="text-[12px] tracking-wider font-semibold">
            <span className="sr-only">Tahmini bitiş saati: </span>
            Bitiş: {getEndTime()}
          </span>
        </div>
      </div>
    </div>
  );
}
