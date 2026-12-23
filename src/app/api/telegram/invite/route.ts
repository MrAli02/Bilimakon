import { createClient } from "@/lib/supabase/server";
import { createClient as createServiceClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

export async function POST() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Kirish talab qilinadi" }, { status: 401 });

  const { data: profile } = await supabase.from("profiles")
    .select("access_key_id, is_blocked").eq("id", user.id).single();
  if (!profile?.access_key_id || profile.is_blocked) {
    return NextResponse.json({ error: "Faqat platforma a'zolari guruhga qo'shilishi mumkin" }, { status: 403 });
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_GROUP_CHAT_ID;
  if (!botToken || !chatId) {
    return NextResponse.json({ error: "Server sozlamalari to'liq emas" }, { status: 500 });
  }

  const admin = createServiceClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });

  const { error: taken } = await admin.from("telegram_invites").insert({ user_id: user.id });
  if (taken) {
    const { data: old } = await admin.from("telegram_invites")
      .select("link").eq("user_id", user.id).maybeSingle();
    if (old?.link) return NextResponse.json({ ok: true, inviteLink: old.link });
    return NextResponse.json({ error: "Havola yaratilmadi, adminga yozing" }, { status: 500 });
  }

  try {
    const res = await fetch(`https://api.telegram.org/bot${botToken}/createChatInviteLink`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, member_limit: 1, name: (user.email ?? user.id).slice(0, 32) }),
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.description);

    await admin.from("telegram_invites").update({ link: data.result.invite_link }).eq("user_id", user.id);
    return NextResponse.json({ ok: true, inviteLink: data.result.invite_link });
  } catch {
    await admin.from("telegram_invites").delete().eq("user_id", user.id);
    return NextResponse.json({ error: "Havola yaratishda xatolik yuz berdi" }, { status: 500 });
  }
}