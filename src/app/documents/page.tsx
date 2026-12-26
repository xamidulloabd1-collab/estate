"use client";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/database";
import { Badge } from "@/components/ui/Badge";

export default function DocumentsPage() {
  const list = useLiveQuery(() => db.documents.toArray(), []) || [];
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Documents</h1>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-graphite/5 text-xs uppercase text-graphite/60">
            <tr><th className="p-3 text-left">Title</th><th className="p-3 text-left">Category</th><th className="p-3 text-left">Expires</th><th className="p-3 text-left">Status</th></tr>
          </thead>
          <tbody>
            {list.map(d => (
              <tr key={d.id} className="border-t border-graphite/5">
                <td className="p-3 font-medium">{d.title}</td>
                <td className="p-3">{d.category}</td>
                <td className="p-3">{d.expiresAt || "—"}</td>
                <td className="p-3"><Badge tone={d.status === "valid" ? "green" : d.status === "expiring" ? "yellow" : "red"}>{d.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
