import { describe, it, expect } from "vitest";
import { memberTargetStatus } from "./target-achievement";

const money = (net: number) => memberTargetStatus({ targetRevenue: 1000, targetOrders: 0, canSeeMoney: true, net, deliveredCount: 0 });

describe("memberTargetStatus (People tab)", () => {
  it("uses shared boundaries", () => {
    expect(money(1000)).toBe("exceeded");
    expect(money(999)).toBe("on_track");
    expect(money(700)).toBe("on_track");
    expect(money(699)).toBe("behind");
    expect(money(400)).toBe("behind");
    expect(money(399)).toBe("needs_attention");
  });
  it("no target means No Target Set, never On Track", () => {
    expect(memberTargetStatus({ targetRevenue: 0, targetOrders: 0, canSeeMoney: true, net: 5000, deliveredCount: 9 })).toBe("no_target");
  });
  it("monthly status does not depend on orders in the selected window", () => {
    // zero booked orders today; still judged on the month's net
    expect(money(800)).toBe("on_track");
  });
  it("non-money viewers are judged on delivered orders", () => {
    expect(memberTargetStatus({ targetRevenue: 1000, targetOrders: 10, canSeeMoney: false, net: null, deliveredCount: 4 })).toBe("behind");
    expect(memberTargetStatus({ targetRevenue: 1000, targetOrders: 0, canSeeMoney: false, net: null, deliveredCount: 4 })).toBe("no_target");
  });
});
