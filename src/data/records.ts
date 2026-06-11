export interface Record {
  id: number;
  name: string;
  amount: number;
  /** ISO-8601 UTC timestamp of when the record was created. */
  createdAt: string;
}

/**
 * Build a deterministic set of records spaced one day apart, ending "today".
 * `now` defaults to the current time so the most recent records are always
 * timestamped today — which is exactly where the export gets interesting.
 */
export function getSeedRecords(now: Date = new Date()): Record[] {
  const records: Record[] = [];
  // 12 days of history, two records per day, ending today.
  let id = 1;
  for (let daysAgo = 11; daysAgo >= 0; daysAgo--) {
    for (let n = 0; n < 2; n++) {
      const d = new Date(now);
      d.setUTCDate(d.getUTCDate() - daysAgo);
      // spread the two daily records a few hours apart
      d.setUTCHours(9 + n * 6, 15, 0, 0);
      records.push({
        id: id++,
        name: `Order #${id - 1}`,
        amount: 100 + (id % 7) * 13,
        createdAt: d.toISOString(),
      });
    }
  }
  return records;
}
