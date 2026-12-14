import Link from "next/link";
import Image from "next/image";
import {
  Play, Sparkles, FileText, TrendingUp, ArrowRight, Cpu, Code, Brain, ShieldCheck, CheckCircle2,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";

const NAME = "InfoMakon";
const COURSE_ICONS = [Cpu, Code, Brain, ShieldCheck];
const NAV = [
  { label: "Bosh Sahifa", href: "/", active: true },
  { label: "Video Darslar", href: "/courses", active: false },
  { label: "Testlar", href: "/tests", active: false },
];

async function getCourses() {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.from("courses").select("*").limit(12);
    if (error || !data) return [];
    return data.filter((c: any) => c.is_published !== false).slice(0, 4);
  } catch {
    return [];
  }
}

function Logo({ small }: { small?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`${small ? "w-8 h-8 text-sm" : "w-10 h-10"} rounded-xl flex items-center justify-center font-extrabold text-white`}
        style={{ background: "var(--brand-gradient)", boxShadow: "0 6px 18px rgba(var(--brand-rgb),0.45)" }}
      >
        M
      </div>
      <div className="leading-tight">
        <span className="font-bold text-white block" style={{ fontSize: small ? 15 : 18 }}>{NAME}</span>
        {small && <span className="text-[11px]" style={{ color: "#8793b8" }}>Milliy Akademiya</span>}
      </div>
    </div>
  );
}

export default async function HomePage() {
  const courses = await getCourses();

  return (
    <div style={{ background: "#f7f9fd", color: "#0b1220" }}>
      {/* NAVBAR */}
      <header className="fixed top-3 sm:top-4 inset-x-3 sm:inset-x-6 z-50">
        <nav className="glass-nav max-w-6xl mx-auto rounded-2xl px-3 sm:px-4 py-2.5">
          <div className="flex items-center justify-between gap-3">
            <Link href="/" aria-label={NAME}><Logo /></Link>
            <div className="hidden md:flex items-center gap-1.5">
              {NAV.map(item => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-pill ${item.active ? "nav-pill-active" : "text-[#c7d2ee] hover:text-white hover:bg-white/10"}`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <Link href="/login" className="nav-pill nav-pill-active hover:brightness-110">Kirish</Link>
          </div>
          <div className="md:hidden flex items-center justify-center gap-1 mt-2 pt-2 border-t" style={{ borderColor: "rgba(148,163,255,0.18)" }}>
            {NAV.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${item.active ? "nav-pill-active" : "text-[#c7d2ee]"}`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>

            {/* HERO */}
      <section className="hero-navy relative overflow-hidden">
        <div className="relative mx-auto w-full max-w-[1600px] min-h-[min(100dvh,56rem)] flex flex-col">
          <Image
            src="/images/hero-home.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 1600px) 100vw, 1600px"
            className="object-cover object-[72%_center] md:object-right opacity-60 md:opacity-100"
            style={{
              maskImage: "linear-gradient(to right, transparent, #000 14%, #000 90%, transparent)",
              WebkitMaskImage: "linear-gradient(to right, transparent, #000 14%, #000 90%, transparent)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-[#050d24] via-[#050d24]/75 md:via-[#050d24]/55 to-[#050d24]/25" />

          <div className="relative max-w-6xl mx-auto w-full px-4 sm:px-6 pt-36 md:pt-32 pb-10 flex-1 flex flex-col justify-center">
            <div className="max-w-2xl">
              <p className="animate-slide-up text-sm font-medium mb-4" style={{ color: "#8fb4ff" }}>
                Milliy Akademiya · Sun&apos;iy intellekt va axborot texnologiyalari
              </p>
              <h1
                className="animate-slide-up delay-1 font-extrabold text-white leading-[1.05]"
                style={{ fontSize: "clamp(2.4rem, 5.2vw + 0.5rem, 4.4rem)" }}
              >
                Bilim oling, rivojlaning, maqsadga erishing!
              </h1>
              <p className="animate-slide-up delay-2 mt-5 text-base sm:text-lg leading-relaxed max-w-xl" style={{ color: "#c7d2ee" }}>
                {NAME} — sun&apos;iy intellekt davriga mos yagona ta&apos;lim ekotizimi. Video darslar,
                attestatsiya simulyatori va shaxsiy rivojlanish bir makonda.
              </p>
              <div className="animate-slide-up delay-3 mt-7 flex flex-wrap gap-3">
                <Link href="/register" className="btn-primary !px-7 !py-3.5 !text-[15px] !rounded-2xl">
                  Ro&apos;yxatdan o&apos;tish <ArrowRight size={17} />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-2xl text-[15px] font-semibold text-white transition-all hover:bg-white/15"
                  style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.18)" }}
                >
                  Kirish
                </Link>
              </div>
            </div>

            {/* Imkoniyatlar paneli */}
            <div
              className="animate-slide-up delay-4 mt-12 md:mt-16 rounded-3xl overflow-hidden grid sm:grid-cols-2 lg:grid-cols-4"
              style={{ background: "rgba(255,255,255,0.96)", boxShadow: "0 24px 60px rgba(0,0,0,0.35)" }}
            >
              {[
                { icon: Play, title: "Video darslar", desc: "Modulma-modul, o'z tezligingizda" },
                { icon: Sparkles, title: "Attestatsiya ehtimoliy testlari", desc: "", link: true },
                { icon: FileText, title: "PDF materiallar", desc: "Elektron darsliklar bir joyda" },
                { icon: TrendingUp, title: "Shaxsiy progress", desc: "Qayerga yetganingizni ko'ring" },
              ].map((f, i) => (
                <div
                  key={f.title}
                  className={`flex items-start gap-4 p-5 sm:p-6 ${i > 0 ? "lg:border-l" : ""} ${i > 0 ? "border-t lg:border-t-0" : ""} ${i === 1 ? "sm:border-t-0 sm:border-l" : ""}`}
                  style={{ borderColor: "rgba(15,23,42,0.08)" }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={f.link
                      ? { background: "var(--brand-gradient)", color: "#fff", boxShadow: "0 6px 16px rgba(var(--brand-rgb),0.4)" }
                      : { background: "#eef3ff", color: "#2563eb" }}
                  >
                    <f.icon size={19} />
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-[15px] leading-snug" style={{ color: "#0b1220" }}>{f.title}</div>
                    {f.link ? (
                      <Link href="/register" className="inline-flex items-center gap-1 mt-1 text-sm font-semibold" style={{ color: "#2563eb" }}>
                        Simulyatorni boshlash <ArrowRight size={14} />
                      </Link>
                    ) : (
                      <div className="mt-1 text-sm" style={{ color: "#64748b" }}>{f.desc}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* KURSLAR */}
      {courses.length > 0 && (
        <section className="py-20 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: "#0b1220" }}>Yangi Kurslar</h2>
            <p className="mt-2" style={{ color: "#64748b" }}>Axborot texnologiyalari va sun&apos;iy intellekt bo&apos;yicha tizimli o&apos;quv dasturlari</p>
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {courses.map((c: any, i: number) => {
                const Icon = COURSE_ICONS[i % COURSE_ICONS.length];
                const price = Number(c.price);
                const hasPrice = Number.isFinite(price) && price > 0;
                return (
                  <div key={c.id ?? i} className="card p-6 flex flex-col" style={{ borderRadius: 22 }}>
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-white"
                      style={{ background: "var(--brand-gradient)", boxShadow: "0 8px 20px rgba(var(--brand-rgb),0.35)" }}
                    >
                      <Icon size={22} />
                    </div>
                    <h3 className="mt-5 text-lg font-bold leading-snug" style={{ color: "#0b1220" }}>{c.title}</h3>
                    {c.description && (
                      <p className="mt-3 text-sm leading-relaxed line-clamp-3" style={{ color: "#64748b" }}>{c.description}</p>
                    )}
                    <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t" style={{ borderColor: "rgba(15,23,42,0.08)", marginTop: "1.25rem" }}>
                      <span className="font-bold text-[15px]" style={{ color: "#0b1220" }}>
                        {hasPrice ? `${price.toLocaleString("en-US")} UZS` : ""}
                      </span>
                      <Link
                        href="/register"
                        className="px-4 py-2 rounded-xl text-xs font-bold transition-colors hover:bg-blue-50"
                        style={{ color: "#2563eb", border: "1px solid rgba(37,99,235,0.35)" }}
                      >
                        Batafsil
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* TEST BLOKI */}
      <section className="px-4 sm:px-6 pb-20 pt-4">
        <div className="hero-navy max-w-6xl mx-auto rounded-[28px] p-6 sm:p-10 lg:p-14 grid lg:grid-cols-2 gap-10 items-center" style={{ boxShadow: "0 30px 70px rgba(5,13,36,0.35)" }}>
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">Attestatsiyaga ishonch bilan kiring</h2>
            <p className="mt-4 text-base leading-relaxed" style={{ color: "#c7d2ee" }}>
              Standartlar asosida tuzilgan testlar, real vaqt chegarasi, darhol natija tahlili va har bir savol uchun ustoz tushuntirishi.
            </p>
            <Link
              href="/register"
              className="mt-7 inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold bg-white transition-all hover:-translate-y-0.5"
              style={{ color: "#0a1a45" }}
            >
              Testni boshlash <ArrowRight size={16} />
            </Link>
          </div>
          <div className="panel-glass rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between text-xs" style={{ color: "#aab6d6" }}>
              <span>Namuna savol</span><span>Informatika: Attestatsiya</span>
            </div>
            <p className="mt-4 text-lg font-bold text-white">1 bayt necha bitga teng?</p>
            <div className="mt-4 space-y-2.5">
              {[{ t: "4 bit", ok: false }, { t: "8 bit", ok: true }, { t: "16 bit", ok: false }].map(o => (
                <div
                  key={o.t}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-white"
                  style={o.ok
                    ? { background: "rgba(16,185,129,0.22)", border: "1px solid rgba(52,211,153,0.7)" }
                    : { background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.16)" }}
                >
                  {o.t}
                  {o.ok && <CheckCircle2 size={18} style={{ color: "#34d399" }} />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CHAQIRIQ */}
      <section className="px-4 sm:px-6 pb-20">
        <div
          className="max-w-6xl mx-auto rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
          style={{ background: "#fff", border: "1px solid rgba(15,23,42,0.09)", boxShadow: "0 4px 20px rgba(15,23,42,0.04)" }}
        >
          <div>
            <h2 className="text-xl sm:text-2xl font-bold" style={{ color: "#0b1220" }}>Ta&apos;limni bugundan boshlang</h2>
            <p className="mt-1 text-sm" style={{ color: "#64748b" }}>
              Ro&apos;yxatdan o&apos;ting va {NAME} shaxsiy kabinetingizda video darslar hamda testlardan foydalaning.
            </p>
          </div>
          <Link href="/register" className="btn-primary !px-7 !py-3.5 flex-shrink-0">Ro&apos;yxatdan o&apos;tish</Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 px-4 sm:px-6" style={{ background: "#050d24" }}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">
          <Logo small />
          <div className="flex flex-wrap justify-center gap-6">
            {[
              { l: "Bosh Sahifa", h: "/" },
              { l: "Video Darslar", h: "/courses" },
              { l: "Testlar", h: "/tests" },
              { l: "Kirish", h: "/login" },
            ].map(x => (
              <Link key={x.h} href={x.h} className="text-sm transition-colors hover:text-white" style={{ color: "#aab6d6" }}>{x.l}</Link>
            ))}
          </div>
          <p className="text-xs" style={{ color: "#8793b8" }}>
            © {new Date().getFullYear()} {NAME}. Barcha huquqlar himoyalangan.
          </p>
        </div>
      </footer>
    </div>
  );
}