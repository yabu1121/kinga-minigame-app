import {
  AMOUNT_STEP,
  getAmountRange,
  type AmountRange,
  type SpreadPercent,
} from "./amountRange";

// 小さい子でも頑張れば届く速さ。これを超えたら「ちゃんと連打した」とみなす
const PROPER_TAPS_PER_SECOND = 3;

// 設定した額を頂点にした山の形で、額を 1 つ選ぶ。端の額ほど出にくい
const drawAmount = (
  target: number,
  { min, max }: AmountRange,
  bonus: number,
  random: () => number,
): number => {
  const farthest = Math.max(target - min, max - target);
  const candidates: { amount: number; weight: number }[] = [];
  for (let amount = min; amount <= max; amount += AMOUNT_STEP) {
    const height =
      1 - Math.abs(amount - target) / (farthest + AMOUNT_STEP);
    // 速く叩いたら高い側の坂をゆるくする。頂点は 1 のままなので動かない
    const weight = amount > target ? height ** (1 / (1 + bonus / 2)) : height;
    candidates.push({ amount, weight });
  }

  const total = candidates.reduce((sum, { weight }) => sum + weight, 0);
  let rest = random() * total;
  for (const { amount, weight } of candidates) {
    rest -= weight;
    if (rest < 0) return amount;
  }
  return max;
};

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
  // 目安より速いほど、高い額が少し出やすい。目安の 2 倍で頭打ち
  const bonus = Math.min(Math.max(speed - 1, 0), 1);
  const range = getAmountRange(target, spread);
  const drawn = drawAmount(target, range, bonus, random);

  // 目安に届かなければ、足りない分だけ減らす。1 回でも叩けば 0 円にはしない
  const effort = Math.min(speed, 1);
  const amount = Math.round((drawn * effort) / AMOUNT_STEP) * AMOUNT_STEP;
  return Math.max(AMOUNT_STEP, amount);
};
