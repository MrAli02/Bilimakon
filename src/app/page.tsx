import Link from "next/link";
import Image from "next/image";
import {
  Play, Zap, FileText, TrendingUp, ArrowRight,
  CheckCircle2, Rocket, User, GraduationCap, BarChart3, Star,
} from "lucide-react";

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
            <Link href="/login" className="nav-pill nav-pill-active hover:brightness-110 inline-flex items-center gap-2">
              Kirish <User size={14} />
            </Link>
          </div>
          <div className="md:hidden flex items-center justify-center gap-1 mt-2 pt-2 border-t" style={{ borderColor: "rgba(148,163,255,0.18)" }}>
            {NAV.map(item => (
              <Link
                key={item.label}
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
          <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-[#050d24] via-[#050d24]/75 md:via-[#050d24]/45 to-transparent" />

          <div className="relative max-w-6xl mx-auto w-full px-4 sm:px-6 pt-36 md:pt-32 pb-10 flex-1 flex flex-col justify-center">
            <div className="max-w-2xl">
              <span
                className="animate-slide-up inline-block text-xs sm:text-[13px] font-medium mb-5 px-4 py-1.5 rounded-full"
                style={{ color: "#dbe7ff", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.16)" }}
              >
                Bilim Akademiyasi · Sun&apos;iy intellekt va axborot texnologiyalari
              </span>
              <h1
                className="animate-slide-up delay-1 font-extrabold text-white leading-[1.05]"
                style={{ fontSize: "clamp(2.4rem, 5.2vw + 0.5rem, 4.4rem)" }}
              >
                Bilim oling, rivojlaning,{" "}
                <span style={{ color: "#22d3ee" }}>maqsadga erishing!</span>
              </h1>
              <p className="animate-slide-up delay-2 mt-5 text-base sm:text-lg leading-relaxed max-w-xl" style={{ color: "#e2e9fb" }}>
                {NAME} — sun&apos;iy intellekt davriga mos yagona ta&apos;lim platformasi.
                Video darslar, attestatsiya sinovlariga tayyorgarlik va shaxsiy rivojlanish imkoniyatlari bir joyda!
              </p>
              <div className="animate-slide-up delay-3 mt-7 flex flex-wrap gap-3">
                <Link href="/register" className="btn-primary !px-7 !py-3.5 !text-[15px] !rounded-full">
                  <Rocket size={17} /> Ro&apos;yxatdan o&apos;tish <ArrowRight size={17} />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-[15px] font-semibold text-white transition-all hover:bg-white/15"
                  style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.3)" }}
                >
                  <Play size={15} fill="#fff" /> Kirish
                </Link>
              </div>
            </div>

            {/* Imkoniyatlar paneli */}
            <div
              className="animate-slide-up delay-4 mt-12 md:mt-16 rounded-3xl overflow-hidden grid sm:grid-cols-2 lg:grid-cols-4"
              style={{ background: "rgba(255,255,255,0.97)", boxShadow: "0 24px 60px rgba(0,0,0,0.35)" }}
            >
              {[
                { icon: Play, title: "Video darslar", desc: "Zamonaviy va tushunarli darslar", solid: false },
                { icon: Zap, title: "Attestatsiya ehtimoliy", desc: "Imtihonga to'liq tayyorlanish", solid: true },
                { icon: FileText, title: "PDF materiallar", desc: "Yuklab olish va foydalanish", solid: false },
                { icon: TrendingUp, title: "Shaxsiy progress", desc: "O'zingizning natijangizni kuzating", solid: false },
              ].map((f, i) => (
                <div
                  key={f.title}
                  className={`flex items-start gap-4 p-5 sm:p-6 ${i > 0 ? "lg:border-l" : ""} ${i > 0 ? "border-t lg:border-t-0" : ""} ${i === 1 ? "sm:border-t-0 sm:border-l" : ""}`}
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
      <section className="px-4 sm:px-6 pb-16 pt-16 sm:pt-20">
        <div
          className="hero-navy max-w-6xl mx-auto rounded-[28px] p-6 sm:p-10 lg:p-12 grid lg:grid-cols-[auto_1fr_1fr_auto] gap-8 items-center"
          style={{ boxShadow: "0 30px 70px rgba(5,13,36,0.35)" }}
        >
          <GraduationCap size={72} color="#93c5fd" strokeWidth={1.3} className="hidden lg:block" />
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">Attestatsiyaga ishonch bilan kiring</h2>
            <p className="mt-4 text-base leading-relaxed" style={{ color: "#c7d2ee" }}>
              Bilimlaringizni sinab ko&apos;ring, imtihonga tayyorlaning va muvaffaqiyatga erishing!
            </p>
            <Link
              href="/register"
              className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold bg-white transition-all hover:-translate-y-0.5"
              style={{ color: "#0a1a45" }}
            >
              Testni boshlash <ArrowRight size={16} />
            </Link>
          </div>
          <div className="panel-glass rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs" style={{ color: "#aab6d6" }}>
              <span className="inline-flex items-center gap-2"><BarChart3 size={14} color="#60a5fa" /> Ta&apos;lim testi</span>
              <Link href="/tests" className="inline-flex items-center gap-1 hover:text-white">Barchasini ko&apos;rish <ArrowRight size={12} /></Link>
            </div>
            <p className="mt-3 text-base font-bold text-white">1. Informatika fani nima?</p>
            <div className="mt-3 space-y-2">
              {[
                { t: "A) Matematika fani", ok: false },
                { t: "B) Axborot texnologiyalari fani", ok: true },
                { t: "C) Kimyo fani", ok: false },
              ].map(o => (
                <div
                  key={o.t}
                  className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-white"
                  style={o.ok
                    ? { background: "rgba(16,185,129,0.18)", border: "1px solid rgba(52,211,153,0.8)" }
                    : { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.16)" }}
                >
                  {o.t}
                  {o.ok && <CheckCircle2 size={18} style={{ color: "#34d399" }} />}
                </div>
              ))}
            </div>
          </div>
          <GraduationCap size={96} color="#60a5fa" strokeWidth={1.2} className="hidden lg:block" />
        </div>
      </section>

      {/* CHAQIRIQ */}
      <section className="px-4 sm:px-6 pb-16">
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