import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface InfoCardProps {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export function InfoCard({ icon, title, children, defaultOpen = false }: InfoCardProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
      <button
        className="w-full flex items-center gap-3 px-4 py-3.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-inset"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className="shrink-0 w-8 h-8 bg-brand-50 rounded-lg flex items-center justify-center text-brand-600">
          {icon}
        </span>
        <span className="flex-1 text-sm font-medium text-slate-700">{title}</span>
        <span className="shrink-0 text-slate-400">
          {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </span>
      </button>
      {open && (
        <div className="px-4 pb-4 pt-0.5 text-sm text-slate-500 leading-relaxed border-t border-slate-50">
          {children}
        </div>
      )}
    </div>
  );
}
