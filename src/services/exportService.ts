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
 * Compute the [start, end) window for "the last `days` days".
 *
 * The window ends at the start of *tomorrow* (UTC) so that records created
 * earlier today are included, and starts `days` whole days before that — i.e.
 * today plus the preceding `days - 1` days.
 */
export function getDateRange(now: Date, days: number): DateRange {
  const end = startOfUTCDay(now);
  end.setUTCDate(end.getUTCDate() + 1);
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - days);
  return { start, end };
}

/**
 * Return the records created within the last `days` days, oldest first.
 */
export function filterRecent(records: Record[], now: Date, days: number): Record[] {
  const { start, end } = getDateRange(now, days);
  return records
    .filter((r) => {
      const t = new Date(r.createdAt);
      return t >= start && t < end;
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
