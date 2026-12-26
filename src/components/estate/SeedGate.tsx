"use client";
import { useEffect, useState } from "react";
import { db } from "@/db/database";
import { seedDemo } from "@/db/seed";

export function SeedGate({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    (async () => {
      const count = await db.properties.count();
      if (count === 0) await seedDemo();
      setReady(true);
    })();
  }, []);
  if (!ready) return <div className="grid min-h-screen place-items-center text-sm text-graphite/60">EstateOS yuklanmoqda...</div>;
  return <>{children}</>;
}
