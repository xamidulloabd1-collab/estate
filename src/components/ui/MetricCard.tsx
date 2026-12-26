"use client";
import { cn } from "@/lib/utils";
export function MetricCard({ label, value, hint, tone }: { label: string; value: string | number; hint?: string; tone?: "olive"|"copper"|"graphite" }) {
  const ring = tone === "olive" ? "border-olive/30" : tone === "copper" ? "border-copper/30" : "border-graphite/10";
  return (
    <div className={cn("card p-5", ring)}>
      <div className="text-xs uppercase tracking-wider text-graphite/50">{label}</div>
      <div className="mt-2 text-2xl font-semibold text-graphite">{value}</div>
      {hint && <div className="mt-1 text-xs text-graphite/50">{hint}</div>}
    </div>
  );
}
