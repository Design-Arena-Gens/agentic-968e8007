"use client";

import "./globals.css";
import { useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Sidebar } from "@components/Sidebar";
import { Topbar } from "@components/Topbar";
import { cn } from "@lib/utils";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const isPOS = useMemo(() => pathname?.startsWith("/pos") ?? false, [pathname]);

  return (
    <html lang="en">
      <body>
        {/* POS route renders fullscreen, no sidebar/topbar */}
        {isPOS ? (
          <div className="min-h-screen">{children}</div>
        ) : (
          <div className="min-h-screen">
            <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(v => !v)} />
            <div className={cn("transition-all duration-300", collapsed ? "pl-[76px]" : "pl-64")}> 
              <Topbar onOpenPOS={() => router.push("/pos")} />
              <main className="p-4 md:p-6 space-y-6">{children}</main>
            </div>
          </div>
        )}
      </body>
    </html>
  );
}
