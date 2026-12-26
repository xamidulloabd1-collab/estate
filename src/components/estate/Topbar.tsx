"use client";
import { Search, Bell, Plus, Menu, Globe } from "lucide-react";
import { useUI } from "@/store/ui";
import { useT } from "@/i18n";
import { useState } from "react";
import { CommandPalette } from "./CommandPalette";

export function Topbar() {
  const { locale, setLocale, setMobile } = useUI();
  const t = useT();
  const [cmdOpen, setCmdOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-graphite/10 bg-ivory/80 px-4 backdrop-blur">
      <button className="md:hidden" onClick={() => setMobile(true)}><Menu size={20}/></button>
      <div className="flex items-center gap-2 rounded-xl border border-graphite/15 bg-white px-3 py-1.5 text-sm text-graphite/60">
        <Search size={16}/>
        <input placeholder={t.actions.search} className="w-40 md:w-64 bg-transparent outline-none" onFocus={() => setCmdOpen(true)} readOnly />
      </div>
      <div className="ml-auto flex items-center gap-2">
        <select value={locale} onChange={(e) => setLocale(e.target.value as any)}
          className="rounded-lg border border-graphite/15 bg-white px-2 py-1 text-xs">
          <option value="uz">UZ</option>
          <option value="ru">RU</option>
          <option value="en">EN</option>
        </select>
        <button className="rounded-lg p-2 hover:bg-graphite/5"><Bell size={18}/></button>
        <button className="btn-primary !px-3 !py-1.5 text-xs"><Plus size={14}/> {t.actions.create}</button>
        <div className="hidden items-center gap-2 md:flex">
          <div className="h-8 w-8 rounded-full bg-graphite text-ivory grid place-items-center text-xs font-semibold">UN</div>
          <div className="text-xs leading-tight">
            <div className="font-medium">UrbanNest</div>
            <div className="text-graphite/50">Admin</div>
          </div>
        </div>
      </div>
      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
    </header>
  );
}
