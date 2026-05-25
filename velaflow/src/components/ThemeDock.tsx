
import { THEMES } from '../constants/themes';
import { useT } from '../i18n';

interface ThemeDockProps {
  currentTheme: string;
  onChangeTheme: (themeId: string) => void;
}

export function ThemeDock({ currentTheme, onChangeTheme }: ThemeDockProps) {
  const { t } = useT();
  return (
    <div className="absolute right-3 top-[30%] h-[320px] w-16 z-50 flex flex-col items-center pointer-events-auto" role="listbox" aria-label={t('theme_picker')}>
      <div className="w-full h-full mask-edges-y relative">
        <div className="flex flex-col gap-4 overflow-y-auto hide-scrollbar snap-y snap-mandatory h-full w-full py-2">
          {Object.values(THEMES).map(theme => {
            const ThemeIcon = theme.icon;
            const isSelected = currentTheme === theme.id;
            return (
              <button
                key={theme.id}
                role="option"
                aria-selected={isSelected}
                aria-label={t('theme_' + theme.id)}
                onClick={e => {
                  onChangeTheme(theme.id);
                  (e.currentTarget as HTMLElement).scrollIntoView({ behavior: 'smooth', block: 'center' });
                }}
                className={`flex-none w-12 h-12 mx-auto rounded-2xl flex items-center justify-center transition-all duration-300 snap-center
                  ${isSelected ? 'bg-white/20 shadow-[0_0_15px_rgba(255,255,255,0.3)] border border-white/40 scale-110' : 'bg-[#0a0a0a]/60 border border-white/10 opacity-40 hover:opacity-100 hover:scale-105 backdrop-blur-md'}`}
                title={t('theme_' + theme.id)}
              >
                <ThemeIcon size={20} className={isSelected ? 'text-white' : 'text-white/60'} />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
