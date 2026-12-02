/**
 * Vercel Serverless Function: POST /api/lead
 * Принимает заявки с сайта Лескванта, проверяет согласие по 152-ФЗ
 * и отправляет уведомление в Telegram-бота.
 *
 * Переменные окружения в Vercel (добавить после создания бота):
 * - TELEGRAM_BOT_TOKEN  — токен от @BotFather
 * - TELEGRAM_CHAT_ID    — ID чата или группы (можно несколько через запятую)
 */

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function cleanField(value, maxLen) {
  if (typeof value !== 'string') return '';
  return value.replace(/\r\n/g, '\n').trim().slice(0, maxLen);
}

function formatMoscowTime(date = new Date()) {
  try {
    return new Intl.DateTimeFormat('ru-RU', {
      timeZone: 'Europe/Moscow',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(date);
  } catch {
    return date.toISOString();
  }
}

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

export async function GET() {
  const token = (process.env.TELEGRAM_BOT_TOKEN || '').trim();
  const chatId = (process.env.TELEGRAM_CHAT_ID || '').trim();
  return jsonResponse({
    ok: true,
    service: 'leskvanta-leads',
    telegramConfigured: Boolean(token && chatId)
  });
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch (err) {
    console.error('[api/lead] Invalid JSON body:', err);
    return jsonResponse(
      { ok: false, error: 'Некорректный формат запроса.' },
      400
    );
  }

  // Антиспам honeypot — боты заполняют скрытое поле website
  if (body && typeof body.website === 'string' && body.website.trim() !== '') {
    return jsonResponse({ ok: true, delivered: false, mode: 'filtered' }, 200);
  }

  const name = cleanField(body?.name, 120);
  const phone = cleanField(body?.phone, 60);
  const city = cleanField(body?.city, 120);
  const type = cleanField(body?.type, 160) || 'Не указано';
  const message = cleanField(body?.message, 1500);
  const pageUrl = cleanField(body?.pageUrl, 300);
  const consent = body?.consent === true;
  const marketingConsent = body?.marketingConsent === true;

  if (name.length < 2) {
    return jsonResponse(
      { ok: false, error: 'Укажите, пожалуйста, ваше имя (не короче 2 символов).' },
      400
    );
  }

  if (phone.length < 6) {
    return jsonResponse(
      { ok: false, error: 'Укажите корректный телефон или контакт в мессенджере.' },
      400
    );
  }

  if (!consent) {
    return jsonResponse(
      { ok: false, error: 'Необходимо подтвердить согласие на обработку персональных данных (152-ФЗ).' },
      400
    );
  }

  const leadId = `LK-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const mskTime = formatMoscowTime();

  const token = (process.env.TELEGRAM_BOT_TOKEN || '').trim();
  const rawChatIds = (process.env.TELEGRAM_CHAT_ID || '').trim();
  const chatIds = rawChatIds
    .split(',')
    .map((id) => id.trim())
    .filter(Boolean);

  if (!token || chatIds.length === 0) {
    console.info('[api/lead] Received lead while Telegram env vars are not set:', {
      leadId,
      mskTime,
      type,
      city: city || null,
      consent: true,
      marketingConsent
    });
    return jsonResponse({
      ok: true,
      delivered: false,
      mode: 'pending_telegram_config',
      leadId,
      timestamp: mskTime
    });
  }

  const lines = [
    `<b>Новая заявка с сайта Лескванта</b>  <code>${escapeHtml(leadId)}</code>`,
    '',
    `<b>Имя:</b> ${escapeHtml(name)}`,
    `<b>Контакт:</b> ${escapeHtml(phone)}`,
    city ? `<b>Город / регион:</b> ${escapeHtml(city)}` : null,
    `<b>Направление:</b> ${escapeHtml(type)}`,
    message ? `<b>Комментарий:</b>\n${escapeHtml(message)}` : null,
    '',
    `<b>Время (МСК):</b> ${escapeHtml(mskTime)}`,
    `<b>Согласие ПДн (152-ФЗ):</b> да`,
    `<b>Информ. рассылка (38-ФЗ):</b> ${marketingConsent ? 'да' : 'нет'}`,
    pageUrl ? `<b>Страница:</b> ${escapeHtml(pageUrl)}` : null
  ].filter((line) => line !== null);

  const text = lines.join('\n');
  const endpoint = `https://api.telegram.org/bot${token}/sendMessage`;

  try {
    const results = await Promise.all(
      chatIds.map(async (chatId) => {
        const tgRes = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text,
            parse_mode: 'HTML',
            disable_web_page_preview: true
          })
        });
        const data = await tgRes.json().catch(() => ({}));
        if (!tgRes.ok || !data.ok) {
          throw new Error(`Telegram API error (${tgRes.status}): ${data.description || 'unknown'}`);
        }
        return data;
      })
    );

    console.info('[api/lead] Sent lead to Telegram:', {
      leadId,
      recipients: results.length
    });

    return jsonResponse({
      ok: true,
      delivered: true,
      mode: 'telegram',
      leadId,
      timestamp: mskTime
    });
  } catch (err) {
    console.error('[api/lead] Failed to deliver lead to Telegram:', err);
    return jsonResponse(
      {
        ok: false,
        leadId,
        error: 'Сервер временно не смог передать заявку в мессенджер. Пожалуйста, позвоните нам по телефону +7 (495) 772-07-34 или напишите на info@leskvanta.ru.'
      },
      502
    );
  }
}
