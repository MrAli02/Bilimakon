"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard, Users, GraduationCap, HelpCircle,
  CreditCard, BarChart3, Settings, LogOut, ChevronRight, Megaphone,
  Shield, Key, FileText, Menu, X, ClipboardList
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useState } from "react";
import type { Profile } from "@/types";

const NAV_GROUPS = [
  {
    label: "Asosiy",
    items: [
      { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
      { href: "/admin/analytics", label: "Statistika", icon: BarChart3 },
    ],
  },
  {
    label: "Foydalanuvchilar",
    items: [
      { href: "/admin/users", label: "Foydalanuvchilar", icon: Users },
      { href: "/admin/keys", label: "Kirish Kalitlari", icon: Key },
    ],
  },
  {
    label: "Kontent",
    items: [
      { href: "/admin/courses", label: "Kurslar", icon: GraduationCap },
      { href: "/admin/materials", label: "Materiallar (PDF)", icon: FileText },
      { href: "/admin/questions", label: "Savollar banki", icon: HelpCircle },
    ],
  },
  {
    label: "Moliya",
    items: [
      { href: "/admin/payments", label: "To'lovlar", icon: CreditCard },
    ],
  },
  {
    label: "Tizim",
    items: [
      { href: "/admin/announcements", label: "E'lonlar", icon: Megaphone },
      { href: "/admin/audit", label: "Audit Loglari", icon: ClipboardList },
      { href: "/admin/settings", label: "Sozlamalar", icon: Settings },
    ],
  },
];

const SIDEBAR_BG = "linear-gradient(180deg,#0a1a45 0%,#07122f 100%)";

function SidebarContent({ profile, onClose }: { profile: Profile | null; onClose?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin-login");
    router.refresh();
  }

  return (
    <div className="flex flex-col h-full text-white">
      {/* Logo */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <Link href="/admin" className="flex items-center gap-2.5" onClick={onClose}>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg,#38bdf8,#2563eb)" }}>
            <Shield size={17} />
          </div>
          <div>
            <span className="font-bold text-sm block">InfoMakon</span>
            <span className="text-xs font-semibold text-sky-300">Admin Panel</span>
          </div>
        </Link>
        {onClose && (
          <button onClick={onClose}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-blue-200 hover:bg-white/10">
            <X size={15} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 overflow-y-auto space-y-2 [scrollbar-width:none]">
        {NAV_GROUPS.map(group => (
          <div key={group.label}>
            <p className="text-[11px] font-bold uppercase tracking-widest px-3 mb-0.5 text-blue-300/60">
              {group.label}
            </p>
            <div className="space-y-0.5">
              {group.items.map(item => {
                const active = item.exact
                  ? pathname === item.href
                  : pathname.startsWith(item.href);
                return (
                  <Link key={item.href} href={item.href} onClick={onClose}
                    className={`flex items-center gap-2.5 px-3 py-1.5 rounded-xl text-sm font-medium transition-colors ${
                      active ? "text-white" : "text-blue-100/75 hover:bg-white/10 hover:text-white"
                    }`}
                    style={active ? { background: "linear-gradient(135deg,#2563eb,#0ea5e9)" } : undefined}>
                    <item.icon size={16} />
                    <span className="flex-1">{item.label}</span>
                    {active && <ChevronRight size={13} />}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User */}
      <div className="p-3 border-t border-white/10">
        <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl mb-1 bg-white/5 border border-white/10">
          <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0"
            style={{ background: "linear-gradient(135deg,#38bdf8,#2563eb)" }}>
            {profile?.full_name?.[0] ?? "A"}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold truncate">{profile?.full_name ?? "Admin"}</div>
            <div className="text-xs font-medium text-sky-300">Administrator</div>
          </div>
        </div>
        <button onClick={handleLogout}
          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium w-full text-red-300 hover:bg-red-500/15">
          <LogOut size={16} /> Chiqish
        </button>
      </div>
    </div>
  );
}

export default function AdminSidebar({ profile }: { profile: Profile | null }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Desktop */}
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-60 flex-col z-30"
        style={{ background: SIDEBAR_BG }}>
        <SidebarContent profile={profile} />
      </aside>

      {/* Mobile trigger */}
      <button onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-40 w-10 h-10 rounded-xl flex items-center justify-center shadow-md text-white"
        style={{ background: "#0a1a45" }}>
        <Menu size={18} />
      </button>

      {/* Mobile drawer */}
      {mobileOpen && (
        <>
          <div className="lg:hidden fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)} />
          <aside className="lg:hidden fixed inset-y-0 left-0 w-64 z-50 flex flex-col"
            style={{ background: SIDEBAR_BG }}>
            <SidebarContent profile={profile} onClose={() => setMobileOpen(false)} />
          </aside>
        </>
      )}
    </>
  );
}