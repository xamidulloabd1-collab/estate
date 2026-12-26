import { create } from "zustand";

type Locale = "uz" | "ru" | "en";
type State = {
  locale: Locale;
  sidebarCollapsed: boolean;
  mobileOpen: boolean;
  setLocale: (l: Locale) => void;
  toggleSidebar: () => void;
  setMobile: (v: boolean) => void;
};

export const useUI = create<State>((set) => ({
  locale: "uz",
  sidebarCollapsed: false,
  mobileOpen: false,
  setLocale: (locale) => set({ locale }),
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setMobile: (mobileOpen) => set({ mobileOpen }),
}));
