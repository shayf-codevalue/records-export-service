import { describe, it, expect } from 'vitest';
import type { Record } from '../src/data/records.js';
import { filterRecent, getDateRange, toCsv } from '../src/services/exportService.js';

// Fixed reference time so these tests are deterministic regardless of when they run.
const NOW = new Date('2026-03-15T12:00:00Z');

function rec(id: number, iso: string): Record {
  return { id, name: `Order #${id}`, amount: 100 + id, createdAt: iso };
}

describe('getDateRange', () => {
  it('ends at the start of tomorrow (UTC) so today is included', () => {
    const { end } = getDateRange(NOW, 7);
    expect(end.toISOString()).toBe('2026-03-16T00:00:00.000Z');
  });

  it('spans `days` calendar days counting today', () => {
    const { start } = getDateRange(NOW, 7);
    expect(start.toISOString()).toBe('2026-03-09T00:00:00.000Z');
  });
});

describe('filterRecent', () => {
  it('includes a record from a few days ago', () => {
    const records = [rec(1, '2026-03-12T09:00:00Z')]; // 3 days ago
    const result = filterRecent(records, NOW, 7);
    expect(result.map((r) => r.id)).toEqual([1]);
  });

  it('excludes a record older than the window', () => {
    const records = [rec(2, '2026-03-05T09:00:00Z')]; // 10 days ago
    const result = filterRecent(records, NOW, 7);
    expect(result).toHaveLength(0);
  });

  it('includes a record created today (regression: TICKET-4821)', () => {
    const records = [rec(9, '2026-03-15T09:15:00Z')]; // today
    const result = filterRecent(records, NOW, 7);
    expect(result.map((r) => r.id)).toEqual([9]);
  });

  it('includes a record exactly at the start boundary', () => {
    const records = [rec(3, '2026-03-09T00:00:00Z')];
    const result = filterRecent(records, NOW, 7);
    expect(result.map((r) => r.id)).toEqual([3]);
  });

  it('excludes a record at the start of tomorrow (end boundary is exclusive)', () => {
    const records = [rec(6, '2026-03-16T00:00:00Z')];
    const result = filterRecent(records, NOW, 7);
    expect(result).toHaveLength(0);
  });

  it('returns records sorted oldest-first', () => {
    const records = [
      rec(4, '2026-03-13T09:00:00Z'),
      rec(5, '2026-03-10T09:00:00Z'),
    ];
    const result = filterRecent(records, NOW, 7);
    expect(result.map((r) => r.id)).toEqual([5, 4]);
  });
});

describe('toCsv', () => {
  it('emits a header row followed by one row per record', () => {
    const csv = toCsv([rec(1, '2026-03-12T09:00:00Z')]);
    const lines = csv.split('\n');
    expect(lines[0]).toBe('id,name,amount,createdAt');
    expect(lines).toHaveLength(2);
  });
});
