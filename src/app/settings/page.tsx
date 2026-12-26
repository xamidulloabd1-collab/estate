"use client";
import { resetDemo, exportBackup, importBackup } from "@/db/seed";
import { useUI } from "@/store/ui";

export default function SettingsPage() {
  const { locale, setLocale } = useUI();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Settings</h1>
      <div className="card p-6 space-y-4">
        <div>
          <label className="text-sm font-medium">Language</label>
          <select value={locale} onChange={e => setLocale(e.target.value as any)} className="input mt-1 max-w-xs">
            <option value="uz">O'zbekcha</option>
            <option value="ru">Русский</option>
            <option value="en">English</option>
          </select>
        </div>
        <div className="border-t border-graphite/10 pt-4 space-y-3">
          <div className="font-medium">Workspace Data</div>
          <div className="flex flex-wrap gap-2">
            <button className="btn-olive" onClick={() => exportBackup()}>Export Local Backup</button>
            <label className="btn-ghost cursor-pointer">
              Import Backup
              <input type="file" accept="application/json" className="hidden"
                onChange={async e => { const f = e.target.files?.[0]; if (f) { await importBackup(f); location.reload(); } }}/>
            </label>
            <button className="btn-ghost text-red-600" onClick={() => { if (confirm("Barcha ma'lumotlar o'chiriladi. Davom etamizmi?")) resetDemo(); }}>Reset Demo Workspace</button>
          </div>
        </div>
      </div>
    </div>
  );
}
