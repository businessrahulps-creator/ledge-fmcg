import { useState } from "react";
import { Target as TargetIcon } from "lucide-react";
import { PeriodPicker } from "./PeriodPicker";
import { Progress } from "@/components/ui/progress";
import { formatCurrency } from "@/data/mock-data";
import { useApi } from "@/services/api";
import { useTargetAchievement, pickRow } from "@/hooks/use-target-achievement";
import { findTarget, statusFor, canonicalStart, type TargetPeriodType } from "@/lib/target-achievement";

const TYPES: { v: TargetPeriodType; l: string }[] = [{ v: "daily", l: "Daily" }, { v: "weekly", l: "Weekly" }, { v: "monthly", l: "Monthly" }];
import { istCalendarNow, toDateKey } from "@/utils/dateKey";
import { STATUS_LABEL, STATUS_TEXT, STATUS_BAR } from "./target-status";

/** Target progress for one salesperson or dealer in any picked period. Read-only: picking never saves. */
export function TargetProgressCard({ entityType, entityId, canSeeMoney }: { entityType: "salesperson" | "dealer"; entityId: string; canSeeMoney: boolean }) {
  const api = useApi();
  const today = toDateKey(istCalendarNow());
  // Opens on the current period of whichever type has a target now (else Monthly); the user can pick any period.
  const [pt, setPt] = useState<TargetPeriodType>(() =>
    TYPES.map(t => t.v).find(t => findTarget(api.targets.list(), t, today, entityType, entityId)) ?? "monthly");
  const [period, setPeriod] = useState(() => canonicalStart(pt, today));
  const changeType = (t: TargetPeriodType) => { setPt(t); setPeriod(canonicalStart(t, today)); };
  const { data, isLoading } = useTargetAchievement(pt, period);
  const target = findTarget(api.targets.list(), pt, period, entityType, entityId);
  const hasGoal = !!target && ((canSeeMoney && target.targetRevenue > 0) || target.targetOrders > 0);

  const row = pickRow(data, entityType, entityId);
  const net = row?.net ?? 0;
  const delivered = row?.deliveredCount ?? 0;
  const useMoney = hasGoal && canSeeMoney && target!.targetRevenue > 0 && row?.net !== null && row?.net !== undefined;
  const status = !hasGoal ? "no_target" : useMoney ? statusFor(net, target!.targetRevenue) : statusFor(delivered, target!.targetOrders);
  const pct = !hasGoal ? 0 : useMoney ? Math.round((net / target!.targetRevenue) * 100) : target!.targetOrders > 0 ? Math.round((delivered / target!.targetOrders) * 100) : 0;
  const showMoney = canSeeMoney && row && row.net !== null;

  return (
    <div className="space-y-2">
      <h3 className="text-xs font-semibold md:text-sm flex items-center gap-2">
        <TargetIcon className="h-3.5 w-3.5 text-primary" />
        Targets & Achievements
      </h3>
      <div className="flex flex-wrap items-center gap-2">
        <div className="inline-flex rounded-md border p-0.5" role="group" aria-label="Period type">
          {TYPES.map(t => (
            <button key={t.v} type="button" aria-pressed={pt === t.v} onClick={() => changeType(t.v)}
              className={`touch-target rounded px-3 text-xs ${pt === t.v ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>{t.l}</button>
          ))}
        </div>
        <PeriodPicker periodType={pt} value={period} onChange={setPeriod} />
      </div>
      <div className="glass-card p-3">
        {!hasGoal && <p className="mb-2 text-xs font-semibold text-muted-foreground">No Target Set</p>}
        {hasGoal && (<>
        <div className="flex items-center justify-between mb-2">
          <span className={`text-xs font-semibold ${STATUS_TEXT[status]}`}>{STATUS_LABEL[status]}</span>
          <span className={`text-lg font-bold ${STATUS_TEXT[status]}`}>{pct}%</span>
        </div>
        <Progress value={Math.min(pct, 100)} className={`h-2 mb-3 ${STATUS_BAR[status]}`} />
        </>)}
        {isLoading && <p className="text-[10px] text-muted-foreground">Loading…</p>}
        <div className="grid grid-cols-2 gap-2 text-[10px]">
          {showMoney && (
            <>
              <div><span className="text-muted-foreground">Gross sales</span><p className="font-semibold num">{formatCurrency(row.gross ?? 0)}</p></div>
              <div><span className="text-muted-foreground">Returns deducted</span><p className="font-semibold num">{formatCurrency(row.returnsDeducted ?? 0)}</p></div>
              <div><span className="text-muted-foreground">{useMoney ? "Net / goal" : "Net sales"}</span><p className="font-semibold num">{formatCurrency(net)}{useMoney ? ` / ${formatCurrency(target!.targetRevenue)}` : ""}</p></div>
            </>
          )}
          <div><span className="text-muted-foreground">Delivered orders</span><p className="font-semibold num">{delivered}{hasGoal && target!.targetOrders > 0 ? ` / ${target!.targetOrders}` : ""}</p></div>
          {(row?.fullyReturnedCount ?? 0) > 0 && (
            <div><span className="text-muted-foreground">Fully returned</span><p className="font-semibold num">{row!.fullyReturnedCount}</p></div>
          )}
        </div>
        {showMoney && (row?.returnsOnEarlierOrders ?? 0) > 0 && (
          <p className="mt-2 text-[10px] text-muted-foreground">Includes {formatCurrency(row!.returnsOnEarlierOrders!)} returns on orders delivered earlier.</p>
        )}
      </div>
    </div>
  );
}
