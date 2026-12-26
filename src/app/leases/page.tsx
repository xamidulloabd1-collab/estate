"use client";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/database";
import { Badge } from "@/components/ui/Badge";
import { fmtMoney } from "@/i18n";

export default function LeasesPage() {
  const leases = useLiveQuery(() => db.leases.toArray(), []) || [];
  const tenants = useLiveQuery(() => db.tenants.toArray(), []) || [];
  const tmap = Object.fromEntries(tenants.map(t => [t.id, t.fullName]));
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Leases</h1>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-graphite/5 text-xs uppercase text-graphite/60">
            <tr><th className="p-3 text-left">Ref</th><th className="p-3 text-left">Tenant</th><th className="p-3 text-left">Start</th><th className="p-3 text-left">End</th><th className="p-3 text-left">Rent</th><th className="p-3 text-left">Status</th></tr>
          </thead>
          <tbody>
            {leases.map(l => (
              <tr key={l.id} className="border-t border-graphite/5">
                <td className="p-3 font-medium">{l.ref}</td>
                <td className="p-3">{tmap[l.tenantId] || "—"}</td>
                <td className="p-3">{l.startDate}</td>
                <td className="p-3">{l.endDate}</td>
                <td className="p-3">{fmtMoney(l.rentAmount)}</td>
                <td className="p-3"><Badge tone={l.status === "active" ? "green" : l.status === "expiring" ? "yellow" : "gray"}>{l.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
