export type DirectionResult =
  | 'forward'
  | 'backward'
  | 'unclear'
  | 'direction-change';

export interface TrainFormData {
  trainNumber: string;
  travelDate: string;
  departureStation: string;
  arrivalStation: string;
  wagonNumber: string;
  seatNumber: string;
  orderNumber: string;
}

export interface SeatPrediction {
  result: DirectionResult;
  confidence: number;
  trainType: string;
  wagonClass: string;
  explanation: string;
  details: string[];
  directionChangeNote?: string;
}

export interface MockTrainEntry {
  trainNumberPattern: RegExp;
  trainType: string;
  wagonLayouts: WagonLayout[];
}

export interface WagonLayout {
  wagonRange: [number, number];
  class: string;
  forwardSeatRanges: SeatRange[];
  backwardSeatRanges: SeatRange[];
  directionChangePossible: boolean;
  baseConfidence: number;
}

export interface SeatRange {
  from: number;
  to: number;
}

export type AppScreen = 'home' | 'form' | 'loading' | 'result';
