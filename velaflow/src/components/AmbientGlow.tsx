

interface AmbientGlowProps {
  glow1: string;
  glow2: string;
  ringColor: string;
  isActive: boolean;
}

export function AmbientGlow({ glow1, glow2, ringColor, isActive }: AmbientGlowProps) {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none mix-blend-screen opacity-80" aria-hidden="true">
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[350px] h-[350px] opacity-20 focus-aura">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="48" stroke={ringColor} strokeWidth="0.5" fill="none" strokeDasharray="4 6" />
        </svg>
      </div>
      <div
        className={`absolute top-0 left-[-20%] w-[120%] h-[70%] rounded-full blur-[120px] transition-colors duration-1000 blob-1 ${isActive ? '' : 'opacity-30'}`}
        style={{ background: `radial-gradient(ellipse, ${glow1} 0%, transparent 60%)` }}
      />
      <div
        className={`absolute top-[20%] right-[-30%] w-[100%] h-[60%] rounded-full blur-[100px] transition-colors duration-1000 blob-2 ${isActive ? '' : 'opacity-30'}`}
        style={{ background: `radial-gradient(circle, ${glow2} 0%, transparent 70%)` }}
      />
    </div>
  );
}
