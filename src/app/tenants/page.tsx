"use client";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/database";
import { Badge } from "@/components/ui/Badge";

export default function TenantsPage() {
  const tenants = useLiveQuery(() => db.tenants.toArray(), []) || [];
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Tenants</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tenants.map(t => (
          <div key={t.id} className="card p-4">
            <div className="flex items-center justify-between">
              <div className="font-semibold">{t.fullName}</div>
              <Badge tone={t.status === "active" ? "green" : "gray"}>{t.status}</Badge>
            </div>
            <div className="text-xs text-graphite/60">{t.category}</div>
            <div className="mt-2 text-sm">{t.email}</div>
            <div className="text-sm text-graphite/60">{t.phone}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
