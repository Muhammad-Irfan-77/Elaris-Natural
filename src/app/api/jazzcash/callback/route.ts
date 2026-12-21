import { NextResponse } from "next/server";
import {
  getJazzCashConfig,
  isJazzCashConfigured,
  verifyJazzCashCallbackHash,
} from "@/lib/jazzcash";
import { markWooCommerceOrderPaid } from "@/lib/woocommerce";

async function parsePayload(req: Request): Promise<Record<string, string>> {
  const result: Record<string, string> = {};
  const contentType = req.headers.get("content-type") || "";

  if (req.method === "POST") {
    if (
      contentType.includes("application/x-www-form-urlencoded") ||
      contentType.includes("multipart/form-data")
    ) {
      const formData = await req.formData();
      formData.forEach((value, key) => {
        result[key] = typeof value === "string" ? value : "";
      });
    } else if (contentType.includes("application/json")) {
      const json = (await req.json()) as Record<string, unknown>;
      for (const [k, v] of Object.entries(json)) {
        result[k] = v == null ? "" : String(v);
      }
    } else {
      const text = await req.text();
      const params = new URLSearchParams(text);
      params.forEach((v, k) => {
        result[k] = v;
      });
    }
  } else {
    const url = new URL(req.url);
    url.searchParams.forEach((v, k) => {
      result[k] = v;
    });
  }

  return result;
}

async function handleCallback(req: Request) {
  const payload = await parsePayload(req);
  const cfg = getJazzCashConfig();
  const reqOrigin = new URL(req.url).origin;

  const responseCode = payload.pp_ResponseCode || "";
  const responseMsg =
    payload.pp_ResponseMessage || "Transaction status received from JazzCash.";
  const orderNumber = payload.pp_BillReference || "";
  const wcOrderId = payload.ppmpf_1 || "";
  const txnRefNo = payload.pp_TxnRefNo || "";
  const retrievalRef = payload.pp_RetrievalReferenceNo || txnRefNo;
  const amountPaisa = Number(payload.pp_Amount || 0);
  const amountPKR = amountPaisa > 0 ? amountPaisa / 100 : 0;

  let hashValid = true;
  if (isJazzCashConfigured()) {
    hashValid = verifyJazzCashCallbackHash(payload, cfg.integritySalt);
  }

  const isSuccess = hashValid && responseCode === "000";

  if (isSuccess && wcOrderId) {
    await markWooCommerceOrderPaid(
      wcOrderId,
      retrievalRef,
      `Paid via JazzCash (${payload.pp_TxnType || "Hosted"}). Ref: ${retrievalRef}`
    );
  }

  const target = new URL("/checkout/jazzcash-return", reqOrigin);
  target.searchParams.set("status", isSuccess ? "success" : "failed");
  if (orderNumber) target.searchParams.set("order", orderNumber);
  if (retrievalRef) target.searchParams.set("ref", retrievalRef);
  if (responseCode) target.searchParams.set("code", responseCode);
  if (amountPKR > 0) target.searchParams.set("amount", String(amountPKR));
  target.searchParams.set(
    "msg",
    hashValid
      ? responseMsg
      : "Security hash verification failed. Please contact support."
  );

  return NextResponse.redirect(target, { status: 303 });
}

export async function POST(req: Request) {
  return handleCallback(req);
}

export async function GET(req: Request) {
  return handleCallback(req);
}
