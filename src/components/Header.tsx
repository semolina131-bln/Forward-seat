import { Train } from 'lucide-react';

interface HeaderProps {
  onLogoClick?: () => void;
}

export function Header({ onLogoClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-slate-100">
      <div className="max-w-lg mx-auto px-4 h-14 flex items-center gap-2.5">
        <button
          onClick={onLogoClick}
          className="flex items-center gap-2.5 group focus:outline-none"
          aria-label="Zur Startseite"
        >
          <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center shadow-sm group-hover:bg-brand-700 transition-colors">
            <Train className="w-4.5 h-4.5 text-white" size={18} />
          </div>
          <span className="font-semibold text-slate-800 text-[15px] tracking-tight">
            Forward<span className="text-brand-600">Seat</span>
          </span>
        </button>
        <div className="ml-auto">
          <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
            Beta
          </span>
        </div>
      </div>
    </header>
  );
}
