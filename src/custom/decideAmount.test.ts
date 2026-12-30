import { describe, expect, it } from "vitest";
import { AMOUNT_STEP, decideAmount, MAX_AMOUNT } from "./decideAmount";

const base = { fullTaps: 30, min: 1000, max: 3000 };

describe("decideAmount", () => {
  it("gives zero yen without any taps", () => {
    expect(decideAmount({ ...base, taps: 0 })).toBe(0);
  });

  it("raises the amount step by step with more taps", () => {
    const amounts = [1, 7, 8, 14, 15, 22, 23, 29, 30].map((taps) =>
      decideAmount({ ...base, taps }),
    );
    expect(amounts).toEqual([
      1000, 1000, 1500, 1500, 2000, 2000, 2500, 2500, 3000,
    ]);
  });

  it("stops at the upper limit after the chosen tap count", () => {
    expect(decideAmount({ ...base, taps: 31 })).toBe(3000);
    expect(decideAmount({ ...base, taps: 1000 })).toBe(3000);
  });

  it("reaches the upper limit exactly at the chosen tap count", () => {
    for (let fullTaps = 5; fullTaps <= 300; fullTaps += 5) {
      expect(decideAmount({ ...base, fullTaps, taps: fullTaps })).toBe(3000);
      expect(
        decideAmount({ ...base, fullTaps, taps: fullTaps - 1 }),
      ).toBeLessThan(3000);
    }
  });

  it("never leaves the limits or pays less for more taps", () => {
    let broken = 0;
    for (let min = AMOUNT_STEP; min <= MAX_AMOUNT; min += AMOUNT_STEP) {
      for (let max = min; max <= MAX_AMOUNT; max += AMOUNT_STEP) {
        let previous = min;
        for (let taps = 1; taps <= 40; taps++) {
          const amount = decideAmount({ taps, fullTaps: 30, min, max });
          const isValid =
            amount >= previous && amount <= max && amount % AMOUNT_STEP === 0;
          if (!isValid) broken++;
          previous = amount;
        }
      }
    }
    expect(broken).toBe(0);
  });
});
