// お札と 500 円玉で渡せるように、500 円刻みにする
export const AMOUNT_STEP = 500;
export const MAX_AMOUNT = 50_000;

// 小さい子でも頑張れば届く速さ。ここまで叩けば上限の額まで出るようになる
const FULL_TAPS_PER_SECOND = 3;

export const getFullTaps = (seconds: number): number =>
  seconds * FULL_TAPS_PER_SECOND;

type Params = {
  taps: number;
  seconds: number;
  min: number;
  max: number;
  random?: () => number;
};

export const decideAmount = ({
  taps,
  seconds,
  min,
  max,
  random = Math.random,
}: Params): number => {
  if (taps === 0) return 0;

  // 叩くほど、下限から上に幅が広がる。上限より上には広がらない
  const effort = Math.min(taps / getFullTaps(seconds), 1);
  const steps = Math.floor(((max - min) / AMOUNT_STEP) * effort);

  // 広がった幅の真ん中ほど出やすく、端ほど出にくい
  const weights = Array.from({ length: steps + 1 }, (_, step) =>
    Math.min(step + 1, steps + 1 - step),
  );
  let rest = random() * weights.reduce((sum, weight) => sum + weight, 0);
  const picked = weights.findIndex((weight) => {
    rest -= weight;
    return rest < 0;
  });
  return min + picked * AMOUNT_STEP;
};
