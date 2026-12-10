import { NextResponse } from "next/server";
import { rfqSchema } from "@/lib/rfq-schema";
import { saveRFQ, type StoredRFQ } from "@/lib/storage";
import { buyerAutoReply, companyEmail, sendMail } from "@/lib/email";

export const runtime = "nodejs";

// Very small in-memory rate limit (per server instance). Use Upstash/Redis for stronger protection.
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

function makeReference() {
  const d = new Date();
  const ymd = `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(d.getUTCDate()).padStart(2, "0")}`;
  return `OM-${ymd}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many requests. Please try again in a few minutes." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = rfqSchema.safeParse(body);
  if (!parsed.success) {
    // Honeypot filled = bot. Pretend success so bots don't retry.
    if (parsed.error.issues.some((i) => i.path[0] === "website")) {
      return NextResponse.json({ ok: true, reference: makeReference() });
    }
    return NextResponse.json({ error: "Please check the form fields.", issues: parsed.error.issues }, { status: 422 });
  }

  const entry: StoredRFQ = {
    ...parsed.data,
    reference: makeReference(),
    createdAt: new Date().toISOString(),
    userAgent: req.headers.get("user-agent") ?? undefined,
  };

  await saveRFQ(entry);

  try {
    await sendMail(companyEmail(entry));
  } catch {
    // Saved already; tell the buyer to use another channel only if the company email failed.
    return NextResponse.json(
      { error: "We saved your request but could not notify our team by email. Please also WhatsApp us." },
      { status: 502 },
    );
  }
  // Auto-reply failure should not fail the request.
  try {
    await sendMail(buyerAutoReply(entry));
  } catch (e) {
    console.error("[rfq] auto-reply failed", e);
  }

  return NextResponse.json({ ok: true, reference: entry.reference });
}
