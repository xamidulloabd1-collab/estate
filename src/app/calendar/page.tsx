"use client";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/database";
import { Badge } from "@/components/ui/Badge";

export default function CalendarPage() {
  const events = useLiveQuery(() => db.events.toArray(), []) || [];
  const sorted = [...events].sort((a, b) => a.date.localeCompare(b.date));
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Calendar</h1>
      <div className="card p-4">
        {sorted.map(e => (
          <div key={e.id} className="flex items-center justify-between border-b border-graphite/5 py-3 text-sm">
            <div>
              <div className="font-medium">{e.title}</div>
              <div className="text-xs text-graphite/60">{e.date}</div>
            </div>
            <Badge tone="gray">{e.kind.replace("_"," ")}</Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
