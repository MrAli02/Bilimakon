"use client";
import { useEffect, useState } from "react";
import { Sun, Moon, Bell } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import type { Profile } from "@/types";

export default function DashboardHeader({ profile }: { profile: Profile | null }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
useEffect(() => {
  setMounted(true);
  try {
    // Telefonda tema hali tanlanmagan bo'lsa, yorug' rejimni yoqamiz
    if (window.innerWidth < 1024 && !localStorage.getItem("theme")) {
      setTheme("light");
    }
  } catch {}
}, [setTheme]);

  return (
    <>
      <header className="fixed inset-x-0 lg:sticky top-0 z-20 h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 border-b"
        style={{ background: "var(--surface-overlay)", backdropFilter: "blur(12px)", borderColor: "var(--border)" }}>
        <div className="w-10 lg:hidden" />
        <div className="hidden lg:block" />
        <div className="flex items-center gap-2 ml-auto">
          <button className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors hover:bg-[var(--bg-secondary)] relative"
            style={{ color: "var(--text-secondary)" }}>
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style={{ background: "#2563eb" }} />
          </button>
          <button onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors hover:bg-[var(--bg-secondary)]"
            style={{ color: "var(--text-secondary)" }}>
            {mounted ? (resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />) : <span style={{ width: 18, height: 18 }} />}
          </button>
          <Link href="/profile">
            <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm text-white cursor-pointer"
              style={{ background: "linear-gradient(135deg,#38bdf8,#2563eb)" }}>
              {profile?.full_name?.[0] ?? "U"}
            </div>
          </Link>
        </div>
      </header>
      {/* telefonda fixed header ostida qoladigan joy */}
      <div className="h-16 shrink-0 lg:hidden" />
    </>
  );
}
