import { NextRequest, NextResponse } from "next/server";
import { createClient as createAdminClient } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ ok: false, error: "Kirmagansiz" }, { status: 401 });

    const { data: me } = await supabase.from("profiles").select("role").eq("id", user.id).single();
    if (me?.role !== "admin") return NextResponse.json({ ok: false, error: "Ruxsat yo'q" }, { status: 403 });

    const { userId } = await req.json();
    if (!userId || typeof userId !== "string") {
      return NextResponse.json({ ok: false, error: "userId kerak" }, { status: 400 });
    }
    if (userId === user.id) {
      return NextResponse.json({ ok: false, error: "O'zingizni o'chira olmaysiz" }, { status: 400 });
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) {
      return NextResponse.json({ ok: false, error: "SUPABASE_SERVICE_ROLE_KEY sozlanmagan" }, { status: 500 });
    }
    const admin = createAdminClient(url, key, { auth: { persistSession: false } });

    const { data: target } = await admin.from("profiles").select("role").eq("id", userId).single();
    if (target?.role === "admin") {
      return NextResponse.json({ ok: false, error: "Adminni o'chirib bo'lmaydi" }, { status: 403 });
    }

    const { error } = await admin.auth.admin.deleteUser(userId);
    if (error) {
      console.error("deleteUser error:", error);
      return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
    }

    await admin.from("profiles").delete().eq("id", userId);

    return NextResponse.json({ ok: true });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Server xatosi";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}