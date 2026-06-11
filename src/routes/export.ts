import { Router } from 'express';
import { getSeedRecords } from '../data/records.js';
import { filterRecent, toCsv } from '../services/exportService.js';

export const exportRouter = Router();

/**
 * GET /api/export/recent?days=7&format=json|csv
 * Exports records created within the last `days` days (default 7).
 */
exportRouter.get('/recent', (req, res) => {
  const days = Number.parseInt(String(req.query.days ?? '7'), 10) || 7;
  const format = String(req.query.format ?? 'json');

  const all = getSeedRecords();
  const recent = filterRecent(all, new Date(), days);

  if (format === 'csv') {
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="recent.csv"');
    res.send(toCsv(recent));
    return;
  }

  res.json({
    days,
    count: recent.length,
    totalAvailable: all.length,
    records: recent,
  });
});
