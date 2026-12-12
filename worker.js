export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/submit' && request.method === 'POST') {
      try {
        const data = await request.json();
        const required = ['name', 'age', 'phone', 'mentor', 'goal'];
        if (required.some((key) => !String(data[key] || '').trim())) {
          return Response.json({ ok: false, error: 'اطلاعات ضروری کامل نیست.' }, { status: 400 });
        }
        const safe = (v) => String(v || '—').replace(/[<>]/g, '').slice(0, 1500);
        const message = [
          '🟦 AIOLEARN | VIP PLAN',
          '🆕 ثبت‌نام جدید',
          '',
          `👤 دانشجو: ${safe(data.name)}`,
          `🎂 سن: ${safe(data.age)}`,
          `📱 شماره تماس: ${safe(data.phone)}`,
          `🧑‍🏫 منتور دعوت‌کننده: ${safe(data.mentor)}`,
          `🎯 هدف: ${safe(data.goal)}`,
          `🛠 مهارت‌ها و تجربه‌ها: ${safe(data.skills)}`,
          `📅 هدف ۶ ماهه: ${safe(data.horizon)}`,
          `⛔ چالش: ${safe(data.challenge)}`,
          `🤝 انتظار از جلسه: ${safe(data.support)}`,
          `📝 توضیحات: ${safe(data.extra)}`
        ].join('\n');
        const tg = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text: message })
        });
        const result = await tg.json();
        if (!tg.ok || !result.ok) return Response.json({ ok: false, error: 'ارسال به تلگرام ناموفق بود.' }, { status: 502 });
        return Response.json({ ok: true });
      } catch (error) {
        return Response.json({ ok: false, error: 'در پردازش اطلاعات خطایی رخ داد.' }, { status: 500 });
      }
    }
    return env.ASSETS.fetch(request);
  }
};
