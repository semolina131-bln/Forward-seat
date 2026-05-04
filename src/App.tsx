import { useState, useEffect } from 'react';
import {
  ArrowRight,
  Train,
  Compass,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { Header } from './components/Header';
import { SearchForm } from './components/SearchForm';
import { ResultCard } from './components/ResultCard';
import type { AppScreen, TrainFormData, SeatPrediction } from './types';
import { predictSeatDirection } from './utils/predictSeatDirection';

function HomeScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="max-w-lg mx-auto px-4 py-8 animate-fade-in">
      {/* Hero */}
      <div className="text-center pt-6 pb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-brand-600 rounded-3xl shadow-xl shadow-brand-500/30 mb-6">
          <Train size={36} className="text-white" />
        </div>
        <h1 className="text-3xl font-bold text-slate-800 leading-tight">
          Forward<span className="text-brand-600">Seat</span>
        </h1>
        <p className="text-slate-500 mt-3 text-base leading-relaxed max-w-xs mx-auto">
          Finde heraus, ob dein Sitzplatz vorwärts fährt.
        </p>
      </div>

      {/* Explanation card */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-5 mb-6">
        <p className="text-sm text-slate-600 leading-relaxed">
          Du hast eine Bahnreservierung und fragst dich, ob du vorwärts oder rückwärts sitzt?
          Gib deine Zugnummer, Wagen und Sitznummer ein – ForwardSeat schätzt die voraussichtliche
          Sitzrichtung auf Basis bekannter Wagenreihungsmuster.
        </p>
      </div>

      {/* Feature cards */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        {[
          { icon: <Compass size={20} />, label: 'Richtung', sub: 'Vorwärts oder rückwärts?' },
          { icon: <ShieldCheck size={20} />, label: 'Sicher', sub: 'Keine Datenspeicherung' },
          { icon: <Zap size={20} />, label: 'Sofort', sub: 'Sekunden, nicht Minuten' },
        ].map(({ icon, label, sub }) => (
          <div
            key={label}
            className="bg-white border border-slate-100 rounded-2xl shadow-sm p-3 text-center"
          >
            <div className="w-9 h-9 bg-brand-50 rounded-xl flex items-center justify-center text-brand-600 mx-auto mb-2">
              {icon}
            </div>
            <div className="text-xs font-semibold text-slate-700">{label}</div>
            <div className="text-[11px] text-slate-400 mt-0.5 leading-tight">{sub}</div>
          </div>
        ))}
      </div>

      <button
        onClick={onStart}
        className="w-full bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white font-semibold text-base rounded-2xl py-4 flex items-center justify-center gap-2 shadow-lg shadow-brand-500/25 transition-all"
      >
        Reservierung prüfen
        <ArrowRight size={18} />
      </button>

      <p className="text-center text-xs text-slate-400 mt-4 leading-relaxed">
        Nur Prognosen auf Basis öffentlicher Wagenreihungsdaten.
        <br />
        Keine Garantie · Keine Datenspeicherung
      </p>
    </div>
  );
}

function LoadingScreen() {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const id = setInterval(() => setDots((d) => (d.length < 3 ? d + '.' : '')), 400);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="max-w-lg mx-auto px-4 py-16 flex flex-col items-center justify-center animate-fade-in">
      <div className="w-16 h-16 bg-brand-600 rounded-2xl flex items-center justify-center shadow-lg shadow-brand-500/30 mb-6">
        <Train size={28} className="text-white animate-pulse-slow" />
      </div>
      <h2 className="text-lg font-semibold text-slate-700 mb-2">Analysiere Wagenreihung{dots}</h2>
      <p className="text-sm text-slate-400 text-center max-w-xs">
        Gleiche Sitznummer mit bekannten Zuggarnituren ab und berechne die
        voraussichtliche Fahrtrichtung.
      </p>
      <div className="mt-8 w-48 h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div className="h-full bg-brand-500 rounded-full animate-[loading_1.4s_ease-in-out_infinite]" />
      </div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('home');
  const [formData, setFormData] = useState<TrainFormData | null>(null);
  const [prediction, setPrediction] = useState<SeatPrediction | null>(null);

  function handleFormSubmit(data: TrainFormData) {
    setFormData(data);
    setScreen('loading');
    setTimeout(() => {
      const result = predictSeatDirection(data);
      setPrediction(result);
      setScreen('result');
    }, 1800);
  }

  function handleReset() {
    setFormData(null);
    setPrediction(null);
    setScreen('home');
  }

  function handleBack() {
    if (screen === 'result' || screen === 'loading') {
      setScreen('form');
    } else {
      setScreen('home');
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Header onLogoClick={handleReset} />
      <main>
        {screen === 'home' && <HomeScreen onStart={() => setScreen('form')} />}
        {screen === 'form' && (
          <SearchForm onSubmit={handleFormSubmit} onBack={() => setScreen('home')} />
        )}
        {screen === 'loading' && <LoadingScreen />}
        {screen === 'result' && prediction && formData && (
          <ResultCard
            prediction={prediction}
            formData={formData}
            onBack={handleBack}
            onReset={handleReset}
          />
        )}
      </main>
    </div>
  );
}
