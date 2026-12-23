import { createClient, createAdminClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const auth = await createClient();
  const { data: { user } } = await auth.auth.getUser();
  if (!user) return NextResponse.json({ error: "Kirish talab qilinadi" }, { status: 401 });

  const { data: profile } = await auth.from("profiles").select("role").eq("id", user.id).single();
  if (profile?.role !== "admin") return NextResponse.json({ error: "Ruxsat yo'q" }, { status: 403 });

  const { userId } = await req.json();
  if (!userId) return NextResponse.json({ error: "userId kerak" }, { status: 400 });

  const supabase = await createAdminClient();
  await supabase.from("simulator_attempts").delete().eq("user_id", userId);
  await supabase.from("payments").delete().eq("user_id", userId);

  return NextResponse.json({ ok: true });
}