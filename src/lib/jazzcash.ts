import crypto from "crypto";

export type JazzCashChannel = "hosted" | "card" | "mwallet";

export interface JazzCashConfig {
  env: "sandbox" | "live";
  merchantId: string;
  password: string;
  integritySalt: string;
  siteUrl: string;
}

export function getJazzCashConfig(): JazzCashConfig {
  const envRaw = (process.env.JAZZCASH_ENV || "sandbox").toLowerCase();
  return {
    env: envRaw === "live" ? "live" : "sandbox",
    merchantId: (process.env.JAZZCASH_MERCHANT_ID || "").trim(),
    password: (process.env.JAZZCASH_PASSWORD || "").trim(),
    integritySalt: (process.env.JAZZCASH_INTEGRITY_SALT || "").trim(),
    siteUrl: (
      process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
    ).replace(/\/$/, ""),
  };
}

export function isJazzCashConfigured(): boolean {
  const cfg = getJazzCashConfig();
  return (
    Boolean(cfg.merchantId) &&
    Boolean(cfg.password) &&
    Boolean(cfg.integritySalt) &&
    !cfg.merchantId.includes("xxxx") &&
    !cfg.integritySalt.includes("xxxx")
  );
}

export function getJazzCashGatewayUrl(env: "sandbox" | "live"): string {
  return env === "live"
    ? "https://payments.jazzcash.com.pk/CustomerPortal/transactionizer/merchantform"
    : "https://sandbox.jazzcash.com.pk/CustomerPortal/transactionizer/merchantform";
}

/**
 * Formats a Date in Asia/Karachi (PKT, UTC+5) as YYYYMMDDHHmmss
 * which JazzCash Page Redirection requires.
 */
export function formatJazzCashTimestamp(date: Date): string {
  const pktOffsetMs = 5 * 60 * 60 * 1000;
  const pkt = new Date(date.getTime() + pktOffsetMs);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    String(pkt.getUTCFullYear()) +
    pad(pkt.getUTCMonth() + 1) +
    pad(pkt.getUTCDate()) +
    pad(pkt.getUTCHours()) +
    pad(pkt.getUTCMinutes()) +
    pad(pkt.getUTCSeconds())
  );
}

/**
 * JazzCash HMAC-SHA256 pp_SecureHash:
 * 1. Exclude pp_SecureHash and empty values
 * 2. Sort parameter keys alphabetically (A-Z)
 * 3. Build `${salt}&${val1}&${val2}...`
 * 4. Compute HMAC-SHA256 with integritySalt as key, uppercase hex
 */
export function generateJazzCashSecureHash(
  params: Record<string, string>,
  integritySalt: string
): string {
  const sortedKeys = Object.keys(params)
    .filter((k) => k !== "pp_SecureHash" && params[k] !== undefined && params[k] !== "")
    .sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));

  const joinedValues = sortedKeys.map((k) => params[k]).join("&");
  const hashString = joinedValues
    ? `${integritySalt}&${joinedValues}`
    : integritySalt;

  return crypto
    .createHmac("sha256", integritySalt)
    .update(hashString, "utf8")
    .digest("hex")
    .toUpperCase();
}

export function verifyJazzCashCallbackHash(
  payload: Record<string, string>,
  integritySalt: string
): boolean {
  const receivedHash = (payload.pp_SecureHash || "").toUpperCase();
  if (!receivedHash || !integritySalt) return false;

  const expectedHash = generateJazzCashSecureHash(payload, integritySalt);
  const a = Buffer.from(receivedHash, "utf8");
  const b = Buffer.from(expectedHash, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function buildJazzCashCheckoutPayload(options: {
  orderNumber: string;
  amountPKR: number;
  description: string;
  customerPhone: string;
  customerEmail: string;
  channel: JazzCashChannel;
  wcOrderId?: number;
  originUrl?: string;
}): {
  gatewayUrl: string;
  fields: Record<string, string>;
  txnRefNo: string;
} {
  const cfg = getJazzCashConfig();
  const baseUrl = (options.originUrl || cfg.siteUrl).replace(/\/$/, "");
  const now = new Date();
  const expiry = new Date(now.getTime() + 60 * 60 * 1000);
  const txnDateTime = formatJazzCashTimestamp(now);
  const txnExpiryDateTime = formatJazzCashTimestamp(expiry);
  const txnRefNo = `T${txnDateTime}${Math.floor(100 + Math.random() * 900)}`;

  // JazzCash expects amount in Paisas (PKR * 100)
  const amountPaisas = String(Math.round(options.amountPKR * 100));

  const txnTypeMap: Record<JazzCashChannel, string> = {
    hosted: "",
    card: "MPAY",
    mwallet: "MWALLET",
  };

  const fields: Record<string, string> = {
    pp_Version: "1.1",
    pp_TxnType: txnTypeMap[options.channel],
    pp_Language: "EN",
    pp_MerchantID: cfg.merchantId,
    pp_SubMerchantID: "",
    pp_Password: cfg.password,
    pp_BankID: "",
    pp_ProductID: "",
    pp_TxnRefNo: txnRefNo,
    pp_Amount: amountPaisas,
    pp_TxnCurrency: "PKR",
    pp_TxnDateTime: txnDateTime,
    pp_BillReference: options.orderNumber,
    pp_Description: options.description.slice(0, 100),
    pp_TxnExpiryDateTime: txnExpiryDateTime,
    pp_ReturnURL: `${baseUrl}/api/jazzcash/callback`,
    ppmpf_1: options.wcOrderId ? String(options.wcOrderId) : options.orderNumber,
    ppmpf_2: options.customerPhone || "",
    ppmpf_3: options.customerEmail || "",
    ppmpf_4: "",
    ppmpf_5: "",
  };

  fields.pp_SecureHash = generateJazzCashSecureHash(fields, cfg.integritySalt);

  return {
    gatewayUrl: getJazzCashGatewayUrl(cfg.env),
    fields,
    txnRefNo,
  };
}
