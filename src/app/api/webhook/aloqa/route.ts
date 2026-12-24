import { NextRequest, NextResponse } from "next/server";

async function tg(method: string, body: object) {
  const res = await fetch(`https://api.telegram.org/bot${process.env.ALOQA_BOT_TOKEN}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!data.ok) console.error("Aloqa:", method, data.description);
  return data;
}

export async function POST(req: NextRequest) {
  const secret = process.env.ALOQA_WEBHOOK_SECRET;
  if (!secret || req.headers.get("x-telegram-bot-api-secret-token") !== secret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const update = await req.json();
  const adminId = process.env.ALOQA_ADMIN_ID;

  // Tugma bosilganda
  const cb = update.callback_query;
  if (cb) {
    let text = "";
    if (String(cb.from.id) === adminId && cb.data?.startsWith("del:")) {
      const [, userId, messageId] = cb.data.split(":");
      const r = await tg("deleteMessage", { chat_id: userId, message_id: Number(messageId) });
      text = r.ok ? "🗑 O'chirildi" : "O'chirib bo'lmadi";
    }
    await tg("answerCallbackQuery", { callback_query_id: cb.id, text });
    return NextResponse.json({ ok: true });
  }

  const msg = update.message;
  if (!msg || msg.chat.type !== "private") return NextResponse.json({ ok: true });

  const chatId = String(msg.chat.id);
  const say = (text: string, reply_markup?: object) =>
    tg("sendMessage", { chat_id: chatId, text, reply_markup });

  if (msg.text === "/id") {
    await say(`Sizning ID: ${chatId}`);
  } else if (msg.text?.startsWith("/start")) {
    await say("Assalomu alaykum! Savolingizni yozing, admin javob beradi.");
  } else if (chatId === adminId) {
    const button = msg.reply_to_message?.reply_markup?.inline_keyboard?.[0]?.[0];
    const userId = button?.callback_data;
    if (!userId || userId.startsWith("del:")) {
      await say("Javob berish uchun foydalanuvchi xabariga Reply qiling.");
    } else {
      const r = await tg("copyMessage", { chat_id: userId, from_chat_id: chatId, message_id: msg.message_id });
      if (r.ok) {
        await say(`✅ Yuborildi: ${button.text}`, {
          inline_keyboard: [[{ text: "🗑 O'chirish", callback_data: `del:${userId}:${r.result.message_id}` }]],
        });
      } else {
        await say(`❌ Yuborilmadi: ${button.text}`);
      }
    }
  } else {
    const name = [msg.from.first_name, msg.from.last_name, msg.from.username && `@${msg.from.username}`]
      .filter(Boolean).join(" ");
    const r = await tg("copyMessage", {
      chat_id: adminId,
      from_chat_id: chatId,
      message_id: msg.message_id,
      reply_markup: { inline_keyboard: [[{ text: `👤 ${name}`, callback_data: chatId }]] },
    });
    await say(r.ok ? "Xabaringiz adminga yuborildi ✅" : "Xabar yuborilmadi, keyinroq urinib ko'ring.");
  }

  return NextResponse.json({ ok: true });
}