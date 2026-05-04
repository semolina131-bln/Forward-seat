import type { MockTrainEntry } from '../types';

export const mockTrainDatabase: MockTrainEntry[] = [
  {
    trainNumberPattern: /^ICE\s*(1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20|[2-9]\d{2}|1\d{3})/i,
    trainType: 'ICE 3 (BR 403/406)',
    wagonLayouts: [
      {
        wagonRange: [1, 4],
        class: '1. Klasse',
        forwardSeatRanges: [{ from: 11, to: 49 }, { from: 51, to: 69 }],
        backwardSeatRanges: [{ from: 70, to: 99 }],
        directionChangePossible: false,
        baseConfidence: 88,
      },
      {
        wagonRange: [5, 8],
        class: '2. Klasse',
        forwardSeatRanges: [{ from: 11, to: 55 }],
        backwardSeatRanges: [{ from: 56, to: 99 }],
        directionChangePossible: false,
        baseConfidence: 85,
      },
    ],
  },
  {
    trainNumberPattern: /^ICE\s*([1-9]\d{2}|[1-9]\d{3})/i,
    trainType: 'ICE 4 (BR 412)',
    wagonLayouts: [
      {
        wagonRange: [1, 3],
        class: '1. Klasse',
        forwardSeatRanges: [{ from: 11, to: 45 }],
        backwardSeatRanges: [{ from: 46, to: 80 }],
        directionChangePossible: false,
        baseConfidence: 91,
      },
      {
        wagonRange: [4, 12],
        class: '2. Klasse',
        forwardSeatRanges: [{ from: 11, to: 49 }],
        backwardSeatRanges: [{ from: 50, to: 99 }],
        directionChangePossible: false,
        baseConfidence: 87,
      },
    ],
  },
  {
    trainNumberPattern: /^IC\s*\d+/i,
    trainType: 'Intercity (IC2 / IC)',
    wagonLayouts: [
      {
        wagonRange: [1, 2],
        class: '1. Klasse',
        forwardSeatRanges: [{ from: 11, to: 55 }],
        backwardSeatRanges: [{ from: 56, to: 99 }],
        directionChangePossible: true,
        baseConfidence: 72,
      },
      {
        wagonRange: [3, 10],
        class: '2. Klasse',
        forwardSeatRanges: [{ from: 11, to: 53 }],
        backwardSeatRanges: [{ from: 54, to: 99 }],
        directionChangePossible: true,
        baseConfidence: 68,
      },
    ],
  },
  {
    trainNumberPattern: /^EC\s*\d+/i,
    trainType: 'EuroCity (EC)',
    wagonLayouts: [
      {
        wagonRange: [1, 12],
        class: '1./2. Klasse',
        forwardSeatRanges: [{ from: 11, to: 50 }],
        backwardSeatRanges: [{ from: 51, to: 99 }],
        directionChangePossible: true,
        baseConfidence: 65,
      },
    ],
  },
  {
    trainNumberPattern: /^RJ\s*\d+/i,
    trainType: 'Railjet (ÖBB)',
    wagonLayouts: [
      {
        wagonRange: [1, 7],
        class: '1./2./Business Klasse',
        forwardSeatRanges: [{ from: 11, to: 55 }],
        backwardSeatRanges: [{ from: 56, to: 99 }],
        directionChangePossible: false,
        baseConfidence: 82,
      },
    ],
  },
];

export const fallbackEntry: MockTrainEntry = {
  trainNumberPattern: /.*/,
  trainType: 'Unbekannter Zugtyp',
  wagonLayouts: [
    {
      wagonRange: [1, 20],
      class: 'Unbekannt',
      forwardSeatRanges: [{ from: 1, to: 50 }],
      backwardSeatRanges: [{ from: 51, to: 99 }],
      directionChangePossible: true,
      baseConfidence: 45,
    },
  ],
};

export const stationPairs: Record<string, string[]> = {
  Hamburg: ['Bremen', 'Hannover', 'Berlin', 'Frankfurt', 'München', 'Köln', 'Dortmund'],
  Berlin: ['Hamburg', 'Leipzig', 'Frankfurt', 'München', 'Hannover', 'Dresden', 'Köln'],
  Frankfurt: ['Berlin', 'München', 'Hamburg', 'Köln', 'Stuttgart', 'Mannheim', 'Hannover'],
  München: ['Frankfurt', 'Nürnberg', 'Stuttgart', 'Berlin', 'Hamburg', 'Augsburg', 'Salzburg'],
  Köln: ['Frankfurt', 'Dortmund', 'Düsseldorf', 'Hamburg', 'Berlin', 'Aachen', 'Stuttgart'],
  Stuttgart: ['München', 'Frankfurt', 'Karlsruhe', 'Mannheim', 'Köln', 'Ulm'],
};
