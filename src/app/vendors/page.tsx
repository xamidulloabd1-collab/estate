"use client";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/database";
import { Badge } from "@/components/ui/Badge";

export default function VendorsPage() {
  const list = useLiveQuery(() => db.vendors.toArray(), []) || [];
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Vendors</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {list.map(v => (
          <div key={v.id} className="card p-4">
            <div className="flex items-center justify-between">
              <div className="font-semibold">{v.company}</div>
              <Badge tone="gray">{v.category}</Badge>
            </div>
            <div className="text-xs text-graphite/60">{v.contact}</div>
            <div className="mt-2 text-sm">★ {v.rating.toFixed(1)} · {v.area}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
