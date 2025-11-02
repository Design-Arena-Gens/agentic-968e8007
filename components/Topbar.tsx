"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@lib/utils";
import { PanelRight, Search, Monitor, MoonStar } from "lucide-react";

export function Topbar({ onOpenPOS }: { onOpenPOS: () => void }) {
  const pathname = usePathname();
  const titleMap: Record<string, string> = {
    "/": "Dashboard",
    "/inventory": "Inventory",
    "/sales": "Sales",
    "/customers": "Customers",
    "/settings": "Settings",
    "/pos": "Point of Sale"
  };
  const title = titleMap[pathname] ?? "ERP";

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-white/10 bg-[var(--bg)]/80 backdrop-blur flex items-center">
      <div className="flex-1 flex items-center gap-3 px-4">
        <h1 className="text-lg font-semibold tracking-tight">{title}</h1>
        <div className="hidden md:flex items-center gap-2 ml-2 rounded-md bg-white/5 px-3 py-2 text-sm text-[var(--text-muted)] hover:bg-white/10 transition">
          <Search size={16} />
          <input
            aria-label="Search"
            placeholder="Search ( / )"
            className="bg-transparent outline-none placeholder:text-[var(--text-muted)] w-64"
          />
        </div>
      </div>
      <div className="flex items-center gap-2 px-4">
        <button className="btn btn-ghost px-3" aria-label="Toggle theme">
          <MoonStar size={18} />
        </button>
        <button className="btn btn-primary" onClick={onOpenPOS}>
          <Monitor size={16} className="mr-2" /> POS
        </button>
        <Link href="/settings" className="ml-2">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-brand-400/40 to-brand-600/40 grid place-items-center text-sm">U</div>
        </Link>
      </div>
    </header>
  );
}
