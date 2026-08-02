/// <reference types="@cloudflare/workers-types" />

/* ============================================================
   Static assets plus one endpoint: the booking enquiry.
   Delivery is best effort and layered, so a missing binding
   degrades instead of losing the lead:
     1. store in KV if ENQUIRIES is bound
     2. forward to ENQUIRY_WEBHOOK if set (Telegram, Slack, Make)
     3. always log, so wrangler tail shows it either way
   ============================================================ */

export interface Env {
  ASSETS: Fetcher;
  ENQUIRIES?: KVNamespace;
  ENQUIRY_WEBHOOK?: string;
  /** Set when the front end is hosted elsewhere, e.g. GitHub Pages.
      Left unset the endpoint is same origin and needs no CORS. */
  ALLOWED_ORIGIN?: string;
}

type Enquiry = {
  name: string;
  contact: string;
  postcode: string;
  vehicle?: string;
  reg?: string;
  symptom?: string;
  when?: string;
  notes?: string;
};

const MAX = 2000;
const str = (v: unknown) => (typeof v === 'string' ? v.trim().slice(0, MAX) : '');

const cors = (env: Env): Record<string, string> =>
  env.ALLOWED_ORIGIN
    ? {
        'access-control-allow-origin': env.ALLOWED_ORIGIN,
        'access-control-allow-methods': 'POST, OPTIONS',
        'access-control-allow-headers': 'content-type',
        'access-control-max-age': '86400',
        vary: 'origin',
      }
    : {};

const json = (body: unknown, status = 200, env?: Env) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      ...(env ? cors(env) : {}),
    },
  });

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/enquiry') {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: cors(env) });
      }
      if (request.method !== 'POST') return json({ error: 'method_not_allowed' }, 405, env);

      let raw: Record<string, unknown>;
      try {
        raw = (await request.json()) as Record<string, unknown>;
      } catch {
        return json({ error: 'bad_json' }, 400, env);
      }

      const enquiry: Enquiry = {
        name: str(raw.name),
        contact: str(raw.contact),
        postcode: str(raw.postcode).toUpperCase(),
        vehicle: str(raw.vehicle),
        reg: str(raw.reg).toUpperCase(),
        symptom: str(raw.symptom),
        when: str(raw.when),
        notes: str(raw.notes),
      };

      if (!enquiry.name || !enquiry.contact || !enquiry.postcode) {
        return json({ error: 'missing_fields' }, 422, env);
      }

      const record = {
        ...enquiry,
        at: new Date().toISOString(),
        ip: request.headers.get('cf-connecting-ip') ?? '',
        ua: request.headers.get('user-agent') ?? '',
      };
      const id = `enq:${record.at}:${crypto.randomUUID().slice(0, 8)}`;

      console.log('enquiry', JSON.stringify(record));

      if (env.ENQUIRIES) {
        ctx.waitUntil(env.ENQUIRIES.put(id, JSON.stringify(record)));
      }

      if (env.ENQUIRY_WEBHOOK) {
        const text = [
          `New enquiry from ${record.name}`,
          `Contact: ${record.contact}`,
          `Postcode: ${record.postcode}`,
          record.vehicle && `Vehicle: ${record.vehicle}`,
          record.reg && `Reg: ${record.reg}`,
          record.symptom && `Symptom: ${record.symptom}`,
          record.when && `When: ${record.when}`,
          record.notes && `Notes: ${record.notes}`,
        ]
          .filter(Boolean)
          .join('\n');

        ctx.waitUntil(
          fetch(env.ENQUIRY_WEBHOOK, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ text, enquiry: record }),
          }).catch((err) => console.error('webhook failed', err)),
        );
      }

      return json({ ok: true, id }, 200, env);
    }

    return env.ASSETS.fetch(request);
  },
};
