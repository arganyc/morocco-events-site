import { describe, it, expect } from "vitest";
import { checkRateLimit } from "@/lib/rateLimit";

describe("checkRateLimit", () => {
  it("allows requests under the limit and blocks once exceeded", () => {
    const key = `test-${Math.random()}`;
    let lastResult;
    for (let i = 0; i < 5; i++) {
      lastResult = checkRateLimit(key);
      expect(lastResult.allowed).toBe(true);
    }
    const sixth = checkRateLimit(key);
    expect(sixth.allowed).toBe(false);
  });

  it("tracks separate keys independently", () => {
    const a = checkRateLimit(`a-${Math.random()}`);
    const b = checkRateLimit(`b-${Math.random()}`);
    expect(a.allowed).toBe(true);
    expect(b.allowed).toBe(true);
  });
});
