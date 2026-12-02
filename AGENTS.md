# ShopLedger instructions

## Stack and modules
- Node.js with CommonJS modules; Express 4 serves the browser app in `public/` and JSON APIs in `routes/`.
- `lib/` contains order, inventory, pricing, tax, coupon, ledger, invoice, report, date, and JSON store logic.
- `config.js` contains shop, GST slab, coupon, inventory, and port configuration.
- `data/db.json` is the file-backed application store.

## Commands
- Start the app: `npm start`
- Run tests: `node --test`

## Working rules
- Write characterization tests before changing behavior.
- Change only the module the ticket is about.
- Tests must use in-memory data and never access `data/db.json`.
- Add no dependencies.
