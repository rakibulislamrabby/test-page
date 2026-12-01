import "server-only";

const GRAPH_BASE_URL = "https://graph.microsoft.com/v1.0";
/** Refresh a little before Entra ID's expiry so in-flight requests never carry a stale token. */
const TOKEN_EXPIRY_MARGIN_MS = 60_000;

export class GraphError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code?: string,
  ) {
    super(message);
    this.name = "GraphError";
  }
}

interface GraphCredentials {
  tenantId: string;
  clientId: string;
  clientSecret: string;
}

function readCredentials(): GraphCredentials | null {
  const tenantId = process.env.MS_TENANT_ID;
  const clientId = process.env.MS_CLIENT_ID;
  const clientSecret = process.env.MS_CLIENT_SECRET;
  if (!tenantId || !clientId || !clientSecret) return null;
  return { tenantId, clientId, clientSecret };
}

export function isGraphConfigured() {
  return readCredentials() !== null;
}

let cachedToken: { value: string; expiresAt: number } | null = null;
let pendingToken: Promise<string> | null = null;

async function requestToken({ tenantId, clientId, clientSecret }: GraphCredentials) {
  const response = await fetch(
    `https://login.microsoftonline.com/${encodeURIComponent(tenantId)}/oauth2/v2.0/token`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        scope: "https://graph.microsoft.com/.default",
        grant_type: "client_credentials",
      }),
      cache: "no-store",
    },
  );

  const body = (await response.json().catch(() => ({}))) as {
    access_token?: string;
    expires_in?: number;
    error?: string;
    error_description?: string;
  };
  if (!response.ok || !body.access_token) {
    throw new GraphError(
      body.error_description?.split("\r\n")[0] ?? "Could not get a Microsoft Graph token",
      response.status,
      body.error,
    );
  }

  cachedToken = {
    value: body.access_token,
    expiresAt: Date.now() + (body.expires_in ?? 3600) * 1000 - TOKEN_EXPIRY_MARGIN_MS,
  };
  return cachedToken.value;
}

async function getAccessToken() {
  if (cachedToken && cachedToken.expiresAt > Date.now()) return cachedToken.value;

  const credentials = readCredentials();
  if (!credentials) throw new GraphError("Microsoft Graph credentials are not set", 500, "not_configured");

  pendingToken ??= requestToken(credentials).finally(() => {
    pendingToken = null;
  });
  return pendingToken;
}

/** Authenticated Microsoft Graph request (app-only, client-credentials flow). */
export async function graphFetch<T>(path: string, init: { method?: string; body?: unknown } = {}): Promise<T> {
  const token = await getAccessToken();
  const response = await fetch(`${GRAPH_BASE_URL}${path}`, {
    method: init.method ?? "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      ...(init.body === undefined ? {} : { "Content-Type": "application/json" }),
    },
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
    cache: "no-store",
  });

  if (response.status === 204) return undefined as T;

  const body = (await response.json().catch(() => null)) as
    | (T & { error?: { code?: string; message?: string } })
    | null;
  if (!response.ok) {
    throw new GraphError(
      body?.error?.message ?? `Microsoft Graph request failed (${response.status})`,
      response.status,
      body?.error?.code,
    );
  }
  return body as T;
}
