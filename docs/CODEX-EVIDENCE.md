# Codex Evidence Pack · ShopLedger

**Contributor** [ajaysharma2390](https://github.com/ajaysharma2390) · **Session** 17 December 2026 · **Starting point** workshop ZIP

The workshop supplied the POS, Khata ledger and invoice renderer. The work recorded here addresses a narrower problem. A customer can receive a printed total different from the charge. Even when the total agrees, GST can be wrong.

## Eight-stage project record

These are descriptive stage labels. The middle six are a project mapping pending confirmation of workshop terminology.

| Stage | Codex task and decision | Evidence |
|---|---|---|
| 1 Understand | Read the routes and modules before editing. Trace order placement and the separate print endpoint. | [Architecture](architecture.svg) |
| 2 Define | Require matching subtotal, discount, line rates, tax, split and final total. Preserve the database. | [Acceptance checks](../test/invoice.test.js) |
| 3 Plan | Use in-memory orders for tests and a disposable copy for HTTP checks. Keep the billing change inside invoice.js. | [Contributor instructions](../AGENTS.md) |
| 4 Reproduce | Characterize four cases before editing. A capped coupon regression then failed. | Session results below |
| 5 Implement | Reuse pricing.computeTotals and map its lines to the existing invoice rows. | [Invoice](../lib/invoice.js) and [pricing](../lib/pricing.js) |
| 6 Verify | Compare rendered HTML against four saved orders. Keep the passing 18% control unchanged. | Results below and [HTTP test](../test/receipt.test.js) |
| 7 Release | Package a loopback demo with synthetic products, disabled-by-default export and a dependency lock. | [Runbook](../README.md) |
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

## Model and reasoning effort

Codex Desktop reported thread model `gpt-6.3-astra` and reasoning effort `low` when this pack was assembled. Per-turn model and effort settings were unavailable. No model switches or cost comparisons are claimed. The work used narrow file scopes, explicit expected amounts and executable checks to verify the generated changes. The session date alone does not establish the workshop deadline.
