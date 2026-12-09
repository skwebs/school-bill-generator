/**
 * Private server-to-server bridge: Next.js -> Cloudflare -> Apps Script.
 *
 * Configure these Worker secrets:
 * GAS_WEB_APP_URL, GAS_API_TOKEN, SCHOOL_ACCESS_CODE, SDB_SERVER_SECRET
 *
 * Do not expose this Worker as a browser-facing API. Next.js calls it from
 * the server and authenticates with X-SDB-Server-Secret.
 */
export default {
  async fetch(request, env) {
    if (request.method !== "POST") {
      return json({ ok: false, error: "Method not allowed." }, 405);
    }

    const supplied = request.headers.get("X-SDB-Server-Secret") || "";
    if (!env.SDB_SERVER_SECRET || !constantTimeEqual(supplied, env.SDB_SERVER_SECRET)) {
      return json({ ok: false, error: "Unauthorized." }, 401);
    }

    if (!env.GAS_WEB_APP_URL || !env.GAS_API_TOKEN || !env.SCHOOL_ACCESS_CODE) {
      return json({ ok: false, error: "School integration is not configured." }, 503);
    }

    try {
      const body = await request.json();
      if (!body || typeof body !== "object" || Array.isArray(body)) {
        return json({ ok: false, error: "Invalid request body." }, 400);
      }

      // The shared school access code is injected by the Next.js server, never
      // accepted from a browser session or forwarded to Apps Script.
      if (body.accessCode !== env.SCHOOL_ACCESS_CODE) {
        return json({ ok: false, error: "School integration authentication failed." }, 401);
      }

      const { accessCode: _accessCode, ...operation } = body;
      const upstream = await fetch(env.GAS_WEB_APP_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ ...operation, apiToken: env.GAS_API_TOKEN }),
        signal: AbortSignal.timeout(25_000),
      });

      const responseText = await upstream.text();
      return new Response(responseText, {
        status: upstream.status,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff",
        },
      });
    } catch {
      return json({ ok: false, error: "The school data service is temporarily unavailable." }, 502);
    }
  },
};

function json(payload, status) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

function constantTimeEqual(a, b) {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i += 1) mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return mismatch === 0;
}
