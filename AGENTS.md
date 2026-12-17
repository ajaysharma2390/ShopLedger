# Repository Guidelines

## Project Structure

- `server.js` serves `public/`, mounts the four Express routers in `routes/` under `/api`, and handles `GET /orders/:id/invoice` directly.
- Keep HTTP parsing and responses in `routes/`. Put business rules in `lib/`, including pricing, GST, coupons, inventory, Khata balances, and invoice rendering.
- Edit the browser UI in `public/index.html`, `public/js/app.js`, and `public/css/`. See `docs/architecture.svg` for the order flow.
- `config.js` defines shop details, GST slabs, and coupons. `lib/store.js` reads and rewrites the entire `data/db.json` file. Use disposable data for manual checks and keep customer records and export keys out of PRs.

## Local Development

Run commands from the repository root.

- `npm ci` installs Express and body-parser.
- `npm start` runs `node server.js`. Open `http://localhost:3000` unless you set `PORT`.
- `npm test` runs node --test.

There is no build step. Express serves the browser assets directly.

## Coding Style

Follow the existing JavaScript style with two-space indentation, single quotes, semicolons, and CommonJS exports. Use lowercase module filenames and camelCase function names such as `computeTotals` and `chargeOrderToKhata`. No formatter or linter is configured.

## Testing Guidelines

Use node:test and node:assert in test/*.test.js. Keep fixtures synthetic. Record manual checks and expected results in your PR.

For billing changes, compare the cart preview, saved order, and printed invoice. Include mixed 5%, 12%, and 18% GST slabs, flat and capped percentage coupons, and rounding to paise. Check tax and discount separately because equal totals can hide discrepancies. For Khata changes, verify that cancellation restores stock and reverses the debit.

## Commits and Pull Requests

As a suggested convention, use short imperative subjects such as `Apply coupon caps to printed invoices`. Link the relevant issue, describe the behavior change, and include verification steps. Attach screenshots for UI changes or before-and-after figures for billing changes.
