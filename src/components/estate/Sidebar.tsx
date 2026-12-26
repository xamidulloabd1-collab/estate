"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Building2, Map, DoorOpen, Users, FileText,
  Wrench, ClipboardCheck, FolderOpen, Truck, Wallet, BarChart3,
  Calendar, Settings, PanelLeftClose, PanelLeftOpen,
} from "lucide-react";
import { useUI } from "@/store/ui";
import { useT } from "@/i18n";
import { cn } from "@/lib/utils";

const items = [
  { href: "/overview", key: "overview", icon: LayoutDashboard },
  { href: "/properties", key: "properties", icon: Building2 },
  { href: "/portfolio-map", key: "portfolioMap", icon: Map },
  { href: "/units", key: "units", icon: DoorOpen },
  { href: "/tenants", key: "tenants", icon: Users },
  { href: "/leases", key: "leases", icon: FileText },
  { href: "/maintenance", key: "maintenance", icon: Wrench },
  { href: "/inspections", key: "inspections", icon: ClipboardCheck },
  { href: "/documents", key: "documents", icon: FolderOpen },
  { href: "/vendors", key: "vendors", icon: Truck },
  { href: "/finance", key: "finance", icon: Wallet },
  { href: "/analytics", key: "analytics", icon: BarChart3 },
  { href: "/calendar", key: "calendar", icon: Calendar },
  { href: "/settings", key: "settings", icon: Settings },
] as const;

export function Sidebar() {
  const path = usePathname();
  const { sidebarCollapsed, toggleSidebar, mobileOpen, setMobile } = useUI();
  const t = useT();

  return (
    <>
      {mobileOpen && <div className="fixed inset-0 z-30 bg-graphite/40 md:hidden" onClick={() => setMobile(false)} />}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 flex flex-col border-r border-graphite/10 bg-white transition-all duration-200 md:static",
        sidebarCollapsed ? "w-[72px]" : "w-64",
        mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}>
        <div className="flex h-16 items-center justify-between border-b border-graphite/10 px-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-graphite text-ivory grid place-items-center font-bold">E</div>
            {!sidebarCollapsed && <span className="font-semibold tracking-tight">{t.brand}</span>}
          </div>
          <button onClick={toggleSidebar} className="hidden md:block text-graphite/50 hover:text-graphite">
            {sidebarCollapsed ? <PanelLeftOpen size={18}/> : <PanelLeftClose size={18}/>}
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto p-3">
          {items.map(({ href, key, icon: Icon }) => {
            const active = path.startsWith(href);
            return (
              <Link key={href} href={href} onClick={() => setMobile(false)}
                className={cn(
                  "mb-1 flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition",
                  active ? "bg-graphite text-ivory" : "text-graphite/70 hover:bg-graphite/5"
                )}>
                <Icon size={18} />
                {!sidebarCollapsed && <span>{(t.nav as any)[key]}</span>}
              </Link>
            );
          })}
        </nav>
        {!sidebarCollapsed && (
          <div className="border-t border-graphite/10 p-4 text-xs text-graphite/50">
            {t.tagline}
          </div>
        )}
      </aside>
    </>
  );
}
