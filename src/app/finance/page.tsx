"use client";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/database";
import { MetricCard } from "@/components/ui/MetricCard";
import { fmtMoney } from "@/i18n";
import { downloadCSV } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

export default function FinancePage() {
  const list = useLiveQuery(() => db.finance.toArray(), []) || [];
  const income = list.filter(f => f.type === "income").reduce((s, f) => s + f.amount, 0);
  const expense = list.filter(f => f.type === "expense").reduce((s, f) => s + f.amount, 0);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Finance Records</h1>
        <button className="btn-olive" onClick={() => downloadCSV("finance.csv", list.map(f => ({ ...f })))}>Export CSV</button>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard label="Recorded Income" value={fmtMoney(income)} tone="olive"/>
        <MetricCard label="Recorded Expenses" value={fmtMoney(expense)} tone="graphite"/>
        <MetricCard label="Net" value={fmtMoney(income - expense)} tone="copper"/>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-graphite/5 text-xs uppercase text-graphite/60">
            <tr><th className="p-3 text-left">Date</th><th className="p-3 text-left">Type</th><th className="p-3 text-left">Category</th><th className="p-3 text-left">Amount</th><th className="p-3 text-left">Note</th></tr>
          </thead>
          <tbody>
            {list.slice(0, 40).map(f => (
              <tr key={f.id} className="border-t border-graphite/5">
                <td className="p-3">{f.date}</td>
                <td className="p-3"><Badge tone={f.type === "income" ? "green" : "red"}>{f.type}</Badge></td>
                <td className="p-3">{f.category}</td>
                <td className="p-3">{fmtMoney(f.amount)}</td>
                <td className="p-3 text-graphite/60">{f.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
