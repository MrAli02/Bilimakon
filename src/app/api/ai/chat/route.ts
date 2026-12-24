import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const SYSTEM = `Siz InfoMakon platformasining AI Mentorisiz.
Faqat Informatika fani va o'qituvchi attestatsiyasining informatika mavzulari bo'yicha javob bering.
Boshqa fan so'ralsa: "Men faqat Informatika fani bo'yicha yordam bera olaman." deb javob bering.
Har doim o'zbek tilida, qisqa va aniq javob bering. Markdown belgilarini (**, ##, *) ishlatma, oddiy matn yoz. Ro'yxat uchun • belgisidan foydalan.`;

type ChatMessage = { role: "user" | "assistant" | "system"; content: string };

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { data: profile } = await supabase.from("profiles")
      .select("role, is_blocked, access_key_id").eq("id", user.id).single();
    if (profile?.is_blocked || (profile?.role !== "admin" && !profile?.access_key_id)) {
      return NextResponse.json({ error: "Ruxsat yo'q" }, { status: 403 });
    }

    const { messages } = (await req.json()) as { messages: ChatMessage[] };
    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "Invalid messages" }, { status: 400 });
    }

    const res = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY! },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM }] },
          contents: messages.filter((m) => m.role !== "system").slice(-10).map((m) => ({
            role: m.role === "assistant" ? "model" : "user",
            parts: [{ text: String(m.content).slice(0, 4000) }],
          })),
        }),
      },
    );

    if (!res.ok) {
      console.error("Gemini:", res.status, await res.text());
      return NextResponse.json({ error: "AI xatolik" }, { status: 500 });
    }

    const data = await res.json();
    const content = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "Javob olib bo'lmadi.";
    return NextResponse.json({ content });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server xatosi" }, { status: 500 });
  }
}