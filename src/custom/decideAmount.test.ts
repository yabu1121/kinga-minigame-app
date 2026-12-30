import { describe, expect, it } from "vitest";
import {
  AMOUNT_STEP,
  getAmountRange,
  MAX_TARGET,
  SPREADS,
} from "./amountRange";
import { decideAmount } from "./decideAmount";

// Math.random は 1 を返さないので、1 の手前までを試す
const LUCKS = [0, 0.25, 0.5, 0.75, 0.999999999999];

const base = { seconds: 10, target: 3000, spread: 30 } as const;

const average = (taps: number) => {
  const count = 1000;
  let total = 0;
  for (let i = 0; i < count; i++) {
    total += decideAmount({ ...base, taps, random: () => i / count });
  }
  return total / count;
};

describe("decideAmount", () => {
  it("gives zero yen without any taps", () => {
    for (const luck of LUCKS) {
      expect(decideAmount({ ...base, taps: 0, random: () => luck })).toBe(0);
    }
  });

  it("stays inside the shown range for proper tapping", () => {
    for (let target = AMOUNT_STEP; target <= MAX_TARGET; target += AMOUNT_STEP) {
      for (const { percent } of SPREADS) {
        const { min, max } = getAmountRange(target, percent);
        for (const seconds of [5, 10, 20]) {
          for (const taps of [seconds * 3, seconds * 6, seconds * 100]) {
            for (const luck of LUCKS) {
              const amount = decideAmount({
                taps,
                seconds,
                target,
                spread: percent,
                random: () => luck,
              });
              expect(amount).toBeGreaterThanOrEqual(min);
              expect(amount).toBeLessThanOrEqual(max);
              expect(amount % AMOUNT_STEP).toBe(0);
            }
          }
        }
      }
    }
  });

  it("can reach both ends of the range", () => {
    expect(decideAmount({ ...base, taps: 30, random: () => 0 })).toBe(2000);
    expect(decideAmount({ ...base, taps: 30, random: () => 0.9999 })).toBe(
      4000,
    );
  });

  it("averages to the target at the proper speed", () => {
    expect(Math.abs(average(30) - 3000)).toBeLessThan(10);
  });

  it("draws the target most often at any proper speed", () => {
    const draws = 5000;
    for (const target of [500, 1000, 3000, 4500, 10_000, MAX_TARGET]) {
      for (const { percent } of SPREADS) {
        for (const taps of [30, 45, 99]) {
          const counts = new Map<number, number>();
          for (let i = 0; i < draws; i++) {
            const amount = decideAmount({
              taps,
              seconds: 10,
              target,
              spread: percent,
              random: () => i / draws,
            });
            counts.set(amount, (counts.get(amount) ?? 0) + 1);
          }
          const highest = Math.max(...counts.values());
          // 額の種類が多いと隣とほぼ並ぶので、数え方の端数 2 回分だけ許す
          expect(counts.get(target)).toBeGreaterThanOrEqual(highest - 2);
        }
      }
    }
  });

  it("raises the average only slightly for very fast tapping", () => {
    expect(average(99)).toBeLessThan(3000 * 1.05);
  });

  it("pays more on average for faster tapping", () => {
    expect(average(10)).toBeLessThan(average(20));
    expect(average(20)).toBeLessThan(average(30));
    expect(average(30)).toBeLessThan(average(60));
  });

  it("gives at least one step for a single tap", () => {
    expect(decideAmount({ ...base, taps: 1, random: () => 0 })).toBe(500);
  });
});
