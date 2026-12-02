/**
 * PIXELS Incident Alert Service
 * Dispatches real-time critical error notifications to Telegram Bot
 */

export interface IncidentAlertPayload {
  readonly title: string;
  readonly severity?: "CRITICAL" | "HIGH" | "WARNING" | "INFO";
  readonly message: string;
  readonly context?: Readonly<Record<string, unknown>>;
  readonly timestamp?: string;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function sendTelegramAlert(
  payload: IncidentAlertPayload
): Promise<boolean> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    return false;
  }

  const severityEmoji =
    payload.severity === "CRITICAL"
      ? "🔴"
      : payload.severity === "HIGH"
        ? "🟠"
        : payload.severity === "WARNING"
          ? "🟡"
          : "ℹ️";

  const timeString = payload.timestamp ?? new Date().toISOString();
  const env = process.env.NODE_ENV ?? "development";

  let html = `${severityEmoji} <b>[PIXELS SYSTEM ALERT]</b>\n`;
  html += `<b>Title:</b> ${escapeHtml(payload.title)}\n`;
  html += `<b>Severity:</b> ${payload.severity ?? "HIGH"}\n`;
  html += `<b>Environment:</b> <code>${escapeHtml(env)}</code>\n`;
  html += `<b>Time:</b> <code>${escapeHtml(timeString)}</code>\n\n`;
  html += `<b>Message:</b>\n<pre>${escapeHtml(payload.message.slice(0, 1000))}</pre>`;

  if (payload.context && Object.keys(payload.context).length > 0) {
    try {
      const contextString = JSON.stringify(payload.context, null, 2).slice(
        0,
        500
      );
      html += `\n\n<b>Context:</b>\n<pre>${escapeHtml(contextString)}</pre>`;
    } catch {
      // Ignore serialization issues
    }
  }

  try {
    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(5000),
      body: JSON.stringify({
        chat_id: chatId,
        text: html,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });
    return res.ok;
  } catch (err) {
    console.error("[Alerts] Failed to dispatch Telegram alert:", err);
    return false;
  }
}

/**
 * Dispatches a formatted new client lead to Telegram Bot
 */
export async function sendContactLeadAlert(lead: {
  name: string;
  email: string;
  phone: string;
  company?: string;
  scope: string;
  budget: string;
  message: string;
  referenceCode: string;
}): Promise<boolean> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    console.warn("[Alerts] Telegram credentials not configured.");
    return false;
  }

  let html = `🚀 <b>[NEW CLIENT LEAD // PIXELS TECH]</b>\n\n`;
  html += `📋 <b>Ref:</b> <code>${escapeHtml(lead.referenceCode)}</code>\n`;
  html += `👤 <b>Name:</b> ${escapeHtml(lead.name)}\n`;
  html += `📧 <b>Email:</b> ${escapeHtml(lead.email)}\n`;
  html += `📞 <b>Phone:</b> <code>${escapeHtml(lead.phone)}</code>\n`;
  if (lead.company) html += `🏢 <b>Company:</b> ${escapeHtml(lead.company)}\n`;
  html += `🎯 <b>Service:</b> <code>${escapeHtml(lead.scope)}</code>\n`;
  html += `💰 <b>Budget:</b> ${escapeHtml(lead.budget)}\n\n`;
  html += `📝 <b>Brief / Message:</b>\n<pre>${escapeHtml(lead.message)}</pre>\n\n`;
  html += `⏰ <b>Timestamp:</b> <code>${new Date().toISOString()}</code>`;

  try {
    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(5000),
      body: JSON.stringify({
        chat_id: chatId,
        text: html,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });
    return res.ok;
  } catch (err) {
    console.error("[Alerts] Failed to send contact lead to Telegram:", err);
    return false;
  }
}

/**
 * Dispatches an incident alert to configured Telegram channel
 */
export async function dispatchAlert(
  payload: IncidentAlertPayload
): Promise<void> {
  await sendTelegramAlert(payload);
}
