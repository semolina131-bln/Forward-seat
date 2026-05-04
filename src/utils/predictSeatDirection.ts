import type { TrainFormData, SeatPrediction, DirectionResult, WagonLayout, SeatRange } from '../types';
import { mockTrainDatabase, fallbackEntry } from '../data/mockTrainData';

function isInRange(value: number, ranges: SeatRange[]): boolean {
  return ranges.some((r) => value >= r.from && value <= r.to);
}

function findWagonLayout(layouts: WagonLayout[], wagonNum: number): WagonLayout | null {
  return layouts.find((l) => wagonNum >= l.wagonRange[0] && wagonNum <= l.wagonRange[1]) ?? null;
}

function addJitter(base: number, spread: number): number {
  return Math.min(99, Math.max(10, base + Math.round((Math.random() - 0.5) * spread)));
}

function formatRanges(ranges: SeatRange[]): string {
  return ranges.map((r) => `${r.from}–${r.to}`).join(', ');
}

export function predictSeatDirection(data: TrainFormData): SeatPrediction {
  const trainNum = data.trainNumber.trim().toUpperCase();
  const wagonNum = parseInt(data.wagonNumber, 10);
  const seatNum = parseInt(data.seatNumber, 10);

  const entry =
    mockTrainDatabase.find((e) => e.trainNumberPattern.test(trainNum)) ?? fallbackEntry;

  const layouts = entry.wagonLayouts;
  const layout = findWagonLayout(layouts, wagonNum) ?? layouts[layouts.length - 1];

  const isForward = isInRange(seatNum, layout.forwardSeatRanges);
  const isBackward = isInRange(seatNum, layout.backwardSeatRanges);

  let result: DirectionResult;
  let confidence: number;
  const details: string[] = [];
  let explanation: string;

  details.push(`Zugtyp: ${entry.trainType}`);
  details.push(`Wagen ${wagonNum} · Klasse: ${layout.class}`);
  details.push(`Sitzplatz ${seatNum}`);

  if (layout.directionChangePossible && Math.random() < 0.15) {
    result = 'direction-change';
    confidence = addJitter(58, 12);
    explanation =
      'Auf dieser Strecke oder bei diesem Zugtyp ist ein Richtungswechsel im Laufe der Fahrt möglich. Die Fahrtrichtung kann sich an einem Kopfbahnhof umkehren.';
    details.push('Richtungswechsel auf der Strecke möglich');
  } else if (!isForward && !isBackward) {
    result = 'unclear';
    confidence = addJitter(40, 15);
    explanation =
      'Die eingegebene Sitznummer liegt außerhalb der bekannten Sitznummernbereiche für diesen Wagen. Eine verlässliche Einschätzung ist nicht möglich.';
    details.push('Sitznummer außerhalb bekannter Bereiche');
  } else if (isForward && isBackward) {
    result = 'unclear';
    confidence = addJitter(52, 10);
    explanation =
      'Der Sitzplatz liegt in einem Übergangsbereich, der je nach Garnitur vorwärts oder rückwärts ausgerichtet sein kann.';
    details.push('Übergangsbereich – Richtung nicht eindeutig');
  } else if (isForward) {
    result = 'forward';
    confidence = addJitter(layout.baseConfidence, 8);
    explanation = `Sitznummern in diesem Bereich (${formatRanges(layout.forwardSeatRanges)}) sind bei ${entry.trainType}-Garnituren typischerweise in Fahrtrichtung ausgerichtet.`;
    details.push('Sitznummer im typischen Vorwärtsbereich');
  } else {
    result = 'backward';
    confidence = addJitter(layout.baseConfidence, 8);
    explanation = `Sitznummern in diesem Bereich (${formatRanges(layout.backwardSeatRanges)}) sind bei ${entry.trainType}-Garnituren typischerweise entgegen der Fahrtrichtung ausgerichtet.`;
    details.push('Sitznummer im typischen Rückwärtsbereich');
  }

  if (layout.directionChangePossible && result !== 'direction-change') {
    details.push('Richtungswechsel auf Teilstrecken möglich');
    confidence = Math.max(10, confidence - 8);
  }

  return {
    result,
    confidence,
    trainType: entry.trainType,
    wagonClass: layout.class,
    explanation,
    details,
  };
}
