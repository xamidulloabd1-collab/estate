"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/database";
import { Badge } from "@/components/ui/Badge";

export default function PropertyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const p = useLiveQuery(() => db.properties.get(id), [id]);
  const units = useLiveQuery(() => db.units.where("propertyId").equals(id).toArray(), [id]) || [];
  const leases = useLiveQuery(() => db.leases.where("propertyId").equals(id).toArray(), [id]) || [];
  const maint = useLiveQuery(() => db.maintenance.where("propertyId").equals(id).toArray(), [id]) || [];
  const docs = useLiveQuery(() => db.documents.where("propertyId").equals(id).toArray(), [id]) || [];

  if (!p) return <div className="p-6 text-graphite/50">Yuklanmoqda...</div>;

  const tabs = ["Overview","Units","Leases","Maintenance","Documents"];

  return (
    <div className="space-y-6">
      <Link href="/properties" className="text-sm text-graphite/60">← Properties</Link>
      <div className="card overflow-hidden">
        <img src={p.imageUrl} alt={p.name} className="h-64 w-full object-cover"/>
        <div className="p-6">
          <div className="flex items-center gap-2">
            <Badge tone="green">{p.status}</Badge>
            <Badge tone="gray">{p.type}</Badge>
            <span className="text-xs text-graphite/50">{p.ref}</span>
          </div>
          <h1 className="mt-2 text-2xl font-semibold">{p.name}</h1>
          <p className="text-sm text-graphite/60">{p.address}, {p.city}</p>
          <p className="mt-3 text-sm">{p.description}</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="card p-4"><div className="text-xs text-graphite/50">Floors</div><div className="text-lg font-semibold">{p.floors}</div></div>
        <div className="card p-4"><div className="text-xs text-graphite/50">Units</div><div className="text-lg font-semibold">{units.length}</div></div>
        <div className="card p-4"><div className="text-xs text-graphite/50">Area</div><div className="text-lg font-semibold">{p.areaSqm} m²</div></div>
      </div>

      <div className="card p-6">
        <h2 className="mb-3 font-semibold">Units</h2>
        <div className="grid gap-3 md:grid-cols-3">
          {units.map(u => (
            <div key={u.id} className="rounded-xl border border-graphite/10 p-3">
              <div className="flex items-center justify-between">
                <span className="font-medium">Unit {u.number}</span>
                <Badge tone={u.availability === "occupied" ? "green" : u.availability === "vacant" ? "yellow" : "gray"}>{u.availability}</Badge>
              </div>
              <div className="text-xs text-graphite/60">Floor {u.floor} · {u.areaSqm} m² · {u.bedrooms}BR</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="mb-3 font-semibold">Leases ({leases.length})</h2>
          {leases.slice(0,5).map(l => <div key={l.id} className="flex justify-between border-b border-graphite/5 py-2 text-sm"><span>{l.ref}</span><Badge tone={l.status === "active" ? "green" : "yellow"}>{l.status}</Badge></div>)}
        </div>
        <div className="card p-6">
          <h2 className="mb-3 font-semibold">Maintenance ({maint.length})</h2>
          {maint.slice(0,5).map(m => <div key={m.id} className="flex justify-between border-b border-graphite/5 py-2 text-sm"><span>{m.description}</span><Badge tone={m.status === "completed" ? "green" : "yellow"}>{m.status}</Badge></div>)}
        </div>
      </div>
    </div>
  );
}
