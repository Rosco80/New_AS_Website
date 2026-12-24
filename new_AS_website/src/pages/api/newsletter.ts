import type { APIRoute } from 'astro';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// "Autoflow - Kit & Newsletter Capture" in n8n. It answers { ok: true } only after the
// contact is saved, so anything else (wrong workflow, n8n down) is reported as a failure.
const DEFAULT_N8N_WEBHOOK_URL = 'https://n8n.soryletech.tech/webhook/kit-lead';

const clean = (value: unknown, max = 500): string | undefined => {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim().slice(0, max);
  return trimmed || undefined;
};

export const POST: APIRoute = async ({ request }) => {
  const webhookUrl =
    import.meta.env.N8N_NEWSLETTER_WEBHOOK_URL ||
    process.env.N8N_NEWSLETTER_WEBHOOK_URL ||
    DEFAULT_N8N_WEBHOOK_URL;

  let payload: Record<string, unknown>;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const email = clean(payload.email, 254)?.toLowerCase();

  if (!email || !emailPattern.test(email)) {
    return Response.json({ error: 'A valid email address is required.' }, { status: 400 });
  }

  const fields: Record<string, string | undefined> = {
    email,
    name: clean(payload.name, 120),
    kit: clean(payload.kit, 60),
    kit_result: clean(payload.kit_result, 300),
    kit_inputs: clean(payload.kit_inputs, 2000),
    download_url: clean(payload.download_url),
    xlsx_url: clean(payload.xlsx_url),
    source_page: clean(payload.source_page) || '/',
    locale: clean(payload.locale, 10) || 'en',
    submitted_at: clean(payload.submitted_at, 40) || new Date().toISOString()
  };
  const body = Object.fromEntries(Object.entries(fields).filter(([, v]) => v !== undefined));

  let ok = false;
  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const result = await response.json().catch(() => null);
    ok = response.ok && result?.ok === true;
  } catch {
    ok = false;
  }

  if (!ok) {
    return Response.json({ error: 'The sign-up could not be saved.' }, { status: 502 });
  }

  return Response.json({ ok: true });
};
