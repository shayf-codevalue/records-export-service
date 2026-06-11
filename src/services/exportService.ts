import type { Record } from '../data/records.js';

export interface DateRange {
  start: Date;
  end: Date;
}

/** Midnight (00:00:00.000) UTC for the day containing `d`. */
function startOfUTCDay(d: Date): Date {
  const x = new Date(d);
  x.setUTCHours(0, 0, 0, 0);
  return x;
}

/**
 * Compute the [start, end] window for "the last `days` days".
 *
 * The window starts at midnight `days` days ago and ends at the current
 * moment, so records created earlier today are included in the export.
 */
export function getDateRange(now: Date, days: number): DateRange {
  const start = startOfUTCDay(now);
  start.setUTCDate(start.getUTCDate() - days);
  return { start, end: new Date(now) };
}

/**
 * Return the records created within the last `days` days, oldest first.
 */
export function filterRecent(records: Record[], now: Date, days: number): Record[] {
  const { start, end } = getDateRange(now, days);
  return records
    .filter((r) => {
      const t = new Date(r.createdAt);
      return t >= start && t <= end;
    })
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

/** Serialise records to a CSV string with a header row. */
export function toCsv(records: Record[]): string {
  const header = 'id,name,amount,createdAt';
  const rows = records.map(
    (r) => `${r.id},${JSON.stringify(r.name)},${r.amount},${r.createdAt}`,
  );
  return [header, ...rows].join('\n');
}
