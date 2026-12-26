"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/database";
import { Search } from "lucide-react";

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const props = useLiveQuery(() => db.properties.toArray(), []) || [];
  const tenants = useLiveQuery(() => db.tenants.toArray(), []) || [];
  const leases = useLiveQuery(() => db.leases.toArray(), []) || [];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); onClose(); }
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!open) return null;
  const ql = q.toLowerCase();
  const results: { label: string; sub: string; href: string }[] = [
    ...props.filter(p => p.name.toLowerCase().includes(ql) || p.ref.toLowerCase().includes(ql)).slice(0, 5)
      .map(p => ({ label: p.name, sub: `Property · ${p.city}`, href: `/properties/${p.id}` })),
    ...tenants.filter(t => t.fullName.toLowerCase().includes(ql)).slice(0, 5)
      .map(t => ({ label: t.fullName, sub: "Tenant", href: `/tenants/${t.id}` })),
    ...leases.filter(l => l.ref.toLowerCase().includes(ql)).slice(0, 5)
      .map(l => ({ label: l.ref, sub: "Lease", href: `/leases/${l.id}` })),
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-graphite/40 pt-24" onClick={onClose}>
      <div className="card w-full max-w-xl p-4" onClick={e => e.stopPropagation()}>
        <div className="flex items-center gap-2 border-b border-graphite/10 pb-3">
          <Search size={16} className="text-graphite/50"/>
          <input autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder="Qidirish: mulk, ijara, ijarachi..."
            className="flex-1 bg-transparent outline-none text-sm" />
        </div>
        <div className="mt-3 max-h-80 overflow-y-auto">
          {results.length === 0 && <div className="p-4 text-sm text-graphite/50">Natija yo'q</div>}
          {results.map((r, i) => (
            <button key={i} onClick={() => { router.push(r.href); onClose(); }}
              className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm hover:bg-graphite/5">
              <span>{r.label}</span>
              <span className="text-xs text-graphite/50">{r.sub}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
