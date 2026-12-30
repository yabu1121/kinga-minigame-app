import { describe, expect, it } from "vitest";
import {
  AMOUNT_STEP,
  decideAmount,
  getFullTaps,
  MAX_AMOUNT,
} from "./decideAmount";

// Math.random は 1 を返さないので、1 の手前までを試す
const LUCKS = [0, 0.25, 0.5, 0.75, 1 - Number.EPSILON / 2];
const LUCKIEST = 1 - Number.EPSILON / 2;

const base = { seconds: 10, min: 1000, max: 3000 };

const average = (taps: number) => {
  const draws = 900;
  let total = 0;
  for (let i = 0; i < draws; i++) {
    total += decideAmount({ ...base, taps, random: () => (i + 0.5) / draws });
  }
  return total / draws;
};

describe("decideAmount", () => {
  it("gives zero yen without any taps", () => {
    for (const luck of LUCKS) {
      expect(decideAmount({ ...base, taps: 0, random: () => luck })).toBe(0);
    }
  });

  it("never leaves the limits for any setting", () => {
    let outside = 0;
    for (let min = AMOUNT_STEP; min <= MAX_AMOUNT; min += AMOUNT_STEP) {
      for (let max = min; max <= MAX_AMOUNT; max += AMOUNT_STEP) {
        for (const taps of [1, 20, 30, 1000]) {
          for (const luck of LUCKS) {
            const amount = decideAmount({
              taps,
              seconds: 10,
              min,
              max,
              random: () => luck,
            });
            const isInside =
              amount >= min && amount <= max && amount % AMOUNT_STEP === 0;
            if (!isInside) outside++;
          }
        }
      }
    }
    expect(outside).toBe(0);
  });

  it("widens the reachable amount with more taps", () => {
    const highest = (taps: number) =>
      decideAmount({ ...base, taps, random: () => LUCKIEST });
    expect(highest(1)).toBe(1000);
    expect(highest(10)).toBe(1500);
    expect(highest(20)).toBe(2000);
    expect(highest(30)).toBe(3000);
    expect(highest(99)).toBe(3000);
  });

  it("reaches the upper limit exactly at the shown tap count", () => {
    for (const seconds of [5, 10, 20]) {
      const highest = (taps: number) =>
        decideAmount({ ...base, seconds, taps, random: () => LUCKIEST });
      expect(highest(getFullTaps(seconds))).toBe(3000);
      expect(highest(getFullTaps(seconds) - 1)).toBeLessThan(3000);
    }
  });

  it("can still give the lower limit after full tapping", () => {
    expect(decideAmount({ ...base, taps: 99, random: () => 0 })).toBe(1000);
  });

  it("averages to the middle after full tapping", () => {
    expect(average(30)).toBeCloseTo(2000);
    expect(average(99)).toBeCloseTo(2000);
  });

  it("needs taps in proportion to the length", () => {
    const highest = (seconds: number) =>
      decideAmount({ ...base, seconds, taps: 15, random: () => LUCKIEST });
    expect(highest(5)).toBe(3000);
    expect(highest(10)).toBe(2000);
  });
});
