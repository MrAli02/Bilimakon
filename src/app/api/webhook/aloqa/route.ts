import { NextRequest, NextResponse } from "next/server";

async function tg(method: string, body: object) {
  const res = await fetch(`https://api.telegram.org/bot${process.env.ALOQA_BOT_TOKEN}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) console.error("Aloqa:", method, await res.text());
  return res.ok;
}

export async function POST(req: NextRequest) {
  const secret = process.env.ALOQA_WEBHOOK_SECRET;
  if (!secret || req.headers.get("x-telegram-bot-api-secret-token") !== secret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const msg = (await req.json()).message;
  if (!msg || msg.chat.type !== "private") return NextResponse.json({ ok: true });

  const chatId = String(msg.chat.id);
  const adminId = process.env.ALOQA_ADMIN_ID;
  const say = (text: string) => tg("sendMessage", { chat_id: chatId, text });

  if (msg.text === "/id") {
    await say(`Sizning ID: ${chatId}`);
  } else if (msg.text?.startsWith("/start")) {
    await say("Assalomu alaykum! Savolingizni yozing, admin javob beradi.");
  } else if (chatId === adminId) {
    const userId = msg.reply_to_message?.reply_markup?.inline_keyboard?.[0]?.[0]?.callback_data;
    if (!userId) {
      await say("Javob berish uchun foydalanuvchi xabariga Reply qiling.");
    } else {
      const ok = await tg("copyMessage", { chat_id: userId, from_chat_id: chatId, message_id: msg.message_id });
      await say(ok ? "✅ Yuborildi" : "❌ Yuborilmadi");
    }
  } else {
        const name = [msg.from.first_name, msg.from.last_name, msg.from.username && `@${msg.from.username}`].filter(Boolean).join(" ");
    const ok = await tg("copyMessage", {
      chat_id: adminId,
      from_chat_id: chatId,
      message_id: msg.message_id,
      reply_markup: { inline_keyboard: [[{ text: `👤 ${name}`, callback_data: chatId }]] },
    });
    await say(ok ? "Xabaringiz adminga yuborildi ✅" : "Xabar yuborilmadi, keyinroq urinib ko'ring.");
  }

  return NextResponse.json({ ok: true });
}