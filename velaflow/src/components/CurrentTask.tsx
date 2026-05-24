interface CurrentTaskProps {
  taskText: string;
  ringColor: string;
  cyclePosition: number; // 0-3, how many focus sessions done in current cycle
}

export function CurrentTask({ taskText, ringColor, cyclePosition }: CurrentTaskProps) {
  return (
    <div className="flex flex-col items-center gap-2 mt-3 relative z-20 px-8">
      {/* Cycle dots — 4 dots showing position in the focus→break cycle */}
      <div className="flex items-center gap-1.5">
        {[0, 1, 2, 3].map(i => (
          <div
            key={i}
            className="rounded-full transition-all duration-500"
            style={{
              width: i < cyclePosition ? 8 : 6,
              height: i < cyclePosition ? 8 : 6,
              background: i < cyclePosition ? ringColor : 'rgba(255,255,255,0.15)',
              boxShadow: i < cyclePosition ? `0 0 6px ${ringColor}` : 'none',
            }}
          />
        ))}
      </div>

      {/* Active task label */}
      {taskText && (
        <p className="text-white/40 text-[12px] text-center truncate max-w-[260px] px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.06]">
          {taskText}
        </p>
      )}
    </div>
  );
}
