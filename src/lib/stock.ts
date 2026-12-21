import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { cookies } from "next/headers";

export interface StockOverrides {
  products: Record<string, boolean>;
  variants: Record<string, boolean>;
}

const OVERRIDES_PATH = path.join(
  process.cwd(),
  "src",
  "data",
  "stock-overrides.json"
);

// In-memory cache fallback when running on read-only serverless filesystems
let memoryOverrides: StockOverrides | null = null;

export const ADMIN_COOKIE_NAME = "elaris_owner_session";

export function getOwnerPassword(): string {
  return (process.env.ADMIN_PASSWORD || "ElarisOwner@2026").trim();
}

function getSigningSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.WC_CONSUMER_SECRET ||
    `elaris-secret-${getOwnerPassword()}`
  );
}

export function createOwnerSessionToken(): string {
  const payload = `owner:${Date.now()}`;
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

export function verifyOwnerSessionToken(token?: string | null): boolean {
  if (!token) return false;
  const dotIdx = token.lastIndexOf(".");
  if (dotIdx <= 0) return false;
  const payload = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  if (!payload.startsWith("owner:")) return false;

  const expected = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("hex");

  const a = Buffer.from(sig, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function isOwnerAuthenticated(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    return verifyOwnerSessionToken(token);
  } catch {
    return false;
  }
}

export async function readStockOverrides(): Promise<StockOverrides> {
  if (memoryOverrides) return memoryOverrides;
  try {
    const raw = await fs.readFile(OVERRIDES_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<StockOverrides>;
    memoryOverrides = {
      products: parsed.products || {},
      variants: parsed.variants || {},
    };
    return memoryOverrides;
  } catch {
    memoryOverrides = { products: {}, variants: {} };
    return memoryOverrides;
  }
}

export async function writeStockOverrides(
  next: StockOverrides
): Promise<StockOverrides> {
  memoryOverrides = next;
  try {
    await fs.writeFile(OVERRIDES_PATH, JSON.stringify(next, null, 2), "utf8");
  } catch {
    // Keep memoryOverrides if filesystem is read-only (e.g., Vercel serverless)
  }
  return next;
}
