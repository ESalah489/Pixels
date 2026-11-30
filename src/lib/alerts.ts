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

  let formattedText = `${severityEmoji} *[PIXELS SYSTEM ALERT]*\n`;
  formattedText += `*Title:* ${payload.title}\n`;
  formattedText += `*Severity:* ${payload.severity ?? "HIGH"}\n`;
  formattedText += `*Environment:* \`${env}\`\n`;
  formattedText += `*Time:* \`${timeString}\`\n\n`;
  formattedText += `*Message:*\n\`\`\`\n${payload.message.slice(0, 1000)}\n\`\`\``;

  if (payload.context && Object.keys(payload.context).length > 0) {
    try {
      const contextString = JSON.stringify(payload.context, null, 2).slice(
        0,
        500
      );
      formattedText += `\n\n*Context:*\n\`\`\`json\n${contextString}\n\`\`\``;
    } catch {
      // Ignore serialization issues
    }
  }

  try {
    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: formattedText,
        parse_mode: "Markdown",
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

  let text = `*[NEW CLIENT LEAD // PIXELS TECH]*\n\n`;
  text += `*Ref:* \`${lead.referenceCode}\`\n`;
  text += `*Name:* ${lead.name}\n`;
  text += `*Email:* ${lead.email}\n`;
  text += `*Phone:* \`${lead.phone}\`\n`;
  if (lead.company) text += `*Company:* ${lead.company}\n`;
  text += `*Service:* ${lead.scope}\n`;
  text += `*Budget:* ${lead.budget}\n\n`;
  text += `*Brief / Message:*\n\`\`\`\n${lead.message}\n\`\`\`\n\n`;
  text += `*Timestamp:* \`${new Date().toISOString()}\``;

  try {
    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "Markdown",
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
