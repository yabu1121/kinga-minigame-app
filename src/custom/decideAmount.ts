import {
  AMOUNT_STEP,
  getAmountRange,
  type SpreadPercent,
} from "./amountRange";

// 小さい子でも頑張れば届く速さ。これを超えたら「ちゃんと連打した」とみなす
const PROPER_TAPS_PER_SECOND = 3;

type Params = {
  taps: number;
  seconds: number;
  target: number;
  spread: SpreadPercent;
  random?: () => number;
};

export const decideAmount = ({
  taps,
  seconds,
  target,
  spread,
  random = Math.random,
}: Params): number => {
  if (taps === 0) return 0;

  const speed = taps / (seconds * PROPER_TAPS_PER_SECOND);
  const { min, max } = getAmountRange(target, spread);

  // 目安より速いほど、範囲の中で高い額が出やすい。目安の 2 倍で頭打ち
  const bonus = Math.min(Math.max(speed - 1, 0), 1);
  const luck = random() ** (1 / (1 + bonus));
  const choices = (max - min) / AMOUNT_STEP + 1;
  const drawn = min + Math.floor(luck * choices) * AMOUNT_STEP;

  // 目安に届かなければ、足りない分だけ減らす。1 回でも叩けば 0 円にはしない
  const effort = Math.min(speed, 1);
  const amount = Math.round((drawn * effort) / AMOUNT_STEP) * AMOUNT_STEP;
  return Math.max(AMOUNT_STEP, amount);
};
