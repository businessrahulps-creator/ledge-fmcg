# Targets & Achievements – correction round

## What was checked first
- Live credit notes: `subtotal` equals the sum of credit-note line taxable values on every recent note. `grand_total` differs only by rounding (₹332.50 vs ₹333) or tax. So `subtotal` is the right tax-exclusive return value.
- All live credit notes so far are GST-free, so the GST-registered case will be proven with self-undoing test transactions (rolled back), not live records.
- No accounting records or credit notes will be changed.

## Step 1 – Same tax-free basis for sales and returns
- Gross = delivered order total minus scheme savings (unchanged).
- Returns = accepted credit-note `subtotal` (was `grand_total`).
- Net = gross minus returns.
- Updated in both the shared app rule and the server summary function, together.
- Before switching, reconcile each live credit note's subtotal against its lines and its original bill's line values (discounts and scheme savings included); any mismatch is reported and stops the step.

## Step 2 – Period picker on Salesperson and Dealer pages
- Reuse the Targets page Daily / Weekly / Monthly picker (any day, any Monday–Sunday week, any month/year, back and forward).
- The full achievement card shows the chosen period: gross, returns, net, delivered orders, fully returned orders, status — money parts only with money access.
- No saved target for that period → "No Target Set". Never fall back to today's or another target.
- Picking a period only reads; it never saves.

## Step 3 – Command Centre alignment
- Target achievement and salesperson achievement switch to the shared delivered-sales-minus-returns figures from the server summary.
- Order bookings and rolling trends stay, relabelled clearly (e.g. "Orders booked"), so the two numbers are not confused.

## Step 4 – Verification
- Tests: GST-free and GST returns, partial and full returns, rounding case, historical navigation reads without writing, "No Target Set", Command Centre matching Targets page, legacy Sunday/31st lookup, quarterly excluded.
- Direct server checks: owner gets money, salesperson/viewer get none, signed-out denied, another business's data never returned.
- Full test suite, clean build, browser check with populated salesperson and dealer data, desktop and phone.
- Report changed files, SQL change, results, screenshots, limitations. No publish; stop for approval.

## Kept unchanged
Money access on the server, business isolation and access rules, original salesperson/dealer return credit, legacy weekly/monthly lookup, quarterly exclusion, explicit target Save, existing target records.

## Technical details
- Migration: `CREATE OR REPLACE FUNCTION target_achievement_summary` changing only the return column to `credit_notes.subtotal`; same signature, grants, `see_money` and company checks.
- `src/lib/target-achievement.ts`: return amount source → subtotal; tests updated.
- Extract the picker from `Targets.tsx` into a shared component; use it in the shared profile card used by `SalespersonDetail.tsx` and `DealerDetail.tsx` (`TargetProgressCard` takes the selected period instead of today).
- Command Centre: replace local order-total achievement with `use-target-achievement`; keep booked-order series under a separate label.
