"use client";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/database";
import { MetricCard } from "@/components/ui/MetricCard";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function AnalyticsPage() {
  const units = useLiveQuery(() => db.units.toArray(), []) || [];
  const leases = useLiveQuery(() => db.leases.toArray(), []) || [];
  const maint = useLiveQuery(() => db.maintenance.toArray(), []) || [];

  const occupied = units.filter(u => u.availability === "occupied").length;
  const occRate = units.length ? Math.round((occupied / units.length) * 100) : 0;
  const avgRent = leases.length ? Math.round(leases.reduce((s, l) => s + l.rentAmount, 0) / leases.length) : 0;
  const maintCost = maint.reduce((s, m) => s + (m.actualCost || m.estimatedCost), 0);

  const byCat = Object.entries(maint.reduce((acc: any, m) => { acc[m.category] = (acc[m.category] || 0) + 1; return acc; }, {})).map(([name, value]) => ({ name, value }));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Analytics</h1>
      <div className="grid gap-4 md:grid-cols-4">
        <MetricCard label="Occupancy" value={`${occRate}%`} tone="olive"/>
        <MetricCard label="Avg Rent" value={avgRent} tone="copper"/>
        <MetricCard label="Maintenance Cost" value={maintCost} tone="graphite"/>
        <MetricCard label="Units" value={units.length} tone="olive"/>
      </div>
      <div className="card p-5">
        <div className="mb-3 font-medium">Maintenance by Category</div>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={byCat}><XAxis dataKey="name" fontSize={11}/><YAxis fontSize={11}/><Tooltip/><Bar dataKey="value" fill="#5B6B4A" radius={[4,4,0,0]}/></BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
