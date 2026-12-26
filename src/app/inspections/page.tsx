"use client";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/database";
import { Badge } from "@/components/ui/Badge";

export default function InspectionsPage() {
  const list = useLiveQuery(() => db.inspections.toArray(), []) || [];
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Inspections</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {list.map(i => (
          <div key={i.id} className="card p-4">
            <div className="flex items-center justify-between">
              <div className="font-semibold capitalize">{i.type.replace("_"," ")}</div>
              <Badge tone={i.status === "completed" ? "green" : "yellow"}>{i.status}</Badge>
            </div>
            <div className="text-xs text-graphite/60">{new Date(i.scheduledAt).toLocaleString()}</div>
            <div className="mt-2 space-y-1 text-xs">
              {i.checklist.map((c, idx) => (
                <div key={idx} className="flex justify-between">
                  <span>{c.done ? "✓" : "○"} {c.label}</span>
                  <span>{c.rating}/5</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
