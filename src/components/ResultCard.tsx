import {
  ArrowRight,
  ArrowLeft,
  HelpCircle,
  AlertTriangle,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Armchair,
  Route,
  Info,
  BarChart3,
  ShieldAlert,
} from 'lucide-react';
import type { SeatPrediction, TrainFormData } from '../types';
import { InfoCard } from './InfoCard';

interface ResultCardProps {
  prediction: SeatPrediction;
  formData: TrainFormData;
  onBack: () => void;
  onReset: () => void;
}

const statusConfig = {
  forward: {
    label: 'Voraussichtlich vorwärts',
    sublabel: 'in Fahrtrichtung',
    icon: <ArrowRight size={32} />,
    bg: 'bg-emerald-500',
    lightBg: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-700',
    badge: 'bg-emerald-100 text-emerald-700',
    dot: 'bg-emerald-500',
    StatusIcon: CheckCircle2,
    statusColor: 'text-emerald-500',
  },
  backward: {
    label: 'Voraussichtlich rückwärts',
    sublabel: 'entgegen der Fahrtrichtung',
    icon: <ArrowLeft size={32} />,
    bg: 'bg-rose-500',
    lightBg: 'bg-rose-50',
    border: 'border-rose-200',
    text: 'text-rose-700',
    badge: 'bg-rose-100 text-rose-700',
    dot: 'bg-rose-500',
    StatusIcon: XCircle,
    statusColor: 'text-rose-500',
  },
  unclear: {
    label: 'Richtung unklar',
    sublabel: 'Keine verlässliche Aussage möglich',
    icon: <HelpCircle size={32} />,
    bg: 'bg-amber-500',
    lightBg: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-700',
    badge: 'bg-amber-100 text-amber-700',
    dot: 'bg-amber-500',
    StatusIcon: AlertTriangle,
    statusColor: 'text-amber-500',
  },
  'direction-change': {
    label: 'Richtungswechsel möglich',
    sublabel: 'Fahrtrichtung ändert sich auf der Strecke',
    icon: <RefreshCw size={28} />,
    bg: 'bg-violet-500',
    lightBg: 'bg-violet-50',
    border: 'border-violet-200',
    text: 'text-violet-700',
    badge: 'bg-violet-100 text-violet-700',
    dot: 'bg-violet-500',
    StatusIcon: RefreshCw,
    statusColor: 'text-violet-500',
  },
} as const;

function ConfidenceMeter({ value }: { value: number }) {
  const color =
    value >= 80 ? 'bg-emerald-500' : value >= 60 ? 'bg-amber-400' : 'bg-rose-400';

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-500">Confidence</span>
        <span className="text-sm font-bold text-slate-700">{value} %</span>
      </div>
      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${color}`}
          style={{ width: `${value}%` }}
        />
      </div>
      <p className="text-xs text-slate-400">
        {value >= 80
          ? 'Hohe Verlässlichkeit auf Basis bekannter Wagendaten'
          : value >= 60
          ? 'Mittlere Verlässlichkeit – bitte zusätzlich prüfen'
          : 'Geringe Verlässlichkeit – Einschätzung unsicher'}
      </p>
    </div>
  );
}

export function ResultCard({ prediction, formData, onBack, onReset }: ResultCardProps) {
  const cfg = statusConfig[prediction.result];
  const { StatusIcon } = cfg;

  return (
    <div className="max-w-lg mx-auto px-4 py-6 space-y-4 animate-slide-up">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-brand-600 transition-colors"
      >
        <ArrowRight size={12} className="rotate-180" />
        Zurück zur Eingabe
      </button>

      {/* Main status card */}
      <div className={`rounded-2xl overflow-hidden shadow-lg`}>
        <div className={`${cfg.bg} px-5 py-6 text-white`}>
          <div className="flex items-start justify-between">
            <div>
              <div className="opacity-80 text-xs font-medium mb-2 uppercase tracking-wider">
                Ergebnis
              </div>
              <div className="font-bold text-2xl leading-tight">{cfg.label}</div>
              <div className="opacity-80 text-sm mt-1">{cfg.sublabel}</div>
            </div>
            <div className="opacity-90 mt-1">{cfg.icon}</div>
          </div>

          <div className="mt-5 bg-white/10 rounded-xl p-3 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs opacity-75 font-medium">Confidence Score</span>
              <span className="font-bold text-lg">{prediction.confidence} %</span>
            </div>
            <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-700"
                style={{ width: `${prediction.confidence}%` }}
              />
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="bg-white px-5 py-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            <Armchair size={12} />
            Platzdetails
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-50 rounded-xl px-3 py-2.5">
              <div className="text-xs text-slate-400 mb-0.5">Zug</div>
              <div className="text-sm font-semibold text-slate-700">{formData.trainNumber}</div>
            </div>
            <div className="bg-slate-50 rounded-xl px-3 py-2.5">
              <div className="text-xs text-slate-400 mb-0.5">Datum</div>
              <div className="text-sm font-semibold text-slate-700">
                {new Date(formData.travelDate).toLocaleDateString('de-DE', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                })}
              </div>
            </div>
            <div className="bg-slate-50 rounded-xl px-3 py-2.5">
              <div className="text-xs text-slate-400 mb-0.5">Wagen</div>
              <div className="text-sm font-semibold text-slate-700">{formData.wagonNumber}</div>
            </div>
            <div className="bg-slate-50 rounded-xl px-3 py-2.5">
              <div className="text-xs text-slate-400 mb-0.5">Sitzplatz</div>
              <div className="text-sm font-semibold text-slate-700">{formData.seatNumber}</div>
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl px-3 py-2.5 flex items-center gap-2">
            <Route size={14} className="text-slate-400 shrink-0" />
            <div className="text-sm text-slate-600">
              <span className="font-medium">{formData.departureStation}</span>
              <span className="text-slate-400 mx-1.5">→</span>
              <span className="font-medium">{formData.arrivalStation}</span>
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl px-3 py-2.5">
            <div className="text-xs text-slate-400 mb-0.5">Erkannter Zugtyp</div>
            <div className="text-sm font-semibold text-slate-700">{prediction.trainType}</div>
            <div className="text-xs text-slate-400 mt-0.5">{prediction.wagonClass}</div>
          </div>
        </div>
      </div>

      {/* Explanation */}
      <div className={`${cfg.lightBg} ${cfg.border} border rounded-2xl px-4 py-4`}>
        <div className={`flex items-center gap-2 mb-2 ${cfg.text}`}>
          <StatusIcon size={15} />
          <span className="text-xs font-semibold uppercase tracking-wider">Erklärung</span>
        </div>
        <p className={`text-sm leading-relaxed ${cfg.text}`}>{prediction.explanation}</p>
        <ul className="mt-3 space-y-1">
          {prediction.details.map((d) => (
            <li key={d} className="flex items-center gap-2 text-xs text-slate-500">
              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${cfg.dot}`} />
              {d}
            </li>
          ))}
        </ul>
      </div>

      {/* Confidence meter */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-4 py-4">
        <div className="flex items-center gap-2 mb-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
          <BarChart3 size={12} />
          Verlässlichkeit
        </div>
        <ConfidenceMeter value={prediction.confidence} />
      </div>

      {/* Warning */}
      <div className="bg-amber-50 border border-amber-100 rounded-2xl px-4 py-4 flex gap-3">
        <ShieldAlert size={16} className="shrink-0 text-amber-500 mt-0.5" />
        <p className="text-xs text-amber-700 leading-relaxed">
          <strong>Wichtiger Hinweis:</strong> Die tatsächliche Fahrtrichtung kann sich durch
          Ersatzgarnituren, gedrehte Wagenreihung oder betriebliche Änderungen kurzfristig ändern.
          Diese Prognose ersetzt keine offizielle Auskunft der Bahn.
        </p>
      </div>

      {/* Info cards */}
      <div className="space-y-2">
        <InfoCard icon={<HelpCircle size={16} />} title="Warum ist das nur eine Prognose?">
          <p className="mt-2">
            Zugreihungen, Ersatzgarnituren und kurzfristige Betriebsänderungen können die
            tatsächliche Sitzrichtung beeinflussen. Unsere Prognose basiert auf typischen
            Wagenreihungsmustern, nicht auf Echtzeit-Daten der Bahn.
          </p>
        </InfoCard>

        <InfoCard icon={<BarChart3 size={16} />} title="Was bedeutet Confidence?">
          <p className="mt-2">
            Der Confidence Score gibt an, wie verlässlich unsere Einschätzung ist – auf Basis der
            Datenlage für diesen Zugtyp, diesen Wagen und diese Sitznummer. Je höher der Wert,
            desto besser ist die Datenbasis.
          </p>
        </InfoCard>

        <InfoCard icon={<Info size={16} />} title="Warum hilft die Auftragsnummer später?">
          <p className="mt-2">
            Mit einer echten DB-API-Anbindung könnte die Auftragsnummer genutzt werden, um die
            konkrete Garnitur, Wagenreihung und Sitzplatzzuteilung live abzufragen – für eine
            deutlich präzisere Prognose.
          </p>
        </InfoCard>
      </div>

      {/* Actions */}
      <div className="space-y-2 pb-8">
        <button
          onClick={onReset}
          className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm rounded-2xl py-4 flex items-center justify-center gap-2 shadow-lg shadow-brand-500/20 transition-all"
        >
          <RefreshCw size={16} />
          Neue Reservierung prüfen
        </button>
        <button
          onClick={onBack}
          className="w-full bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-medium text-sm rounded-2xl py-3.5 transition-all"
        >
          Eingabe anpassen
        </button>
      </div>
    </div>
  );
}
