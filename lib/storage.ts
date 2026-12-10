import { promises as fs } from "fs";
import path from "path";
import type { RFQData } from "./rfq-schema";

export type StoredRFQ = RFQData & { reference: string; createdAt: string; userAgent?: string };

/**
 * Saves each quote request as one JSON line.
 *
 * - Local / VPS: written to ./.data/rfq-submissions.jsonl
 * - Vercel: the filesystem is read-only except /tmp (and /tmp is wiped),
 *   so emails are the record there.
 *
 * DB-ready: swap the body of saveRFQ() for a database insert
 * (e.g. Supabase, Postgres, Airtable). The StoredRFQ shape is the row.
 */
export async function saveRFQ(entry: StoredRFQ) {
  const dir = process.env.VERCEL ? "/tmp" : path.join(process.cwd(), ".data");
  try {
    await fs.mkdir(dir, { recursive: true });
    await fs.appendFile(path.join(dir, "rfq-submissions.jsonl"), JSON.stringify(entry) + "\n", "utf8");
  } catch (err) {
    console.error("[rfq] could not save submission", err);
  }
}
