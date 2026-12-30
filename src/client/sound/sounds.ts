export type Note = {
  // 鳴らし始めるまでの秒数
  at: number;
  type: OscillatorType;
  from: number;
  // 鳴っている間に、この高さまで変わる
  to: number;
  duration: number;
  volume: number;
};

// 高い音から一気に下げると、太鼓を叩いた音に聞こえる
const drum = (at: number, volume: number, pitch = 200): Note => ({
  at,
  type: "sine",
  from: pitch,
  to: pitch * 0.35,
  duration: 0.25,
  volume,
});

// 倍音を重ねて、鈴のように響かせる
const bell = (at: number, pitch: number, duration = 0.9): Note[] => [
  { at, type: "sine", from: pitch, to: pitch, duration, volume: 0.35 },
  {
    at,
    type: "sine",
    from: pitch * 2.76,
    to: pitch * 2.76,
    duration: duration * 0.4,
    volume: 0.12,
  },
];

export const COUNT: Note[] = [
  {
    at: 0,
    type: "triangle",
    from: 1100,
    to: 900,
    duration: 0.09,
    volume: 0.5,
  },
];

export const START: Note[] = [drum(0, 0.9, 260), ...bell(0, 880, 0.5)];

export const FINISH: Note[] = [drum(0, 0.7), drum(0.16, 0.9)];

// 叩くほど音が高くなる。50 回で頭打ち
export const createTapSound = (taps: number): Note[] => {
  const pitch = 220 + Math.min(taps, 50) * 5;
  return [
    drum(0, 0.6, pitch),
    {
      at: 0,
      type: "triangle",
      from: pitch * 4,
      to: pitch * 3,
      duration: 0.05,
      volume: 0.2,
    },
  ];
};

// 通常モードで +2000 が出たとき
export const JACKPOT: Note[] = [...bell(0, 1175, 0.5), ...bell(0.08, 1568, 0.9)];

// 発表の前の太鼓。だんだん速く、大きくする
export const createDrumRoll = (seconds: number): Note[] => {
  const notes: Note[] = [];
  let at = 0;
  while (at < seconds - 0.1) {
    const progress = at / seconds;
    notes.push(drum(at, 0.25 + progress * 0.5));
    at += 0.28 - progress * 0.2;
  }
  return notes;
};

// レ・ミ・ソ・ラ・シ の和風の並びで駆け上がる
export const CELEBRATION: Note[] = [
  drum(0, 0.9),
  ...[587, 659, 784, 880, 988].flatMap((pitch, index) =>
    bell(index * 0.09, pitch),
  ),
  ...bell(0.5, 1175, 1.6),
  ...bell(0.5, 784, 1.6),
  drum(0.5, 0.9),
];

export const NO_MONEY: Note[] = [
  ...bell(0, 440, 0.4),
  ...bell(0.3, 330, 0.8),
];
