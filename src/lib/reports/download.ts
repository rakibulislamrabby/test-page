import "server-only";

import { getReport } from "@/content/reports";
import { isGraphConfigured, graphFetch } from "@/lib/booking/graph";
import { handleBookingError, isRateLimited, isSameOrigin, jsonError, jsonOk } from "@/lib/booking/http";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function bookingBusinessId() {
  return process.env.MS_DEMO_SERVICE_ID?.trim() || "";
}

/** Saves the person on the Book a call booking business. No appointment and no mail. */
async function storeReportCustomer(input: { firstName: string; lastName: string; email: string }) {
  const businessId = bookingBusinessId();
  await graphFetch(
    `/solutions/bookingBusinesses/${encodeURIComponent(businessId)}/customers`,
    {
      method: "POST",
      body: {
        "@odata.type": "#microsoft.graph.bookingCustomer",
        displayName: `${input.firstName} ${input.lastName}`,
        emailAddress: input.email,
        phones: [],
      },
    },
  );
}

export async function handleReportDownloadPost(request: Request) {
  if (!isSameOrigin(request)) return jsonError(403, "invalid_request", "Request blocked.");
  if (isRateLimited(request, "report-download", 8, 60_000)) {
    return jsonError(429, "rate_limited", "Too many requests. Please wait a moment.");
  }
  if (!isGraphConfigured() || !bookingBusinessId()) {
    return jsonError(503, "not_configured", "Report download is not available right now.");
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return jsonError(400, "invalid_request", "Enter your name and email.");
  }

  const body = payload && typeof payload === "object" ? (payload as Record<string, unknown>) : {};
  const firstName = text(body.firstName, 80);
  const lastName = text(body.lastName, 80);
  const email = text(body.email, 254).toLowerCase();
  const slug = text(body.slug, 80);
  const report = getReport(slug);

  const fields: Record<string, string> = {};
  if (firstName.length < 2) fields.firstName = "required";
  if (lastName.length < 2) fields.lastName = "required";
  if (!EMAIL_RE.test(email)) fields.email = "invalid";
  if (!report) fields.slug = "invalid";
  if (Object.keys(fields).length) {
    return jsonError(400, "invalid_request", "Enter your name and a valid email.", fields);
  }

  try {
    await storeReportCustomer({ firstName, lastName, email });
    return jsonOk({ ok: true });
  } catch (error) {
    return handleBookingError(error);
  }
}
