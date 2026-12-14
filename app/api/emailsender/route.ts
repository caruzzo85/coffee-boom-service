import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

function invalid() {
  return NextResponse.json({ ok: false }, { status: 400 });
}

export async function POST(request: Request) {
  const data = await request.json().catch(() => null);
  if (!data || typeof data.name !== 'string') return invalid();
  const name = data.name.trim();
  if (!name || name.length > 32 || /[\r\n]/.test(name)) return invalid();

  let subject: string;
  let text: string;
  if (typeof data.phone === 'string' && data.email === undefined && data.message === undefined) {
    const phone = data.phone.trim();
    if (phone.length > 32 || !/^\+?[0-9 ()-]+$/.test(phone) ||
        !/^\d{7,15}$/.test(phone.replace(/\D/g, ''))) return invalid();
    subject = 'Coffee Boom — замовлення дзвінка';
    text = `Ім’я: ${name}\nТелефон: ${phone}`;
  } else if (typeof data.email === 'string' && typeof data.message === 'string' && data.phone === undefined) {
    const email = data.email.trim();
    const message = data.message.trim();
    if (email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) ||
        !message || message.length > 4000) return invalid();
    subject = 'Coffee Boom — повідомлення з форми контактів';
    text = `Ім’я: ${name}\nЕлектронна пошта: ${email}\n\n${message}`;
  } else {
    return invalid();
  }

  const user = process.env.MY_EMAIL;
  const pass = process.env.MY_PASSWORD;
  if (!user || !pass) return NextResponse.json({ ok: false }, { status: 503 });

  try {
    const transport = nodemailer.createTransport({
      service: 'gmail', auth: { user, pass },
      connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 20000,
    });
    const result = await transport.sendMail({ from: user, to: user, subject, text });
    if (!result.accepted?.length) return NextResponse.json({ ok: false }, { status: 502 });
    return NextResponse.json({ ok: true, message: 'Email sent' });
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
