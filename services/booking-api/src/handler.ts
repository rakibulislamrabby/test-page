import {
  handleBookingAppointmentsPost,
  handleBookingAvailabilityGet,
  handleBookingConfigGet,
  handleBookingVerifyPost,
} from "@/lib/booking/api";
import { bookingCorsOrigin, jsonError } from "@/lib/booking/http";
import { handleReportDownloadPost } from "@/lib/reports/download";

/** Minimal Lambda Function URL (payload format 2.0) event shape. */
interface FunctionUrlEvent {
  version?: string;
  routeKey?: string;
  rawPath: string;
  rawQueryString?: string;
  headers?: Record<string, string | undefined>;
  cookies?: string[];
  body?: string | null;
  isBase64Encoded?: boolean;
  requestContext: {
    domainName?: string;
    http: {
      method: string;
      path: string;
    };
  };
}

interface FunctionUrlResult {
  statusCode: number;
  headers?: Record<string, string>;
  cookies?: string[];
  body?: string;
  isBase64Encoded?: boolean;
}

const ROUTE_RE = /^\/(?:[^/]+\/)?api\/booking\/([^/]+)\/(config|availability|verify|appointments)\/?$/;
const REPORT_DOWNLOAD_RE = /^\/(?:[^/]+\/)?api\/reports\/download\/?$/;

function header(event: FunctionUrlEvent, name: string): string | null {
  const headers = event.headers ?? {};
  const want = name.toLowerCase();
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() === want && value) return value;
  }
  return null;
}

function applyCors(headers: Record<string, string>, origin: string | null) {
  const allowed = bookingCorsOrigin(origin);
  if (allowed) {
    headers["Access-Control-Allow-Origin"] = allowed;
    headers["Access-Control-Allow-Credentials"] = "true";
    headers.Vary = headers.Vary ? `${headers.Vary}, Origin` : "Origin";
  }
  headers["Access-Control-Allow-Headers"] = "Content-Type";
  headers["Access-Control-Allow-Methods"] = "GET,POST,OPTIONS";
}

function toRequest(event: FunctionUrlEvent): Request {
  const host = header(event, "host") ?? event.requestContext.domainName ?? "localhost";
  const proto = header(event, "x-forwarded-proto") ?? "https";
  const path = event.rawPath || event.requestContext.http.path || "/";
  const qs = event.rawQueryString ? `?${event.rawQueryString}` : "";
  const url = `${proto}://${host}${path}${qs}`;

  const headers = new Headers();
  for (const [key, value] of Object.entries(event.headers ?? {})) {
    if (value) headers.set(key, value);
  }
  if (event.cookies?.length) headers.set("cookie", event.cookies.join("; "));

  const method = event.requestContext.http.method.toUpperCase();
  let body: BodyInit | undefined;
  if (method !== "GET" && method !== "HEAD" && event.body != null) {
    body = event.isBase64Encoded ? Buffer.from(event.body, "base64") : event.body;
  }

  return new Request(url, { method, headers, body });
}

async function fromResponse(response: Response, origin: string | null): Promise<FunctionUrlResult> {
  const headers: Record<string, string> = {};
  response.headers.forEach((value, key) => {
    if (key.toLowerCase() === "set-cookie") return;
    headers[key] = value;
  });
  applyCors(headers, origin);

  const cookies =
    typeof response.headers.getSetCookie === "function" ? response.headers.getSetCookie() : [];

  return {
    statusCode: response.status,
    headers,
    ...(cookies.length ? { cookies } : {}),
    body: await response.text(),
  };
}

function preflight(origin: string | null): FunctionUrlResult {
  const headers: Record<string, string> = { "Cache-Control": "no-store" };
  applyCors(headers, origin);
  return { statusCode: 204, headers };
}

function matchRoute(rawPath: string): { kind: string; action: string } | null {
  const match = ROUTE_RE.exec(rawPath);
  if (!match) return null;
  return { kind: match[1], action: match[2] };
}

export async function handler(event: FunctionUrlEvent): Promise<FunctionUrlResult> {
  const origin = header(event, "origin");
  const method = event.requestContext.http.method.toUpperCase();

  if (method === "OPTIONS") return preflight(origin);

  const path = event.rawPath || event.requestContext.http.path || "/";
  if (REPORT_DOWNLOAD_RE.test(path)) {
    if (method !== "POST") {
      return fromResponse(jsonError(405, "invalid_request", "Method not allowed."), origin);
    }
    try {
      return fromResponse(await handleReportDownloadPost(toRequest(event)), origin);
    } catch (error) {
      console.error("[booking-api]", error);
      return fromResponse(
        jsonError(502, "upstream_error", "The booking service did not respond. Please try again."),
        origin,
      );
    }
  }

  const route = matchRoute(path);
  if (!route) {
    return fromResponse(jsonError(404, "invalid_request", "Not found."), origin);
  }

  const request = toRequest(event);
  let response: Response;
  try {
    if (method === "GET" && route.action === "config") {
      response = await handleBookingConfigGet(request, route.kind);
    } else if (method === "GET" && route.action === "availability") {
      response = await handleBookingAvailabilityGet(request, route.kind);
    } else if (method === "POST" && route.action === "verify") {
      response = await handleBookingVerifyPost(request, route.kind);
    } else if (method === "POST" && route.action === "appointments") {
      response = await handleBookingAppointmentsPost(request, route.kind);
    } else {
      response = jsonError(405, "invalid_request", "Method not allowed.");
    }
  } catch (error) {
    console.error("[booking-api]", error);
    response = jsonError(502, "upstream_error", "The booking service did not respond. Please try again.");
  }

  return fromResponse(response, origin);
}
