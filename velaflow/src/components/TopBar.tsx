
import { Sparkles, Settings } from 'lucide-react';

interface TopBarProps {
  shadow: string;
  textColor: string;
  onSettingsOpen: () => void;
}

export function TopBar({ shadow, textColor, onSettingsOpen }: TopBarProps) {
  return (
    <div className="flex justify-between items-center p-8 pt-16 relative z-20">
      <div className="flex items-center gap-3">
        <Sparkles size={26} className={textColor} style={{ filter: `drop-shadow(0 0 12px ${shadow})` }} />
        <h1 className="text-[26px] font-serif text-white tracking-[0.1em] italic">Vela<span className="font-sans not-italic font-light opacity-50 text-[22px] tracking-[0.2em] ml-1">Flow</span></h1>
      </div>
      <button
        onClick={onSettingsOpen}
        className="p-4 rounded-full bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.06] transition-all text-white/80 backdrop-blur-3xl shadow-[0_8px_20px_rgba(0,0,0,0.5)]"
        aria-label="Ayarları aç"
      >
        <Settings size={22} strokeWidth={1.5} />
      </button>
    </div>
  );
}
