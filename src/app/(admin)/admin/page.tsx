import { createClient } from "@/lib/supabase/server";
import { Users, BookOpen, CreditCard, Key, Ban, FileText, ChevronRight, Check, Clock, X } from "lucide-react";
import Link from "next/link";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const [
    { count: totalUsers },
    { count: totalCourses },
    { data: recentPayments },
    { count: activeKeys },
    { count: blockedUsers },
    { count: totalMaterials },
  ] = await Promise.all([
    supabase.from("profiles").select("*", { count: "exact", head: true }),
    supabase.from("courses").select("*", { count: "exact", head: true }),
    supabase.from("payments").select("*, profiles(full_name)").order("created_at", { ascending: false }).limit(5),
    supabase.from("access_keys").select("*", { count: "exact", head: true }).eq("is_active", true),
    supabase.from("profiles").select("*", { count: "exact", head: true }).eq("is_blocked", true),
    supabase.from("materials").select("*", { count: "exact", head: true }),
  ]);

  const { data: confirmedPayments } = await supabase.from("payments").select("amount").eq("status", "confirmed");
  const totalRevenue = confirmedPayments?.reduce((s: number, p: any) => s + Number(p.amount), 0) ?? 0;

  const stats = [
    { label: "Foydalanuvchilar", value: totalUsers ?? 0, icon: Users, color: "rgba(37,99,235,0.1)", ic: "#2563eb", href: "/admin/users" },
    { label: "Faol kalitlar", value: activeKeys ?? 0, icon: Key, color: "rgba(16,185,129,0.1)", ic: "#10b981", href: "/admin/keys" },
    { label: "Bloklangan", value: blockedUsers ?? 0, icon: Ban, color: "rgba(239,68,68,0.1)", ic: "#ef4444", href: "/admin/users" },
    { label: "Kurslar", value: totalCourses ?? 0, icon: BookOpen, color: "rgba(14,165,233,0.1)", ic: "#0ea5e9", href: "/admin/courses" },
    { label: "Materiallar", value: totalMaterials ?? 0, icon: FileText, color: "rgba(245,158,11,0.1)", ic: "#f59e0b", href: "/admin/materials" },
    { label: "Daromad (UZS)", value: totalRevenue.toLocaleString(), icon: CreditCard, color: "rgba(16,185,129,0.1)", ic: "#10b981", href: "/admin/payments" },
  ];

  return (
    <div className="max-w-6xl mx-auto animate-fade-in">
      <div className="mb-4 rounded-3xl px-6 py-5 text-white"
        style={{
          backgroundColor: "#0a1a45",
          backgroundImage: "linear-gradient(90deg,rgba(7,18,47,0.92),rgba(7,18,47,0.35)), url('/images/admin-bg.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-blue-100">Platforma umumiy ko&apos;rinishi</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-5">
        {stats.map(s => (
          <Link key={s.label} href={s.href}
            className="card !rounded-3xl px-4 py-3 flex items-center gap-3 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lg active:scale-95 group">
            <div className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
              style={{ background: s.color }}>
              <s.icon size={20} style={{ color: s.ic }} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xl font-bold leading-tight" style={{ color: "var(--text-primary)" }}>{s.value}</div>
              <div className="text-xs truncate" style={{ color: "var(--text-secondary)" }}>{s.label}</div>
            </div>
            <ChevronRight size={16} className="hidden sm:block opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
              style={{ color: "var(--text-tertiary)" }} />
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {/* Payments */}
        <div className="card !rounded-3xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-base" style={{ color: "var(--text-primary)" }}>So&apos;nggi to&apos;lovlar</h2>
            <Link href="/admin/payments" className="text-sm font-medium flex items-center gap-1" style={{ color: "#2563eb" }}>
              Barchasi <ChevronRight size={14} />
            </Link>
          </div>
          <div className="space-y-1">
            {recentPayments && recentPayments.length > 0 ? recentPayments.map((p: any) => (
              <div key={p.id} className="flex items-center justify-between py-2 border-b last:border-0"
                style={{ borderColor: "var(--border)" }}>
                <div>
                  <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                    {p.profiles?.full_name ?? "—"}
                  </div>
                  <div className="text-xs" style={{ color: "var(--text-tertiary)" }}>
                    {new Date(p.created_at).toLocaleDateString("uz-UZ")}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm" style={{ color: "var(--text-primary)" }}>
                    {Number(p.amount).toLocaleString()} UZS
                  </span>
                  <span className={`badge ${p.status === "confirmed" ? "badge-green" : p.status === "pending" ? "badge-yellow" : "badge-red"}`}>
                    {p.status === "confirmed" ? <Check size={11} /> : p.status === "pending" ? <Clock size={11} /> : <X size={11} />}
                  </span>
                </div>
              </div>
            )) : (
              <p className="text-sm py-4 text-center" style={{ color: "var(--text-tertiary)" }}>To&apos;lovlar yo&apos;q</p>
            )}
          </div>
        </div>

        {/* Quick actions */}
        <div className="card !rounded-3xl p-5">
          <h2 className="font-bold text-base mb-3" style={{ color: "var(--text-primary)" }}>Tezkor harakatlar</h2>
          <div className="space-y-0.5">
            {[
              { href: "/admin/keys", label: "Yangi kalit yaratish", desc: "Foydalanuvchiga kirish kaliti berish", dot: "#2563eb" },
              { href: "/admin/users", label: "Foydalanuvchilar", desc: "Bloklash, sessiyalar, kalit berish", dot: "#0ea5e9" },
              { href: "/admin/courses", label: "Kurs → Modul → Dars", desc: "Kontent boshqaruvi", dot: "#10b981" },
              { href: "/admin/materials", label: "PDF material qo'shish", desc: "Elektron darsliklar", dot: "#f59e0b" },
              { href: "/admin/questions", label: "Test savol qo'shish", desc: "Savollar banki", dot: "#06b6d4" },
              { href: "/admin/payments", label: "To'lovlarni tasdiqlash", desc: "Kutilayotgan to'lovlar", dot: "#ef4444" },
              { href: "/admin/settings", label: "Sozlamalar", desc: "Narxlar, simulyator, platforma", dot: "#6b7280" },
            ].map(l => (
              <Link key={l.href} href={l.href}
                className="flex items-center justify-between px-3 py-2 rounded-2xl transition-all duration-300 hover:bg-[var(--bg-secondary)] active:scale-[0.98] group">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: l.dot }} />
                  <div>
                    <div className="font-medium text-sm" style={{ color: "var(--text-primary)" }}>{l.label}</div>
                    <div className="text-xs" style={{ color: "var(--text-tertiary)" }}>{l.desc}</div>
                  </div>
                </div>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: "var(--text-tertiary)" }} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}