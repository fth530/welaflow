import { Brain, Coffee, Moon, Sliders } from 'lucide-react';
import type { ModeData } from '../types';

export const MODES_UI: Record<string, ModeData & { icon: any }> = {
  focus: {
    id: 'focus', label: 'Odak', icon: Brain,
    color: 'from-amber-400 via-orange-600 to-red-950', baseBg: 'bg-[#030201]', textColor: 'text-amber-50',
    shadow: 'rgba(245, 158, 11, 0.7)', glow1: 'rgba(245, 158, 11, 0.3)', glow2: 'rgba(220, 38, 38, 0.25)',
    flame: 'linear-gradient(-45deg, #c2410c 0%, #ea580c 30%, #f59e0b 60%, #fef08a 100%)',
    flameCore: '#fef3c7', particleColor: '#fbbf24', ringColor: '#f59e0b'
  },
  shortBreak: {
    id: 'shortBreak', label: 'Kısa Mola', icon: Coffee,
    color: 'from-cyan-200 via-cyan-600 to-slate-950', baseBg: 'bg-[#010308]', textColor: 'text-cyan-50',
    shadow: 'rgba(6, 182, 212, 0.7)', glow1: 'rgba(6, 182, 212, 0.3)', glow2: 'rgba(59, 130, 246, 0.25)',
    flame: 'linear-gradient(-45deg, #0369a1 0%, #0284c7 30%, #06b6d4 60%, #cffafe 100%)',
    flameCore: '#ecfeff', particleColor: '#67e8f9', ringColor: '#06b6d4'
  },
  longBreak: {
    id: 'longBreak', label: 'Uzun Mola', icon: Moon,
    color: 'from-fuchsia-300 via-purple-600 to-black', baseBg: 'bg-[#030108]', textColor: 'text-purple-50',
    shadow: 'rgba(168, 85, 247, 0.7)', glow1: 'rgba(168, 85, 247, 0.3)', glow2: 'rgba(79, 70, 229, 0.25)',
    flame: 'linear-gradient(-45deg, #4338ca 0%, #6d28d9 30%, #a855f7 60%, #f3e8ff 100%)',
    flameCore: '#faf5ff', particleColor: '#d8b4fe', ringColor: '#a855f7'
  },
  custom: {
    id: 'custom', label: 'Özel', icon: Sliders,
    color: 'from-emerald-300 via-teal-600 to-emerald-950', baseBg: 'bg-[#010503]', textColor: 'text-emerald-50',
    shadow: 'rgba(16, 185, 129, 0.7)', glow1: 'rgba(16, 185, 129, 0.3)', glow2: 'rgba(20, 184, 166, 0.25)',
    flame: 'linear-gradient(-45deg, #0f766e 0%, #0d9488 30%, #10b981 60%, #a7f3d0 100%)',
    flameCore: '#ecfdf5', particleColor: '#34d399', ringColor: '#10b981'
  }
};

export const DEFAULT_DURATIONS: Record<string, number> = {
  focus: 25, shortBreak: 5, longBreak: 15, custom: 45
};
