"use client";
import { cn } from "@/lib/utils";
export function Badge({ children, tone = "default" }: { children: React.ReactNode; tone?: "default"|"green"|"red"|"yellow"|"blue"|"gray" }) {
  const tones: Record<string,string> = {
    default: "bg-graphite text-ivory",
    green: "bg-olive/15 text-olive-600",
    red: "bg-red-100 text-red-700",
    yellow: "bg-amber-100 text-amber-800",
    blue: "bg-sky-100 text-sky-700",
    gray: "bg-graphite/10 text-graphite/70",
  };
  return <span className={cn("badge", tones[tone])}>{children}</span>;
}
