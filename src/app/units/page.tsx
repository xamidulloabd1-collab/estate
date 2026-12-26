"use client";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/database";
import { Badge } from "@/components/ui/Badge";

export default function UnitsPage() {
  const units = useLiveQuery(() => db.units.toArray(), []) || [];
  const props = useLiveQuery(() => db.properties.toArray(), []) || [];
  const propMap = Object.fromEntries(props.map(p => [p.id, p.name]));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Units & Spaces</h1>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-graphite/5 text-xs uppercase text-graphite/60">
            <tr><th className="p-3 text-left">Unit</th><th className="p-3 text-left">Property</th><th className="p-3 text-left">Floor</th><th className="p-3 text-left">BR/BA</th><th className="p-3 text-left">Area</th><th className="p-3 text-left">Status</th></tr>
          </thead>
          <tbody>
            {units.map(u => (
              <tr key={u.id} className="border-t border-graphite/5">
                <td className="p-3 font-medium">{u.number}</td>
                <td className="p-3">{propMap[u.propertyId] || "—"}</td>
                <td className="p-3">{u.floor}</td>
                <td className="p-3">{u.bedrooms} / {u.bathrooms}</td>
                <td className="p-3">{u.areaSqm} m²</td>
                <td className="p-3"><Badge tone={u.availability === "occupied" ? "green" : u.availability === "vacant" ? "yellow" : "gray"}>{u.availability}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
