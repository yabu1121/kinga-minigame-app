// お札と 500 円玉で渡せるように、500 円刻みにする
export const AMOUNT_STEP = 500;
export const MAX_AMOUNT = 50_000;

type Params = {
  taps: number;
  // この回数まで叩けば、最高の額になる
  fullTaps: number;
  min: number;
  max: number;
};

// 運は使わない。多く叩いた子の額が、少なく叩いた子より低くならないようにする
export const decideAmount = ({ taps, fullTaps, min, max }: Params): number => {
  if (taps === 0) return 0;

  const steps = (max - min) / AMOUNT_STEP;
  const reached = Math.min(Math.floor((steps * taps) / fullTaps), steps);
  return min + reached * AMOUNT_STEP;
};
