import { useState } from 'react';
import {
  Train,
  CalendarDays,
  MapPin,
  Hash,
  Armchair,
  TicketCheck,
  ArrowRight,
  Info,
} from 'lucide-react';
import type { TrainFormData } from '../types';

interface SearchFormProps {
  onSubmit: (data: TrainFormData) => void;
  onBack: () => void;
}

const inputBase =
  'w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all';

const labelBase = 'block text-xs font-medium text-slate-500 mb-1.5';

interface FieldProps {
  label: string;
  icon: React.ReactNode;
  required?: boolean;
  children: React.ReactNode;
}

function Field({ label, icon, required, children }: FieldProps) {
  return (
    <div>
      <label className={labelBase}>
        <span className="inline-flex items-center gap-1.5">
          <span className="text-brand-500">{icon}</span>
          {label}
          {required && <span className="text-rose-400">*</span>}
        </span>
      </label>
      {children}
    </div>
  );
}

const today = new Date().toISOString().split('T')[0];

export function SearchForm({ onSubmit, onBack }: SearchFormProps) {
  const [form, setForm] = useState<TrainFormData>({
    trainNumber: '',
    travelDate: today,
    departureStation: '',
    arrivalStation: '',
    wagonNumber: '',
    seatNumber: '',
    orderNumber: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof TrainFormData, string>>>({});

  function update(field: keyof TrainFormData, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function validate(): boolean {
    const next: typeof errors = {};
    if (!form.trainNumber.trim()) next.trainNumber = 'Bitte Zugnummer eingeben';
    if (!form.travelDate) next.travelDate = 'Bitte Datum wählen';
    if (!form.departureStation.trim()) next.departureStation = 'Bitte Startbahnhof eingeben';
    if (!form.arrivalStation.trim()) next.arrivalStation = 'Bitte Zielbahnhof eingeben';
    if (!form.wagonNumber.trim()) next.wagonNumber = 'Bitte Wagennummer eingeben';
    if (!form.seatNumber.trim()) next.seatNumber = 'Bitte Sitznummer eingeben';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) onSubmit(form);
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-6 animate-slide-up">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-brand-600 transition-colors mb-6"
      >
        <ArrowRight size={12} className="rotate-180" />
        Zurück
      </button>

      <div className="mb-6">
        <h1 className="text-xl font-bold text-slate-800">Reservierung prüfen</h1>
        <p className="text-sm text-slate-500 mt-1">
          Gib deine Reisedaten ein, um die voraussichtliche Sitzrichtung zu erfahren.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-4 space-y-4">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Zuginformation
          </p>

          <Field label="Zugnummer" icon={<Train size={13} />} required>
            <input
              type="text"
              placeholder="z. B. ICE 703"
              value={form.trainNumber}
              onChange={(e) => update('trainNumber', e.target.value)}
              className={inputBase}
            />
            {errors.trainNumber && (
              <p className="mt-1 text-xs text-rose-500">{errors.trainNumber}</p>
            )}
          </Field>

          <Field label="Reisedatum" icon={<CalendarDays size={13} />} required>
            <input
              type="date"
              value={form.travelDate}
              min={today}
              onChange={(e) => update('travelDate', e.target.value)}
              className={inputBase}
            />
            {errors.travelDate && (
              <p className="mt-1 text-xs text-rose-500">{errors.travelDate}</p>
            )}
          </Field>
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-4 space-y-4">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Strecke
          </p>

          <Field label="Startbahnhof" icon={<MapPin size={13} />} required>
            <input
              type="text"
              placeholder="z. B. Hamburg Hbf"
              value={form.departureStation}
              onChange={(e) => update('departureStation', e.target.value)}
              className={inputBase}
            />
            {errors.departureStation && (
              <p className="mt-1 text-xs text-rose-500">{errors.departureStation}</p>
            )}
          </Field>

          <Field label="Zielbahnhof" icon={<MapPin size={13} />} required>
            <input
              type="text"
              placeholder="z. B. München Hbf"
              value={form.arrivalStation}
              onChange={(e) => update('arrivalStation', e.target.value)}
              className={inputBase}
            />
            {errors.arrivalStation && (
              <p className="mt-1 text-xs text-rose-500">{errors.arrivalStation}</p>
            )}
          </Field>
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-4 space-y-4">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Sitzplatz
          </p>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Wagen" icon={<Hash size={13} />} required>
              <input
                type="number"
                placeholder="z. B. 5"
                min="1"
                max="20"
                value={form.wagonNumber}
                onChange={(e) => update('wagonNumber', e.target.value)}
                className={inputBase}
              />
              {errors.wagonNumber && (
                <p className="mt-1 text-xs text-rose-500">{errors.wagonNumber}</p>
              )}
            </Field>

            <Field label="Sitzplatz" icon={<Armchair size={13} />} required>
              <input
                type="number"
                placeholder="z. B. 42"
                min="1"
                max="99"
                value={form.seatNumber}
                onChange={(e) => update('seatNumber', e.target.value)}
                className={inputBase}
              />
              {errors.seatNumber && (
                <p className="mt-1 text-xs text-rose-500">{errors.seatNumber}</p>
              )}
            </Field>
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-4 space-y-4">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Optional
          </p>

          <Field label="Auftragsnummer / Reservierungsnummer" icon={<TicketCheck size={13} />}>
            <input
              type="text"
              placeholder="z. B. ABCDE123"
              value={form.orderNumber}
              onChange={(e) => update('orderNumber', e.target.value)}
              className={inputBase}
            />
          </Field>

          <div className="flex gap-2 bg-amber-50 border border-amber-100 rounded-xl px-3 py-2.5">
            <Info size={14} className="shrink-0 text-amber-500 mt-0.5" />
            <p className="text-xs text-amber-700 leading-relaxed">
              Die Auftragsnummer wird im MVP nicht verarbeitet. Sie dient nur als Platzhalter für
              eine spätere DB-Integration.
            </p>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white font-semibold text-sm rounded-2xl py-4 flex items-center justify-center gap-2 shadow-lg shadow-brand-500/20 transition-all"
        >
          Sitzrichtung prüfen
          <ArrowRight size={16} />
        </button>
      </form>
    </div>
  );
}
