"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, PlayCircle, ClipboardCheck, TrendingUp, type LucideIcon } from "lucide-react";

type Tab = { label: string; href: string; icon: LucideIcon };

const TABS: Tab[] = [
  { label: "Asosiy", href: "/dashboard", icon: LayoutDashboard },
  { label: "Kurslar", href: "/courses", icon: PlayCircle },
  { label: "Testlar", href: "/tests", icon: ClipboardCheck },
  { label: "Progress", href: "/progress", icon: TrendingUp },
];

export default function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Pastki navigatsiya"
      className="lg:hidden fixed inset-x-0 bottom-0 z-50 px-3"
      style={{ paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 10px)" }}
    >
      <ul
        className="mx-auto max-w-md grid grid-cols-4 gap-1 rounded-[26px] p-1.5 border border-white/60"
        style={{
          background: "rgba(255,255,255,0.82)",
          backdropFilter: "blur(20px) saturate(170%)",
          WebkitBackdropFilter: "blur(20px) saturate(170%)",
          boxShadow: "0 12px 34px rgba(10,26,69,0.18)",
        }}
      >
        {TABS.map(({ label, href, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className="flex flex-col items-center gap-0.5 rounded-[20px] py-2 text-[11px] font-semibold transition-all duration-150 active:scale-95"
                style={
                  active
                    ? { background: "var(--brand-gradient)", color: "#fff" }
                    : { color: "#64748b" }
                }
              >
                <Icon size={20} />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}