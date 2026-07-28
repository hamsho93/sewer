import { site } from "@/content/site";
import {
  contactFieldOrder,
  emptyContactValues,
  honeypotField,
  intentLabel,
  validateContact,
  type ContactValues,
} from "@/lib/contact-schema";

// Amplify Hosting compute does not support the edge runtime.
export const runtime = "nodejs";

const FORMSUBMIT_ENDPOINT = "https://formsubmit.co/ajax";
const UPSTREAM_TIMEOUT_MS = 10_000;

function readString(source: Record<string, unknown>, key: string): string {
  const value = source[key];
  return typeof value === "string" ? value.trim() : "";
}

/**
 * FormSubmit rejects requests that arrive without a `Referer`, on the assumption
 * they came from a page opened as a local file. Server-to-server calls have no
 * referer of their own, so we reconstruct the site's own origin.
 */
function refererFor(request: Request): string {
  const origin = request.headers.get("origin");
  if (origin) return `${origin}/`;

  const forwardedHost = request.headers.get("x-forwarded-host");
  if (forwardedHost) {
    const proto = request.headers.get("x-forwarded-proto") ?? "https";
    return `${proto}://${forwardedHost}/`;
  }

  return `${site.url}/`;
}

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (typeof parsed !== "object" || parsed === null) throw new Error("bad body");
    payload = parsed as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Malformed request." }, { status: 400 });
  }

  // A filled honeypot means a bot. Answer as if it worked so it stops retrying.
  if (readString(payload, honeypotField).length > 0) {
    return Response.json({ ok: true });
  }

  const intent = readString(payload, "intent");
  const values: ContactValues = { ...emptyContactValues };
  for (const field of contactFieldOrder) {
    values[field] = readString(payload, field);
  }

  const errors = validateContact(intent, values);
  if (Object.keys(errors).length > 0) {
    return Response.json({ errors }, { status: 400 });
  }

  const recipient = process.env.CONTACT_TO_EMAIL;
  if (!recipient) {
    // Local development and any environment where delivery is not configured
    // yet: record the lead in the logs rather than losing it or failing loudly.
    console.warn(
      "[contact] CONTACT_TO_EMAIL is not set — logging submission instead of sending.",
      { intent, ...values },
    );
    return Response.json({ ok: true, delivered: false });
  }

  const requestType = intentLabel(intent);

  try {
    const response = await fetch(
      `${FORMSUBMIT_ENDPOINT}/${encodeURIComponent(recipient)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Referer: refererFor(request),
        },
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
        body: JSON.stringify({
          _subject: `${requestType} — ${values.company}`.replace(/\s+/g, " "),
          _template: "table",
          _captcha: "false",
          _replyto: values.email,
          "Request type": requestType,
          Name: values.name,
          "Company / managing agent": values.company,
          "Building(s)": values.buildings,
          Phone: values.phone || "Not provided",
          Email: values.email,
        }),
      },
    );

    // FormSubmit answers 200 even when it refuses to send — an unactivated
    // recipient is reported as `success: "false"` in the body. Trusting the
    // status code alone would drop leads without a trace.
    const result = (await response.json().catch(() => null)) as {
      success?: string;
      message?: string;
    } | null;

    if (!response.ok || result?.success === "false") {
      console.error(
        "[contact] delivery refused",
        response.status,
        result?.message ?? "(no message)",
      );
      return Response.json(
        { error: "Could not deliver the request." },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("[contact] delivery threw", error);
    return Response.json(
      { error: "Could not deliver the request." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true, delivered: true });
}
