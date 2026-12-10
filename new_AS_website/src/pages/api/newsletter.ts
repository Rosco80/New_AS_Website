import type { APIRoute } from 'astro';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_N8N_WEBHOOK_URL = 'https://n8n.soryletech.tech/webhook/newsletter-optin';

export const POST: APIRoute = async ({ request }) => {
  const webhookUrl =
    import.meta.env.N8N_NEWSLETTER_WEBHOOK_URL ||
    process.env.N8N_NEWSLETTER_WEBHOOK_URL ||
    DEFAULT_N8N_WEBHOOK_URL;

  let payload: {
    email?: string;
    name?: string;
    blueprint?: string;
    download_url?: string;
    source_page?: string;
    locale?: string;
    submitted_at?: string;
  };

  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const email = payload.email?.trim().toLowerCase();

  if (!email || !emailPattern.test(email)) {
    return Response.json({ error: 'A valid email address is required.' }, { status: 400 });
  }

  const newsletterPayload = {
    email,
    ...(payload.name?.trim() ? { name: payload.name.trim() } : {}),
    ...(payload.blueprint?.trim() ? { blueprint: payload.blueprint.trim() } : {}),
    ...(payload.download_url?.trim() ? { download_url: payload.download_url.trim() } : {}),
    source_page: payload.source_page || '/',
    locale: payload.locale || 'en',
    submitted_at: payload.submitted_at || new Date().toISOString()
  };

  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newsletterPayload)
  });

  if (!response.ok) {
    return Response.json({ error: 'Newsletter webhook rejected the submission.' }, { status: 502 });
  }

  return Response.json({ ok: true });
};
