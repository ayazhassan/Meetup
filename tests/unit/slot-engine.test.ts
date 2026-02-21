import { describe, expect, it } from "vitest";
import { discretizeIntoSlots, intersectAll, mergeBusyIntervals, subtractIntervals } from "@/lib/scheduling/slot-engine";

describe("slot engine", () => {
  it("merges overlapping busy blocks", () => {
    const merged = mergeBusyIntervals([
      { start: new Date("2026-01-01T10:00:00Z"), end: new Date("2026-01-01T11:00:00Z") },
      { start: new Date("2026-01-01T10:30:00Z"), end: new Date("2026-01-01T11:30:00Z") }
    ]);
    expect(merged).toHaveLength(1);
    expect(merged[0].end.toISOString()).toBe("2026-01-01T11:30:00.000Z");
  });

  it("subtracts busy from availability", () => {
    const free = subtractIntervals(
      [{ start: new Date("2026-01-01T09:00:00Z"), end: new Date("2026-01-01T12:00:00Z") }],
      [{ start: new Date("2026-01-01T10:00:00Z"), end: new Date("2026-01-01T11:00:00Z") }]
    );
    expect(free).toHaveLength(2);
  });

  it("computes mutual group overlap", () => {
    const overlap = intersectAll([
      [{ start: new Date("2026-01-01T09:00:00Z"), end: new Date("2026-01-01T12:00:00Z") }],
      [{ start: new Date("2026-01-01T11:00:00Z"), end: new Date("2026-01-01T13:00:00Z") }]
    ]);
    expect(overlap).toHaveLength(1);
    expect(overlap[0].start.toISOString()).toBe("2026-01-01T11:00:00.000Z");
  });

  it("discretizes with granularity", () => {
    const slots = discretizeIntoSlots(
      [{ start: new Date("2026-01-01T09:00:00Z"), end: new Date("2026-01-01T10:00:00Z") }],
      30,
      15
    );
    expect(slots).toHaveLength(3);
  });
});
