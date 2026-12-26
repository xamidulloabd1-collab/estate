import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/estate/Sidebar";
import { Topbar } from "@/components/estate/Topbar";
import { SeedGate } from "@/components/estate/SeedGate";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "EstateOS — Every property. One intelligent workspace.",
  description: "Property management ecosystem",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" className={inter.variable}>
      <body className="font-sans">
        <SeedGate>
          <div className="flex min-h-screen">
            <Sidebar />
            <div className="flex flex-1 flex-col">
              <Topbar />
              <main className="flex-1 p-4 md:p-6">{children}</main>
            </div>
          </div>
        </SeedGate>
      </body>
    </html>
  );
}
