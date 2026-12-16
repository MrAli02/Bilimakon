"use client";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu, X, Home, PlayCircle, ClipboardCheck, Phone, ChevronRight,
  type LucideIcon,
} from "lucide-react";

type Item = { label: string; href: string; active: boolean };

const ICONS: Record<string, LucideIcon> = {
  "/": Home,
  "/courses": PlayCircle,
  "/tests": ClipboardCheck,
  "#aloqa": Phone,
};

export default function MobileMenu({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Scroll qulfi + Escape bilan yopish
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : href.startsWith("/") && pathname.startsWith(href);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Menyuni ochish"
        aria-expanded={open}
        aria-haspopup="dialog"
        className="w-10 h-10 rounded-xl flex items-center justify-center text-white transition-transform duration-150 active:scale-95"
        style={{
          background: "rgba(255,255,255,0.12)",
          border: "1px solid rgba(255,255,255,0.18)",
        }}
      >
        <Menu size={20} />
      </button>

      {mounted &&
        createPortal(
          <div
            className="md:hidden fixed inset-0 z-[60]"
            style={{
              visibility: open ? "visible" : "hidden",
              transitionProperty: "visibility",
              transitionDuration: "0s",
              transitionDelay: open ? "0s" : "300ms",
            }}
          >
            {/* Orqa fon: bosilganda yopiladi */}
            <div
              onClick={close}
              aria-hidden="true"
              className={`absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none ${
                open ? "opacity-100" : "opacity-0"
              }`}
              style={{
                background: "rgba(10,26,69,0.35)",
                backdropFilter: "blur(6px)",
                WebkitBackdropFilter: "blur(6px)",
              }}
            />

            {/* Menyu paneli */}
            <aside
              role="dialog"
              aria-modal="true"
              aria-label="Asosiy menyu"
              className={`absolute inset-x-3 rounded-3xl p-3 transition-all duration-300 ease-out motion-reduce:transition-none ${
                open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-3"
              }`}
              style={{
                top: "calc(env(safe-area-inset-top, 0px) + 12px)",
                background: "rgba(255,255,255,0.88)",
                backdropFilter: "blur(18px) saturate(160%)",
                WebkitBackdropFilter: "blur(18px) saturate(160%)",
                border: "1px solid rgba(255,255,255,0.7)",
                boxShadow: "0 24px 60px rgba(10,26,69,0.30)",
              }}
            >
              <div className="flex items-center justify-between px-2 pb-3 pt-1">
                <span className="text-sm font-bold" style={{ color: "#0a1a45" }}>
                  Menyu
                </span>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Menyuni yopish"
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-transform duration-150 active:scale-95"
                  style={{ background: "#eef3ff", color: "#2563eb" }}
                >
                  <X size={18} />
                </button>
              </div>

              <nav className="flex flex-col gap-1.5">
                {items.map(item => {
                  const Icon = ICONS[item.href] ?? ChevronRight;
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className="flex items-center gap-3 rounded-2xl px-3 py-3 text-[15px] font-semibold transition-transform duration-150 active:scale-[0.98]"
                      style={
                        active
                          ? {
                              background: "var(--brand-gradient)",
                              color: "#fff",
                              boxShadow: "0 8px 20px rgba(var(--brand-rgb),0.35)",
                            }
                          : { background: "rgba(238,243,255,0.7)", color: "#0a1a45" }
                      }
                    >
                      <span
                        className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={
                          active
                            ? { background: "rgba(255,255,255,0.2)" }
                            : { background: "#fff", color: "#2563eb" }
                        }
                      >
                        <Icon size={18} />
                      </span>
                      <span className="flex-1">{item.label}</span>
                      <ChevronRight size={16} style={{ opacity: 0.6 }} />
                    </Link>
                  );
                })}
              </nav>
            </aside>
          </div>,
          document.body
        )}
    </div>
  );
}