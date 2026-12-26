"use client";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/database";
import { Badge } from "@/components/ui/Badge";

const COLS = ["new","reviewed","assigned","in_progress","completed","archived"];

export default function MaintenancePage() {
  const list = useLiveQuery(() => db.maintenance.toArray(), []) || [];
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Maintenance</h1>
      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
        {COLS.map(c => (
          <div key={c} className="card p-3">
            <div className="mb-2 text-xs font-semibold uppercase text-graphite/60">{c.replace("_"," ")}</div>
            {list.filter(m => m.status === c).map(m => (
              <div key={m.id} className="mb-2 rounded-lg border border-graphite/10 p-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{m.ref}</span>
                  <Badge tone={m.priority === "urgent" ? "red" : m.priority === "high" ? "yellow" : "gray"}>{m.priority}</Badge>
                </div>
                <div className="text-xs text-graphite/60">{m.description}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
