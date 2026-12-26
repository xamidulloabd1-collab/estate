"use client";
import { useState } from "react";
import Link from "next/link";
import { useLiveQuery } from "dexie-react-hooks";
import { db, uid, now } from "@/db/database";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PropertySchema, type Property } from "@/lib/schemas";

export default function PropertiesPage() {
  const props = useLiveQuery(() => db.properties.toArray(), []) || [];
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const form = useForm<any>({ resolver: zodResolver(PropertySchema.partial()) });

  const filtered = props.filter(p =>
    p.name.toLowerCase().includes(q.toLowerCase()) || p.ref.toLowerCase().includes(q.toLowerCase()) || p.city.toLowerCase().includes(q.toLowerCase())
  );

  async function onSubmit(v: any) {
    const t = now();
    await db.properties.put({
      ...v, id: uid("prop"), ref: v.ref || `UN-${Math.floor(Math.random()*9000+1000)}`,
      floors: Number(v.floors||1), totalUnits: Number(v.totalUnits||0), areaSqm: Number(v.areaSqm||0),
      status: "active", ownership: "owned", amenities: [], createdAt: t, updatedAt: t,
      imageUrl: `https://picsum.photos/seed/${Math.random()}/800/520`,
    });
    setOpen(false); form.reset();
  }

  async function remove(id: string) {
    if (confirm("O'chirishni tasdiqlaysizmi?")) await db.properties.delete(id);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Properties</h1>
          <p className="text-sm text-graphite/60">Manage your property portfolio</p>
        </div>
        <button className="btn-primary" onClick={() => setOpen(true)}>+ Create Property</button>
      </div>
      <input className="input max-w-md" placeholder="Search by name, ref, city..." value={q} onChange={e => setQ(e.target.value)} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map(p => (
          <div key={p.id} className="card overflow-hidden">
            <img src={p.imageUrl} alt={p.name} className="h-40 w-full object-cover"/>
            <div className="p-4">
              <div className="flex items-center justify-between">
                <Badge tone="green">{p.status}</Badge>
                <span className="text-xs text-graphite/50">{p.ref}</span>
              </div>
              <Link href={`/properties/${p.id}`} className="mt-2 block font-semibold hover:underline">{p.name}</Link>
              <div className="text-xs text-graphite/60">{p.address}, {p.city}</div>
              <div className="mt-2 flex flex-wrap gap-1 text-xs">
                <Badge tone="gray">{p.type}</Badge>
                <Badge tone="gray">{p.totalUnits} units</Badge>
                <Badge tone="gray">{p.areaSqm} m²</Badge>
              </div>
              <div className="mt-3 flex gap-2">
                <Link href={`/properties/${p.id}`} className="btn-ghost !py-1 text-xs">View</Link>
                <button onClick={() => remove(p.id)} className="btn-ghost !py-1 text-xs text-red-600">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Modal open={open} onClose={() => setOpen(false)} title="Create Property">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
          <input className="input" placeholder="Name" {...form.register("name")}/>
          <input className="input" placeholder="Ref (e.g. UN-2001)" {...form.register("ref")}/>
          <select className="input" {...form.register("type")}>
            {["apartment","house","office","commercial","retail","warehouse","land","complex"].map(t => <option key={t}>{t}</option>)}
          </select>
          <input className="input" placeholder="Address" {...form.register("address")}/>
          <input className="input" placeholder="City" {...form.register("city")}/>
          <div className="grid grid-cols-2 gap-2">
            <input className="input" type="number" placeholder="Floors" {...form.register("floors")}/>
            <input className="input" type="number" placeholder="Total units" {...form.register("totalUnits")}/>
          </div>
          <input className="input" type="number" placeholder="Area (m²)" {...form.register("areaSqm")}/>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" className="btn-ghost" onClick={() => setOpen(false)}>Cancel</button>
            <button type="submit" className="btn-primary">Save</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
