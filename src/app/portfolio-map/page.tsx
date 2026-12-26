"use client";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/database";
import Link from "next/link";

export default function PortfolioMapPage() {
  const props = useLiveQuery(() => db.properties.toArray(), []) || [];
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Portfolio Map</h1>
      <div className="card estate-grid relative h-[480px] overflow-hidden p-4">
        <div className="absolute inset-0 grid place-items-center text-xs text-graphite/40">
          Demo local map — real tile provider ulanmagan (maxfiylik uchun)
        </div>
        {props.map((p, i) => (
          <Link key={p.id} href={`/properties/${p.id}`}
            style={{ left: `${15 + (i * 7) % 70}%`, top: `${15 + (i * 11) % 65}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-graphite px-2 py-1 text-[10px] text-ivory shadow hover:scale-110 transition">
            {p.ref}
          </Link>
        ))}
      </div>
    </div>
  );
}
