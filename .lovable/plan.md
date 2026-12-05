# Unify Command Centre People tab with Target Achievement status

## Goal
The People tab shows the same status, thresholds, labels and colours as the Targets page and profile cards. Today it uses its own rules (85% / 50%, "Inactive", amber/red reversed).

## What changes for users
- Each salesperson's badge on the People tab shows their monthly target status: Achieved (100%+), On Track (70% to below 100%), Behind (40% to below 70%), At Risk (below 40%), or No Target Set.
- Colours match the Targets page: Achieved green, On Track blue, Behind amber, At Risk red, No Target Set grey.
- Filter chips at the top use these five statuses, with counts that match the rows shown.
- A salesperson with no orders in the chosen window (e.g. Today) keeps their monthly status; a small muted note "No orders in selected window" shows instead of "Inactive".
- Users without money access get status from delivered orders vs order target, and see no money figures.

## What stays the same
- Thresholds and status rules on Targets, salesperson and dealer cards.
- Command Centre Overview tab and the pace line ("Ahead of target / Behind target").
- "Needs Attention" on the salesperson performance score.
- Target records, business data, permissions and database structure. No migration.

## Build steps
1. In the People tab, remove the local status rules, labels and colours.
2. Use the shared status rule and labels, reading each person's monthly achievement from the existing shared achievement summary.
3. Replace filter chips and empty-state text with the five shared statuses.
4. Add the "No orders in selected window" note.
5. Add tests, run the full suite and build. Do not publish.

## Technical details
- File: `src/components/command/tabs/PeopleTab.tsx`. Drop local `Status`, `statusFor(actual, target, orders)`, label/colour/ring maps.
- Import `statusFor`, `findTarget`, `TargetStatus` from `src/lib/target-achievement.ts`; `STATUS_LABEL` (and colour map if exported, else add one there) from `src/components/targets/target-status.ts`.
- Monthly target lookup via `findTarget(targets, "monthly", monthStart, "salesperson", id)` (legacy 31st keys handled by existing lookup).
- Status: no goal → `no_target`; money goal and `see_money` and net not null → `statusFor(net, targetRevenue)`; else `statusFor(deliveredOrders, targetOrders)`.
- Booked amount and order count in window stay as row context; booked money hidden without `see_money`.
- Extract the row-status choice into a small pure helper (e.g. in `target-achievement.ts`) so it is testable.
- Tests: boundaries 100 / 99.9 / 70 / 69.9 / 40 / 39.9; no target → No Target Set; zero orders in window keeps monthly status; non-money uses order counts; chip counts equal row counts per status.
