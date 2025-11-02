"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@lib/utils";
import { LayoutDashboard, Boxes, ShoppingCart, Users, Settings, PanelLeftClose, PanelLeftOpen } from "lucide-react";

export function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const pathname = usePathname();
  const links = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/inventory", label: "Inventory", icon: Boxes },
    { href: "/sales", label: "Sales", icon: ShoppingCart },
    { href: "/customers", label: "Customers", icon: Users },
    { href: "/settings", label: "Settings", icon: Settings },
  ];

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-screen bg-[var(--card)] border-r border-white/10 transition-all duration-300 z-40",
        collapsed ? "w-[76px]" : "w-64"
      )}
      aria-label="Primary"
    >
      <div className="flex items-center justify-between px-3 h-16">
        <div className={cn("flex items-center gap-2", collapsed && "justify-center w-full")}> 
          <div className="h-8 w-8 rounded-md bg-brand-500/20 grid place-items-center text-brand-400 font-bold">E</div>
          {!collapsed && <span className="text-sm text-[var(--text-muted)]">ERP Suite</span>}
        </div>
        <button
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={cn("btn btn-ghost p-2", collapsed && "mx-auto")}
          onClick={onToggle}
        >
          {collapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
        </button>
      </div>
      <div className="px-2">
        <div className="separator" />
      </div>
      <nav className="mt-2 px-2 space-y-1">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link key={href} href={href} className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition duration-200",
              active ? "bg-white/10 text-white" : "text-[var(--text-muted)] hover:bg-white/5 hover:text-white",
              collapsed && "justify-center"
            )}>
              <Icon size={18} />
              {!collapsed && <span>{label}</span>}
            </Link>
          );
        })}
      </nav>
      <div className="absolute bottom-0 left-0 right-0 p-3">
        <div className={cn("rounded-md bg-white/5 px-3 py-2 text-xs text-[var(--text-muted)]", collapsed && "text-center")}>v1.0.0</div>
      </div>
    </aside>
  );
}
