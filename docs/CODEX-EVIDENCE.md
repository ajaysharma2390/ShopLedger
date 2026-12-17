# Codex Evidence Pack · ShopLedger

**Contributor** [ajaysharma2390](https://github.com/ajaysharma2390) · **Session** 17 December 2026 · **Starting point** workshop ZIP

The workshop supplied the POS, Khata ledger and invoice renderer. Three Codex-assisted tickets cover billing, order history, settlements and inventory. A customer can receive a printed total different from the charge. Even when the total agrees, GST can be wrong.

## Eight-stage project record

The stage names follow the workshop submission form.

| Stage | Codex task and decision | Evidence |
|---|---|---|
| 1 Understand | Read the routes and modules before editing. Trace order placement and the separate print endpoint. | [Architecture](architecture.svg) |
| 2 Plan | Pin the original behavior, isolate HTTP writes and verify database hashes. | [Contributor guide](../AGENTS.md) and session notes |
| 3 Build | Share pricing, compare year-first dates, validate payments and restore stock by item ID. | [Library modules](../lib) |
| 4 Test | Run failing regressions before fixes, then verify the API in disposable copies. | [Tests](../test) |
| 5 Review | Check equal totals with different GST, malformed balances, duplicate lines and repeat cancellations. | [Ledger tests](../test/orders-ledger.test.js) and [stock tests](../test/inventory.test.js) |
| 6 Document | Record request flow, setup and test outcomes. | [Diagram](architecture.svg) and [README](../README.md) |
| 7 Ship | Package a loopback demo with synthetic products, disabled-by-default export and a dependency lock. | [Runbook](../README.md) |
| 8 Automate | Run the regression suite on pushes and PRs. Check the Actions run for hosted results. | [Workflow](../.github/workflows/invoices.yml) |

## Session evidence

Prompt excerpts from the contributor, in order

> Before drawing, verify every file and function name with ls and grep, and label only things that exist.

> Characterization-test step ONLY: do not fix anything.

> Make the smallest fix, only in lib/invoice.js (lib/tax.js only if truly needed).

Codex used PowerShell for source inspection, Node's test runner for assertions and a loopback Express server for rendered HTML. The contributor set the acceptance criteria and file boundaries. Codex generated and executed the changes. Git history begins at publication. These earlier results are transcribed from the session.

| Check | Observed |
|---|---|
| Four original characterization tests | 4 passed |
| New mixed-slab regression before fix | Failed with `264.32 !== 150` |
| Workshop suite after fix | 5 passed |
| Data integrity | Same SHA-256 before and after. Workshop lockfile absent both times. |

| Workshop order | Billed | Printed before | Printed after |
|---|---:|---:|---:|
| #1001 | ₹676.90 | ₹719.80 | ₹676.90 |
| #1002 | ₹963.90 | ₹1,083.24 | ₹963.90 |
| #1004 | ₹2,194.50 | ₹2,378.88 | ₹2,194.50 |
| #1008 | ₹590.00 | ₹590.00 | ₹590.00 |

The unit fixtures are synthetic. In the #1002 fixture, a ₹1,062 total hid a ₹18 GST error. This motivated separate assertions for tax and discount. The public demo omits workshop records.

## Tickets 2 and 3

| Ticket | Before changes | After changes |
|---|---|---|
| Order history and Khata | Seven characterization tests passed, then three new regressions failed. A December?January filter missed two orders. A string payment of 500 left a balance of ??1,198,067.99. | All four orders appeared. Reloading the customer after payment showed ?732.01. Eight invalid HTTP requests were rejected. |
| Stock and cancellations | Five characterization tests passed, then three new regressions failed. The last unit returned HTTP 409. A cancellation left stock one unit short. | HTTP 201 for the last unit. Physical stock moved 4 ? 3 ? 4, with three reserved throughout. A second cancellation returned HTTP 400. |

The public checkout passed 26 tests locally, including the HTTP invoice test. Workshop database checksums matched before and after each ticket. The public demo excludes customer records. Prior inventory and ledger discrepancies still require reconciliation. The order route still converts zero quantities to one before inventory validation.

## Model and reasoning effort

Codex Desktop reported thread model `gpt-6.3-astra` and reasoning effort `low` when this pack was assembled. Per-turn model and effort settings were unavailable. No model switches or cost comparisons are claimed. The work used narrow file scopes, explicit expected amounts and executable checks to verify the generated changes. The session date alone does not establish the workshop deadline.
