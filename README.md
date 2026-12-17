# ShopLedger · GST invoices, Khata and inventory

A cashier prints a bill for ₹2,378.88 after charging ₹2,194.50. Which amount does the customer trust? This Codex-assisted workshop project makes checkout and printing share one pricing calculation.

## Try the local demo

Use Node.js 22 and npm. From the extracted release folder run

```sh
npm ci --ignore-scripts
npm test
npm start
```

Open [the local POS](http://127.0.0.1:3000). Add two packs each of rice and ghee, enter `SAVE10`, place a cash order and open the invoice.

| Gross | Discount | Rice GST (5%) | Ghee GST (12%) | Total |
|---:|---:|---:|---:|---:|
| ₹2,240.00 | ₹150.00 | ₹52.25 | ₹125.40 | ₹2,267.65 |

The two lines each receive ₹75 off before GST. Check the invoice against the order register. Stop the server with Ctrl+C.

## Check the other workshop fixes

Run npm test for the date, settlement and stock scenarios. The synthetic customer fixtures live only in tests. To try inventory in the UI, order the full available quantity of one product, cancel the order and check that the stock returns once.

## Scope

This local demo builds on the ShopLedger workshop starter. The contribution covers invoice parity, chronological order filtering, numeric Khata payments and stock restoration on cancellation. The ZIP had no Git history. The first commit imports the already-fixed snapshot.

[Architecture diagram](docs/architecture.svg) · [Contributor guide](AGENTS.md) · [Invoice tests](test/invoice.test.js)

The demo starts from synthetic products in `data/demo.json`. Writes go to the ignored `data/db.json`. Keep the demo local and use fictional data. It lacks staff authentication. Reprints use current coupon and HSN rules, so later configuration changes may affect historical bills.

[Codex Evidence Pack](docs/CODEX-EVIDENCE.md) | [Automated checks](https://github.com/ajaysharma2390/ShopLedger/actions)
