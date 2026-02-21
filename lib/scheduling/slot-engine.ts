export type Interval = { start: Date; end: Date };

export function mergeBusyIntervals(intervals: Interval[]): Interval[] {
  const sorted = [...intervals].sort((a, b) => a.start.getTime() - b.start.getTime());
  const merged: Interval[] = [];
  for (const current of sorted) {
    const last = merged.at(-1);
    if (!last || current.start > last.end) {
      merged.push({ ...current });
      continue;
    }
    if (current.end > last.end) last.end = current.end;
  }
  return merged;
}

export function subtractIntervals(available: Interval[], busy: Interval[]) {
  const mergedBusy = mergeBusyIntervals(busy);
  const result: Interval[] = [];

  for (const slot of available) {
    let cursor = slot.start;
    for (const block of mergedBusy) {
      if (block.end <= cursor || block.start >= slot.end) continue;
      if (block.start > cursor) result.push({ start: cursor, end: block.start });
      cursor = block.end > cursor ? block.end : cursor;
      if (cursor >= slot.end) break;
    }
    if (cursor < slot.end) result.push({ start: cursor, end: slot.end });
  }

  return result.filter((interval) => interval.end > interval.start);
}

export function discretizeIntoSlots(
  windows: Interval[],
  durationMin: number,
  granularityMin: number,
  bufferBeforeMin = 0,
  bufferAfterMin = 0
): Interval[] {
  const durationMs = durationMin * 60_000;
  const granularityMs = granularityMin * 60_000;
  const result: Interval[] = [];

  for (const window of windows) {
    let pointer = window.start.getTime() + bufferBeforeMin * 60_000;
    const end = window.end.getTime() - bufferAfterMin * 60_000;
    while (pointer + durationMs <= end) {
      result.push({ start: new Date(pointer), end: new Date(pointer + durationMs) });
      pointer += granularityMs;
    }
  }

  return result;
}

export function intersectAll(groups: Interval[][]): Interval[] {
  if (!groups.length) return [];
  return groups.reduce((acc, current) => {
    const out: Interval[] = [];
    for (const a of acc) {
      for (const b of current) {
        const start = new Date(Math.max(a.start.getTime(), b.start.getTime()));
        const end = new Date(Math.min(a.end.getTime(), b.end.getTime()));
        if (start < end) out.push({ start, end });
      }
    }
    return mergeBusyIntervals(out);
  });
}
