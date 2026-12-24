"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, BookOpen, ClipboardList, Bot, TrendingUp, User, LogOut, Menu, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Profile } from "@/types";

const NAME = "InfoMakon";

type NavItem = { href: string; label: string; icon: LucideIcon; exact?: boolean; badge?: string };

const GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: "ASOSIY",
    items: [
      { href: "/dashboard", label: "Bosh sahifa", icon: Home, exact: true },
      { href: "/courses", label: "Kurslar", icon: BookOpen },
      { href: "/tests", label: "Testlar", icon: ClipboardList },
      { href: "/ai-mentor", label: "AI mentor", icon: Bot, badge: "AI" },
    ],
  },
  {
    title: "NATIJALAR",
    items: [
      { href: "/progress", label: "Progress", icon: TrendingUp },
      { href: "/profile", label: "Profil", icon: User },
    ],
  },
];

function SidebarContent({ profile, onClose }: { profile: Profile | null; onClose?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await createClient().auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <div
      className="flex flex-col h-full text-white"
      style={{ background: "linear-gradient(180deg,#050d24 0%,#0a1a45 100%)", borderRight: "1px solid rgba(148,163,255,0.14)" }}
    >
      <div className="px-5 pt-6 pb-3 flex items-center justify-between">
        <Link href="/dashboard" onClick={onClose} className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center font-extrabold text-white"
            style={{ background: "var(--brand-gradient)", boxShadow: "0 6px 18px rgba(var(--brand-rgb),0.45)" }}
          >
            M
          </div>
          <div className="leading-tight">
            <span className="font-bold text-lg block">{NAME}</span>
            <span className="text-xs" style={{ color: "#8fb4ff" }}>Shaxsiy kabinet</span>
          </div>
        </Link>
        {onClose && (
          <button onClick={onClose} aria-label="Yopish" className="w-8 h-8 rounded-lg flex items-center justify-center text-white/70 hover:bg-white/10">
            <X size={16} />
          </button>
        )}
      </div>

      <nav className="flex-1 px-3 pb-3 overflow-y-auto">
        {GROUPS.map(group => (
          <div key={group.title}>
            <div className="px-3.5 pt-5 pb-2 text-[11px] font-bold tracking-[0.14em]" style={{ color: "#7e8bb3" }}>
              {group.title}
            </div>
            <div className="space-y-1">
              {group.items.map(item => {
                const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={
                      "flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm transition-all duration-200 " +
                      (active ? "text-white font-semibold" : "text-[#b4bfdc] font-medium hover:bg-white/10 hover:text-white")
                    }
                    style={active ? { background: "var(--brand-gradient)", boxShadow: "0 8px 22px rgba(var(--brand-rgb),0.5)" } : undefined}
                  >
                    <item.icon size={18} />
                    <span>{item.label}</span>
                    {item.badge && (
                      <span
                        className="ml-auto text-[11px] font-bold px-2 py-0.5 rounded-full"
                        style={{ background: "rgba(56,189,248,0.2)", color: "#7dd3fc" }}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-3 border-t" style={{ borderColor: "rgba(148,163,255,0.14)" }}>
        <div className="flex items-center gap-3 px-3 py-2.5">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm text-white flex-shrink-0"
            style={{ background: "var(--brand-gradient)" }}
          >
            {profile?.full_name?.[0] ?? "U"}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold truncate">{profile?.full_name}</div>
            <div className="text-xs" style={{ color: "#8d99bd" }}>O&apos;qituvchi</div>
          </div>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium w-full transition-colors hover:bg-white/10"
          style={{ color: "#fca5a5" }}
        >
          <LogOut size={17} /> Chiqish
        </button>
      </div>
    </div>
  );
}

export default function DashboardSidebar({ profile }: { profile: Profile | null }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 flex-col z-30">
        <SidebarContent profile={profile} />
      </aside>
      <button
        onClick={() => setOpen(true)}
        aria-label="Menyuni ochish"
        className="lg:hidden fixed top-4 left-4 z-40 w-10 h-10 rounded-xl flex items-center justify-center shadow-md"
        style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
      >
        <Menu size={18} />
      </button>
      {open && (
        <>
          <div className="lg:hidden fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm" onClick={() => setOpen(false)} />
          <aside className="lg:hidden fixed inset-y-0 left-0 w-72 z-[70] flex flex-col">
            <SidebarContent profile={profile} onClose={() => setOpen(false)} />
          </aside>
        </>
      )}
    </>
  );
}