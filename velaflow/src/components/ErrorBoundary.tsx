import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Sparkles, RefreshCw } from 'lucide-react';

interface Props { children: ReactNode; }
interface State { hasError: boolean; error?: Error; }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[VelaFlow] Uncaught error:', error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="fixed inset-0 bg-[#030201] flex items-center justify-center p-8">
        <div className="text-center max-w-xs">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Sparkles size={20} strokeWidth={1.5} style={{ color: '#f59e0b' }} />
            <span className="text-lg font-serif italic text-white">VelaFlow</span>
          </div>
          <p className="text-sm text-white/40 mb-8 leading-relaxed">
            Beklenmedik bir hata oluştu.<br />Verilerini kaybolmaz, sayfayı yenilemek yeterli.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="flex items-center gap-2 mx-auto px-5 py-2.5 rounded-2xl text-sm font-semibold text-black"
            style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }}
          >
            <RefreshCw size={14} /> Yenile
          </button>
          {import.meta.env.DEV && this.state.error && (
            <pre className="mt-6 text-[10px] text-white/20 text-left overflow-auto max-h-32">
              {this.state.error.message}
            </pre>
          )}
        </div>
      </div>
    );
  }
}
