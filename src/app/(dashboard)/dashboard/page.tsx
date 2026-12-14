import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { BookOpen, ClipboardList, ChevronRight, Play, Flame, Check, Bot } from "lucide-react";
import TelegramJoinCard from "@/components/TelegramJoinCard";

const GRADIENT = "var(--brand-gradient)";
const BRAND = "var(--brand)";
const TZ_MS = 5 * 60 * 60 * 1000; // Toshkent: UTC+5
const DAY_MS = 24 * 60 * 60 * 1000;
const WEEK = ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"];

const dayKey = (d: Date) => new Date(d.getTime() + TZ_MS).toISOString().slice(0, 10);

function Ring({ pct }: { pct: number }) {
  const c = 2 * Math.PI * 40;
  return (
    <svg width="104" height="104" viewBox="0 0 96 96" aria-hidden="true">
      <circle cx="48" cy="48" r="40" fill="none" stroke="var(--bg-tertiary)" strokeWidth="9" />
      <circle
        cx="48" cy="48" r="40" fill="none" stroke="var(--brand)" strokeWidth="9" strokeLinecap="round"
        strokeDasharray={`${(Math.min(100, pct) / 100) * c} ${c}`} transform="rotate(-90 48 48)"
      />
      <text x="48" y="55" textAnchor="middle" fontSize="21" fontWeight="700" fill="var(--text-primary)">{pct}%</text>
    </svg>
  );
}

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles").select("full_name, email, access_key_id").eq("id", user.id).single();

  const [{ data: enrollments }, { data: progress }, { data: attempts }] = await Promise.all([
    supabase.from("enrollments").select("course_id, progress_percentage, courses(title)").eq("user_id", user.id),
    supabase.from("lesson_progress").select("id, completed_at").eq("user_id", user.id).eq("is_completed", true),
    supabase.from("quiz_attempts").select("score, total_questions, passed, finished_at")
      .eq("user_id", user.id).order("finished_at", { ascending: false }).limit(3),
  ]);

  const now = new Date();
  const hour = new Date(now.getTime() + TZ_MS).getUTCHours();
  const greeting = hour < 12 ? "Xayrli tong" : hour < 18 ? "Xayrli kun" : "Xayrli kech";

  const doneDays = new Map<string, number>();
  for (const p of progress ?? []) {
    if (!p.completed_at) continue;
    const k = dayKey(new Date(p.completed_at));
    doneDays.set(k, (doneDays.get(k) ?? 0) + 1);
  }
  let streak = 0;
  let cursor = new Date(now);
  if (!doneDays.has(dayKey(cursor))) cursor = new Date(cursor.getTime() - DAY_MS);
  while (doneDays.has(dayKey(cursor))) {
    streak++;
    cursor = new Date(cursor.getTime() - DAY_MS);
  }
  const wd = (new Date(now.getTime() + TZ_MS).getUTCDay() + 6) % 7;
  const week = WEEK.map((label, i) => {
    const k = dayKey(new Date(now.getTime() + (i - wd) * DAY_MS));
    return { label, count: doneDays.get(k) ?? 0, today: i === wd };
  });
  const maxCount = Math.max(1, ...week.map(w => w.count));

  const list: any[] = enrollments ?? [];
  const avg = list.length
    ? Math.round(list.reduce((s, e) => s + (e.progress_percentage ?? 0), 0) / list.length)
    : 0;
  const nextCourse = list.find(e => (e.progress_percentage ?? 0) < 100) ?? list[0];
  const continueHref = nextCourse ? `/courses/${nextCourse.course_id}` : "/courses";

  const stats = [
    { label: "Tugatilgan darslar", value: progress?.length ?? 0 },
    { label: "Test urinishlari", value: attempts?.length ?? 0 },
    { label: "Ketma-ket o'qish", value: `${streak} kun` },
  ];

  return (
    <div className="animate-fade-in">
      {/* Salomlashuv banneri */}
      <div className="hero-navy relative overflow-hidden rounded-3xl" style={{ boxShadow: "0 20px 50px rgba(5,13,36,0.25)" }}>
        <Image
          src="/images/auth-bg.webp"
          alt=""
          fill
          priority
          sizes="(max-width: 1200px) 100vw, 1152px"
          className="object-cover object-right opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050d24] via-[#050d24]/70 to-transparent" />
        <div className="relative p-6 sm:p-9 max-w-xl">
          <p className="text-sm font-medium" style={{ color: "#8fb4ff" }}>{greeting},</p>
          <h1 className="mt-1 text-3xl sm:text-4xl font-bold text-white">{profile?.full_name ?? "do'stim"}</h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed" style={{ color: "#c7d2ee" }}>
            Bugungi kichik qadam ertangi katta natijadir. O&apos;qishni davom ettiring.
          </p>
          <Link href={continueHref} className="btn-primary mt-6 !px-6 !py-3 !rounded-2xl !text-[15px]">
            <Play size={16} /> {nextCourse ? "O'rganishni davom ettirish" : "Kurslarni ko'rish"}
          </Link>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] items-start">
        <div className="space-y-6 min-w-0">
          {/* Progress va statistika */}
          <div className="card p-5 sm:p-6 flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-4">
              <Ring pct={avg} />
              <div>
                <div className="font-bold text-sm" style={{ color: "var(--text-primary)" }}>Umumiy progress</div>
                <div className="text-xs" style={{ color: "var(--text-tertiary)" }}>kurslar bo&apos;yicha o&apos;rtacha</div>
              </div>
            </div>
            <div className="hidden sm:block self-stretch w-px" style={{ background: "var(--border)" }} />
            <div className="grid grid-cols-3 gap-4 flex-1 min-w-[260px]">
              {stats.map(s => (
                <div key={s.label}>
                  <div className="text-2xl font-bold leading-tight" style={{ color: "var(--text-primary)" }}>{s.value}</div>
                  <div className="text-xs" style={{ color: "var(--text-tertiary)" }}>{s.label}</div>
                </div>
              ))}
            </div>
            <div className="w-full">
              <div className="text-sm font-bold mb-2" style={{ color: "var(--text-primary)" }}>Haftalik faollik</div>
              <div className="flex items-end gap-1.5 h-16">
                {week.map(w => (
                  <div key={w.label} className="flex-1 rounded-t-md"
                    style={{
                      height: w.count > 0 ? `${Math.max(25, (w.count / maxCount) * 100)}%` : "8%",
                      background: w.count > 0 ? BRAND : "var(--bg-tertiary)",
                    }} />
                ))}
              </div>
              <div className="flex justify-between mt-1.5 text-[11px]" style={{ color: "var(--text-tertiary)" }}>
                {week.map(w => <span key={w.label} style={w.today ? { color: BRAND, fontWeight: 700 } : undefined}>{w.label}</span>)}
              </div>
            </div>
          </div>

          {/* Kurslar */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-bold text-lg" style={{ color: "var(--text-primary)" }}>Mening kurslarim</h2>
              <Link href="/courses" className="text-sm font-semibold flex items-center gap-1" style={{ color: BRAND }}>
                Barchasi <ChevronRight size={14} />
              </Link>
            </div>
            {list.length > 0 ? (
              <div className="space-y-3">
                {list.slice(0, 3).map(e => {
                  const p = e.progress_percentage ?? 0;
                  return (
                    <Link key={e.course_id} href={`/courses/${e.course_id}`} className="card p-4 sm:p-5 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-white" style={{ background: GRADIENT }}>
                        <BookOpen size={21} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm sm:text-base truncate mb-2" style={{ color: "var(--text-primary)" }}>
                          {e.courses?.title}
                        </div>
                        <div className="progress-bar"><div className="progress-fill" style={{ width: `${p}%` }} /></div>
                      </div>
                      <span className="text-sm font-bold flex-shrink-0" style={{ color: BRAND }}>{p}%</span>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="card p-8 text-center">
                <BookOpen size={28} className="mx-auto mb-3" style={{ color: "var(--text-tertiary)" }} />
                <p className="text-sm mb-3" style={{ color: "var(--text-secondary)" }}>Hali kurs yo&apos;q</p>
                <Link href="/courses" className="btn-primary text-sm">Kurslarni ko&apos;rish</Link>
              </div>
            )}
          </div>

          {/* Testlar va AI mentor */}
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-lg" style={{ color: "var(--text-primary)" }}>So&apos;nggi testlar</h2>
                <Link href="/tests" className="text-sm font-semibold" style={{ color: BRAND }}>Testlar</Link>
              </div>
              {attempts && attempts.length > 0 ? (
                <div className="space-y-2">
                  {attempts.map((a: any, i: number) => {
                    const pct = a.total_questions ? Math.round((a.score / a.total_questions) * 100) : 0;
                    return (
                      <div key={i} className="flex items-center justify-between p-3 rounded-xl" style={{ background: "var(--bg-secondary)" }}>
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${a.passed ? "bg-green-500/15 text-green-600" : "bg-red-500/15 text-red-500"}`}>
                            <Check size={15} />
                          </div>
                          <div>
                            <div className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{a.score}/{a.total_questions} to&apos;g&apos;ri</div>
                            <div className="text-xs" style={{ color: "var(--text-tertiary)" }}>
                              {a.finished_at ? new Date(a.finished_at).toLocaleDateString("uz-UZ") : ""}
                            </div>
                          </div>
                        </div>
                        <span className={`badge ${a.passed ? "badge-green" : "badge-red"}`}>{pct}%</span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                                <div className="text-center py-4">
                  <ClipboardList size={26} className="mx-auto mb-2" style={{ color: "var(--text-tertiary)" }} />
                  <p className="text-sm mb-3" style={{ color: "var(--text-secondary)" }}>Hali test topshirilmagan</p>
                  <Link href="/tests" className="btn-primary text-sm">Testlarga o&apos;tish</Link>
                </div>
              )}
            </div>

            <div className="hero-navy rounded-2xl p-5 text-white" style={{ boxShadow: "0 16px 40px rgba(5,13,36,0.25)" }}>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: "rgba(56,189,248,0.2)", color: "#7dd3fc" }}>
                  <Bot size={21} />
                </div>
                <h2 className="font-bold text-lg">AI mentor</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: "#c7d2ee" }}>
                Darsda tushunmagan joyingiz bo&apos;lsa, savol bering. Mentor tushuntirib beradi.
              </p>
              <Link href="/ai-mentor" className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-white" style={{ color: "#0a1a45" }}>
                Savol berish <ChevronRight size={15} />
              </Link>
            </div>
          </div>
        </div>

        {/* O'ng ustun */}
        <aside className="space-y-6 min-w-0">
          <div className="rounded-2xl p-5 text-white" style={{ background: GRADIENT, boxShadow: "0 16px 40px rgba(var(--brand-rgb),0.35)" }}>
            <div className="text-[11px] font-bold tracking-[0.12em]" style={{ color: "#bae6fd" }}>
              ATTESTATSIYA SIMULYATORI
            </div>
            <div className="mt-2 text-lg font-bold leading-snug">
              Haqiqiy imtihon tartibida mashq qiling
            </div>
            <Link href="/tests/simulator"
              className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold bg-white"
              style={{ color: "#0a1a45" }}>
              <ClipboardList size={15} /> Simulyatorni boshlash
            </Link>
          </div>

          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-lg" style={{ color: "var(--text-primary)" }}>O&apos;qish seriyasi</h2>
              <span className="inline-flex items-center gap-1 text-sm font-bold text-orange-500">
                <Flame size={16} /> {streak} kun
              </span>
            </div>
            <div className="flex justify-between gap-1">
              {week.map(w => (
                <div key={w.label} className="flex flex-col items-center gap-1.5">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-white"
                    style={{ background: w.count > 0 ? GRADIENT : "var(--bg-tertiary)" }}>
                    {w.count > 0 && <Check size={15} />}
                  </div>
                  <span className="text-[11px]" style={{ color: w.today ? BRAND : "var(--text-tertiary)", fontWeight: w.today ? 700 : 400 }}>
                    {w.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {profile?.access_key_id && <TelegramJoinCard />}
        </aside>
      </div>
    </div>
  );
}