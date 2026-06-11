# CLAUDE.md

A tiny TypeScript + Express service that exports records over a date window.

## Commands

| Task         | Command            |
| ------------ | ------------------ |
| Install      | `npm install`      |
| Run server   | `npm start`        |
| Dev (watch)  | `npm run dev`      |
| **Tests**    | `npm test`         |
| Typecheck    | `npm run typecheck`|
| **Lint**     | `npm run lint`     |

The server exposes `GET /api/export/recent?days=7&format=json|csv`.

## Conventions
- ES modules (`"type": "module"`); local imports use the `.js` extension even for `.ts` files.
- All timestamps are ISO-8601 **UTC**. Keep date math in UTC.
- Date-window logic lives in `src/services/exportService.ts`. Pure functions there take an
  explicit `now: Date` so they can be tested deterministically.
- Tests are Vitest, under `test/`, and use a fixed reference time.

## Don'ts
1. **Don't** change the public response shape of `/api/export/recent` without updating its tests.
2. **Don't** introduce a date library; native `Date` (in UTC) is sufficient.
3. **Don't** make `filterRecent` read the wall clock internally — keep `now` injectable.
4. **Don't** skip adding a test when you change date-window behavior.
5. **Don't** commit directly to `main`; work on a branch and open a PR.
