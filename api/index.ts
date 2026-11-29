import type { Request, Response } from "express";
import { createApp } from "../src/app";
import { connectDatabase } from "../src/config/db";

/**
 * Vercel entry point.
 *
 * `vercel.json` rewrites `/api/v1/*` (and `/health`) to this function and puts
 * the REST path in `__path`. The path is restored to the original `/api/v1/...`
 * URL before the Express app handles it, so the app keeps its normal routes.
 *
 * `local` deployments keep using `src/index.ts` (a long-lived server).
 */
const app = createApp();

let databaseReady: Promise<void> | null = null;

/** One connection per warm lambda; a failed attempt is retried by the next request. */
function ensureDatabase(): Promise<void> {
  if (!databaseReady) {
    databaseReady = connectDatabase().catch((error) => {
      databaseReady = null;
      throw error;
    });
  }
  return databaseReady;
}

/** `/api/index?__path=admin/content/projects&page=2` → `/api/v1/admin/content/projects?page=2` */
function restoreOriginalUrl(req: Request): void {
  const [, rawQuery = ""] = (req.url ?? "").split("?");
  const params = new URLSearchParams(rawQuery);
  const rest = (params.get("__path") ?? "").replace(/^\/+/, "");
  params.delete("__path");

  const query = params.toString();
  req.url = `/api/v1${rest ? `/${rest}` : ""}${query ? `?${query}` : ""}`;
}

export default async function handler(req: Request, res: Response) {
  restoreOriginalUrl(req);

  try {
    await ensureDatabase();
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("[api] database unavailable:", error);
    res.statusCode = 503;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ success: false, message: "Database unavailable", data: null }));
    return;
  }

  app(req, res);
}