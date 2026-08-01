import { promises as fs } from "fs";
import path from "path";

/**
 * DEV-ONLY SUBMISSION STORE
 * ------------------------------------------------------------------
 * Appends form submissions to a local, git-ignored JSON-lines file so
 * they aren't lost during local development/testing. This is NOT a
 * database and NOT suitable for production (no concurrency safety,
 * no encryption at rest, no retention policy).
 *
 * For production, either:
 *   1. Enable a real database (Postgres via an ORM of your choice) and
 *      implement `saveSubmission` to write there instead, or
 *   2. Rely solely on the email adapter (lib/email.ts) and skip
 *      storage entirely — set STORE_SUBMISSIONS=false.
 */

const DATA_DIR = path.join(process.cwd(), "data");
const FILE = path.join(DATA_DIR, "submissions.local.json");

export async function saveSubmission(record: Record<string, unknown>) {
  if (process.env.STORE_SUBMISSIONS === "false") return;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const line = JSON.stringify({ ...record, savedAt: new Date().toISOString() }) + "\n";
    await fs.appendFile(FILE, line, "utf8");
  } catch (err) {
    // Never let storage failures block a submission from emailing successfully.
    // eslint-disable-next-line no-console
    console.error("[store] failed to persist submission locally", err);
  }
}
