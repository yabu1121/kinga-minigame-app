import { describe, expect, it } from "vitest";
import {
  AMOUNT_STEP,
  getAmountRange,
  MAX_TARGET,
  SPREADS,
} from "./amountRange";

describe("getAmountRange", () => {
  it.each([
    [1000, 30, 500, 1500],
    [3000, 30, 2000, 4000],
    [5000, 30, 3500, 6500],
    [10000, 30, 7000, 13000],
    [5000, 10, 4500, 5500],
    [5000, 50, 2500, 7500],
  ] as const)(
    "returns the range for %i yen with %i%% spread",
    (target, percent, min, max) => {
      expect(getAmountRange(target, percent)).toEqual({ min, max });
    },
  );

  it("never offers zero yen for proper tapping", () => {
    expect(getAmountRange(500, 50).min).toBe(500);
  });

  it("keeps the target inside the range in 500 yen steps", () => {
    for (let target = AMOUNT_STEP; target <= MAX_TARGET; target += AMOUNT_STEP) {
      for (const { percent } of SPREADS) {
        const { min, max } = getAmountRange(target, percent);
        expect(min % AMOUNT_STEP).toBe(0);
        expect(max % AMOUNT_STEP).toBe(0);
        expect(min).toBeLessThanOrEqual(target);
        expect(max).toBeGreaterThanOrEqual(target);
      }
    }
  });
});
