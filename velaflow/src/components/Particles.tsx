import type { CSSProperties } from 'react';

interface Particle {
  id: number;
  left: string;
  animationDuration: string;
  animationDelay: string;
  size: string;
  driftDirection: number;
}

interface ParticlesProps {
  isActive: boolean;
  particles: Particle[];
}

export function Particles({ isActive, particles }: ParticlesProps) {
  return (
    <div className={`absolute inset-0 pointer-events-none ${isActive ? 'particles-active' : ''}`} aria-hidden="true">
      {particles.map(p => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            '--duration': p.animationDuration,
            '--delay': p.animationDelay,
            '--drift': p.driftDirection,
          } as CSSProperties}
        />
      ))}
    </div>
  );
}
