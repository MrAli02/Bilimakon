import Link from "next/link";
import Image from "next/image";
import {
  Play, Zap, FileText, TrendingUp, ArrowRight,
  CheckCircle2, Rocket, User, GraduationCap, BarChart3, Star,
} from "lucide-react";
import MobileMenu from "./MobileMenu";

const NAME = "InfoMakon";
const NAV = [
  { label: "Bosh Sahifa", href: "/", active: true },
  { label: "Video Darslar", href: "/courses", active: false },
  { label: "Testlar", href: "/tests", active: false },
  { label: "Aloqa", href: "#aloqa", active: false },
];

function Logo({ small }: { small?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`${small ? "w-8 h-8 text-xs" : "w-10 h-10 text-sm"} rounded-xl flex items-center justify-center font-extrabold text-white`}
        style={{ background: "var(--brand-gradient)", boxShadow: "0 6px 18px rgba(var(--brand-rgb),0.45)" }}
      >
        IM
      </div>
      <span className="font-bold text-white" style={{ fontSize: small ? 15 : 18 }}>{NAME}</span>
    </div>
  );
}

const FEATURES = [
  { icon: Play, title: "Video darslar", desc: "Zamonaviy va tushunarli darslar", solid: false },
  { icon: Zap, title: "Attestatsiyaga tayyorgarlik", desc: "Imtihonga to'liq tayyorlanish", solid: true },
  { icon: FileText, title: "PDF materiallar", desc: "Yuklab olish va foydalanish", solid: false },
  { icon: TrendingUp, title: "Shaxsiy progress", desc: "O'zingizning natijangizni kuzating", solid: false },
];
export default function HomePage() {
  return (
    <div style={{ background: "#f4f8ff", color: "#0b1220" }}>
      {/* NAVBAR */}
      <header className="fixed top-3 sm:top-4 inset-x-3 sm:inset-x-6 z-50">
        <nav className="glass-nav max-w-6xl mx-auto rounded-2xl px-3 sm:px-4 py-2.5">
          <div className="flex items-center justify-between gap-3">
            <Link href="/" aria-label={NAME}><Logo /></Link>
            <div className="hidden md:flex items-center gap-1.5">
              {NAV.map(item => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`nav-pill ${item.active ? "nav-pill-active" : "text-[#c7d2ee] hover:text-white hover:bg-white/10"}`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <Link href="/login" className="nav-pill nav-pill-active hover:brightness-110 inline-flex items-center gap-2">
                Kirish <User size={14} />
              </Link>
              <MobileMenu items={NAV} />
            </div>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero-navy relative overflow-hidden">
        <div className="relative mx-auto w-full max-w-[1600px] md:min-h-[min(100dvh,56rem)] flex flex-col">
          <Image
            src="/images/hero-home.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 1600px) 100vw, 1600px"
            className="object-cover object-[72%_center] md:object-right"
            style={{
              maskImage: "linear-gradient(to right, transparent, #000 14%, #000 90%, transparent)",
              WebkitMaskImage: "linear-gradient(to right, transparent, #000 14%, #000 90%, transparent)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-[#050d24]/85 md:from-[#050d24] via-[#050d24]/60 md:via-[#050d24]/45 to-[#050d24]/10 md:to-transparent" />

          <div className="relative max-w-6xl mx-auto w-full px-4 sm:px-6 pt-24 md:pt-32 pb-8 md:pb-10 flex-1 flex flex-col justify-center">
            <div className="max-w-2xl">
              <span
                className="animate-slide-up inline-block text-[11px] md:text-[13px] font-medium mb-4 md:mb-5 px-3 md:px-4 py-1.5 rounded-full"
                style={{ color: "#dbe7ff", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.16)" }}
              >
                Bilim Akademiyasi<span className="hidden md:inline"> · Sun&apos;iy intellekt va axborot texnologiyalari</span>
              </span>
              <h1
                className="animate-slide-up delay-1 font-extrabold text-white leading-[1.15] md:leading-[1.05] text-[2rem] md:text-[length:clamp(2.4rem,5.2vw_+_0.5rem,4.4rem)] [text-shadow:0_2px_14px_rgba(5,13,36,0.85)] md:[text-shadow:none]"
              >
                Bilim oling, rivojlaning,{" "}
                <span style={{ color: "#22d3ee" }}>maqsadga erishing!</span>
              </h1>
              <p className="animate-slide-up delay-2 mt-3 md:mt-5 text-[15px] md:text-lg leading-relaxed max-w-xl [text-shadow:0_1px_10px_rgba(5,13,36,0.9)] md:[text-shadow:none]" style={{ color: "#e2e9fb" }}>
                {NAME} — sun&apos;iy intellekt davriga mos yagona ta&apos;lim platformasi.
                Video darslar, attestatsiya sinovlariga tayyorgarlik va shaxsiy rivojlanish imkoniyatlari bir joyda!
              </p>
              <div className="animate-slide-up delay-3 mt-5 md:mt-7 flex flex-col md:flex-row md:flex-wrap gap-3">
                <Link href="/register" className="btn-primary justify-center !px-7 !py-3.5 !text-[15px] !rounded-full">
                  <Rocket size={17} /> Ro&apos;yxatdan o&apos;tish <ArrowRight size={17} />
                </Link>
                <Link
                  href="/login"
                  className="hidden md:inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-[15px] font-semibold text-white transition-all hover:bg-white/15"
                  style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.3)" }}
                >
                  <Play size={15} fill="#fff" /> Kirish
                </Link>
              </div>
            </div>

            {/* Imkoniyatlar paneli: TELEFON (glass kartochkalar) */}
<div className="animate-slide-up delay-4 mt-6 grid grid-cols-2 gap-3 md:hidden">
  {FEATURES.map(f => (
    <div
      key={f.title}
      className="flex flex-col gap-3 rounded-2xl p-4 min-h-[128px] border border-white/25 bg-[#0a1a45]/45 backdrop-blur-xl shadow-[0_10px_28px_rgba(5,13,36,0.25)] transition-transform duration-150 active:scale-[0.97]"
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center"
        style={f.solid
          ? { background: "var(--brand-gradient)", color: "#fff", boxShadow: "0 6px 16px rgba(var(--brand-rgb),0.4)" }
          : { background: "rgba(255,255,255,0.16)", color: "#fff" }}
      >
        <f.icon size={19} />
      </div>
      <div>
        <div className="font-bold text-[14px] leading-snug text-white">{f.title}</div>
        <div className="mt-1 text-xs leading-snug text-[#cfe0ff]">{f.desc}</div>
      </div>
    </div>
  ))}
</div>

{/* Imkoniyatlar paneli: DESKTOP / PLANSHET (eski oq panel) */}
<div
  className="animate-slide-up delay-4 mt-16 rounded-3xl overflow-hidden hidden md:grid md:grid-cols-2 lg:grid-cols-4"
  style={{ background: "rgba(255,255,255,0.97)", boxShadow: "0 24px 60px rgba(0,0,0,0.35)" }}
>
  {FEATURES.map((f, i) => (
    <div
      key={f.title}
      className={`flex flex-row items-start gap-4 p-6 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
      style={{ borderColor: "rgba(15,23,42,0.08)" }}
    >
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
        style={f.solid
          ? { background: "var(--brand-gradient)", color: "#fff", boxShadow: "0 6px 16px rgba(var(--brand-rgb),0.4)" }
          : { background: "#eef3ff", color: "#2563eb" }}
      >
        <f.icon size={19} />
      </div>
      <div className="min-w-0">
        <div className="font-bold text-[15px] leading-snug" style={{ color: "#0b1220" }}>{f.title}</div>
        <div className="mt-1 text-sm" style={{ color: "#64748b" }}>{f.desc}</div>
      </div>
    </div>
  ))}
            </div>
          </div>
        </div>
      </section>

            {/* TEST BLOKI */}
      <section className="px-4 sm:px-6 pb-8 md:pb-16 pt-8 md:pt-20">
        <div
          className="hero-navy max-w-6xl mx-auto rounded-[28px] p-5 md:p-10 lg:p-12 grid lg:grid-cols-2 gap-8 items-center"
          style={{ boxShadow: "0 30px 70px rgba(5,13,36,0.35)" }}
        >
          <div>
            <GraduationCap size={48} color="#93c5fd" strokeWidth={1.3} className="mb-4" />
            <h2 className="text-2xl md:text-4xl font-bold text-white leading-tight">Attestatsiyaga ishonch bilan kiring</h2>
            <p className="mt-4 text-base leading-relaxed" style={{ color: "#c7d2ee" }}>
              Attestatsiya darajasidagi savollar bilan bilimingizni sinang.
            </p>
            <Link
              href="/register"
              className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold bg-white transition-all hover:-translate-y-0.5"
              style={{ color: "#0a1a45" }}
            >
              Testni boshlash <ArrowRight size={16} />
            </Link>
          </div>

          {/* iPhone ko'rinishi */}
          <div
            className="mx-auto w-full max-w-[320px] rounded-[52px] p-[10px]"
            style={{ background: "#05070d", border: "2px solid #4b5563", boxShadow: "0 30px 60px rgba(0,0,0,0.5)" }}
          >
            <div className="rounded-[42px] px-4 pt-3 pb-3" style={{ background: "#0b1a45" }}>
              <div className="mx-auto h-7 w-28 rounded-full bg-black" />

              <div className="mt-6 flex items-center justify-between text-xs" style={{ color: "#aab6d6" }}>
                <span className="inline-flex items-center gap-2"><BarChart3 size={14} color="#60a5fa" /> Namuna savol</span>
                <span>Informatika</span>
              </div>

              <p className="mt-4 text-[15px] font-bold leading-snug text-white">
                192.168.10.75/26 manzili qaysi tarmoqqa tegishli?
              </p>

              <div className="mt-4 space-y-2.5">
                {[
                  { t: "A) 192.168.10.0", ok: false },
                  { t: "B) 192.168.10.64", ok: true },
                  { t: "C) 192.168.10.128", ok: false },
                  { t: "D) 192.168.10.192", ok: false },
                ].map(o => (
                  <div
                    key={o.t}
                    className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium text-white"
                    style={o.ok
                      ? { background: "rgba(16,185,129,0.18)", border: "1px solid rgba(52,211,153,0.8)" }
                      : { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.16)" }}
                  >
                    {o.t}
                    {o.ok && <CheckCircle2 size={18} style={{ color: "#34d399" }} />}
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs leading-relaxed" style={{ color: "#aab6d6" }}>
                💡 /26 tarmog&apos;ida 64 ta manzil bor. 75 soni 64–127 oralig&apos;ida.
              </p>
              <div className="mx-auto mt-6 h-1 w-28 rounded-full bg-white/70" />
            </div>
          </div>
        </div>
      </section>
      
      {/* CHAQIRIQ */}
      <section className="px-4 sm:px-6 pb-8 md:pb-16">
        <div
          className="max-w-6xl mx-auto rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
          style={{ background: "#fff", border: "1px solid rgba(15,23,42,0.07)", boxShadow: "0 4px 20px rgba(15,23,42,0.05)" }}
        >
          <div className="flex items-center gap-4">
            <Star size={44} fill="#f59e0b" color="#f59e0b" className="flex-shrink-0" />
            <div>
              <h2 className="text-xl sm:text-2xl font-bold" style={{ color: "#0a1a45" }}>Ta&apos;limni bugundan boshlang</h2>
              <p className="mt-1 text-sm" style={{ color: "#334155" }}>
                Kelajagingiz uchun eng yaxshi investitsiya — bilim!
              </p>
            </div>
          </div>
          <Link href="/register" className="btn-primary !px-8 !py-3.5 !rounded-full flex-shrink-0">
            Ro&apos;yxatdan o&apos;tish <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="aloqa" className="py-10 px-4 sm:px-6" style={{ background: "#050d24" }}>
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