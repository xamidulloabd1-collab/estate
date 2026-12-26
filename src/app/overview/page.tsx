"use client";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/database";
import { MetricCard } from "@/components/ui/MetricCard";
import { fmtMoney } from "@/i18n";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const COLORS = ["#5B6B4A","#B87333","#1F2421","#8A9A78","#D8CFC0"];

export default function OverviewPage() {
  const props = useLiveQuery(() => db.properties.toArray(), []) || [];
  const units = useLiveQuery(() => db.units.toArray(), []) || [];
  const leases = useLiveQuery(() => db.leases.toArray(), []) || [];
  const maint = useLiveQuery(() => db.maintenance.toArray(), []) || [];
  const finance = useLiveQuery(() => db.finance.toArray(), []) || [];

  const occupied = units.filter(u => u.availability === "occupied").length;
  const vacancy = units.length ? Math.round(((units.length - occupied) / units.length) * 100) : 0;
  const occupancy = 100 - vacancy;
  const activeLeases = leases.filter(l => l.status === "active" || l.status === "expiring").length;
  const openMaint = maint.filter(m => !["completed","archived"].includes(m.status)).length;
  const income = finance.filter(f => f.type === "income").reduce((s, f) => s + f.amount, 0);
  const expense = finance.filter(f => f.type === "expense").reduce((s, f) => s + f.amount, 0);

  const byType = Object.entries(props.reduce((acc: any, p) => { acc[p.type] = (acc[p.type] || 0) + 1; return acc; }, {})).map(([name, value]) => ({ name, value }));
  const byMonth: Record<string, { m: string; income: number; expense: number }> = {};
  finance.forEach(f => {
    const m = f.date.slice(0, 7);
    byMonth[m] = byMonth[m] || { m, income: 0, expense: 0 };
    byMonth[m][f.type] += f.amount;
  });
  const trend = Object.values(byMonth).sort((a, b) => a.m.localeCompare(b.m)).slice(-6);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Executive Overview</h1>
        <p className="text-sm text-graphite/60">UrbanNest Properties — synthetic demo data</p>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <MetricCard label="Total Properties" value={props.length} tone="graphite"/>
        <MetricCard label="Total Units" value={units.length} tone="olive"/>
        <MetricCard label="Occupancy" value={`${occupancy}%`} tone="olive"/>
        <MetricCard label="Active Leases" value={activeLeases} tone="copper"/>
        <MetricCard label="Open Maintenance" value={openMaint} tone="copper"/>
        <MetricCard label="Income (recorded)" value={fmtMoney(income)} tone="olive"/>
        <MetricCard label="Expenses (recorded)" value={fmtMoney(expense)} tone="graphite"/>
        <MetricCard label="Net (recorded)" value={fmtMoney(income - expense)} tone="copper"/>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card p-5">
          <div className="mb-3 font-medium">Portfolio Performance (last 6 months)</div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={trend}>
              <XAxis dataKey="m" fontSize={11}/>
              <YAxis fontSize={11} tickFormatter={v => `${Math.round(v / 1e6)}M`}/>
              <Tooltip formatter={(v: any) => fmtMoney(Number(v))}/>
              <Bar dataKey="income" fill="#5B6B4A" radius={[4,4,0,0]}/>
              <Bar dataKey="expense" fill="#B87333" radius={[4,4,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card p-5">
          <div className="mb-3 font-medium">Property Status Distribution</div>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={byType} dataKey="value" nameKey="name" outerRadius={90} label>
                {byType.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]}/>)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
