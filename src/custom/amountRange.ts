// お札と 500 円玉で渡せるように、500 円刻みにする
export const AMOUNT_STEP = 500;
export const MAX_TARGET = 50_000;

// 「だいたい」の額から、上下に何 % まで動くか
export const SPREADS = [
  { label: "ひかえめ", percent: 10 },
  { label: "ふつう", percent: 30 },
  { label: "ドキドキ", percent: 50 },
] as const;

export type SpreadPercent = (typeof SPREADS)[number]["percent"];

export type AmountRange = {
  min: number;
  max: number;
};

// ちゃんと連打したときに出る額の範囲
export const getAmountRange = (
  target: number,
  percent: SpreadPercent,
): AmountRange => {
  const lowest = (target * (100 - percent)) / 100;
  const highest = (target * (100 + percent)) / 100;
  return {
    min: Math.max(
      AMOUNT_STEP,
      Math.floor(lowest / AMOUNT_STEP) * AMOUNT_STEP,
    ),
    max: Math.ceil(highest / AMOUNT_STEP) * AMOUNT_STEP,
  };
};
