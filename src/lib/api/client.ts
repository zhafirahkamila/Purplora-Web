import type { Envelope, ValidationField } from "./types";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ??
  "http://localhost:3000/api";

export class ApiError extends Error {
  status: number;
  fields: ValidationField[];
  constructor(status: number, message: string, fields: ValidationField[] = []) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fields = fields;
  }
}

type Query = Record<string, string | number | boolean | null | undefined>;

function buildUrl(path: string, query?: Query): string {
  const base = path.startsWith("http") ? path : `${API_URL}${path}`;
  if (!query) return base;
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(query)) {
    if (v === undefined || v === null || v === "") continue;
    params.set(k, String(v));
  }
  const qs = params.toString();
  return qs ? `${base}?${qs}` : base;
}

// Late-bound token reader — avoids a circular import with useAuthStore.
let tokenReader: () => string | null = () => null;
let onUnauthorized: () => void = () => {};

export function configureAuth(reader: () => string | null, onUnauth: () => void) {
  tokenReader = reader;
  onUnauthorized = onUnauth;
}

// Server-side (RSC) callers pass an explicit token when needed.
export type RequestInitEx = RequestInit & { token?: string | null; query?: Query };

async function request<T>(
  method: string,
  path: string,
  init: RequestInitEx = {}
): Promise<T> {
  const { token, query, headers, body, ...rest } = init;
  const url = buildUrl(path, query);

  const finalHeaders = new Headers(headers);
  const isFormData = typeof FormData !== "undefined" && body instanceof FormData;
  if (!isFormData && body !== undefined && !finalHeaders.has("Content-Type")) {
    finalHeaders.set("Content-Type", "application/json");
  }
  finalHeaders.set("Accept", "application/json");

  const authToken = token !== undefined ? token : tokenReader();
  if (authToken) finalHeaders.set("Authorization", `Bearer ${authToken}`);

  const res = await fetch(url, {
    method,
    headers: finalHeaders,
    body,
    cache: "no-store",
    ...rest,
  });

  let payload: Envelope<unknown> | null = null;
  const text = await res.text();
  if (text) {
    try {
      payload = JSON.parse(text) as Envelope<unknown>;
    } catch {
      throw new ApiError(res.status, text || res.statusText || "Request failed");
    }
  }

  if (!res.ok || (payload && payload.success === false)) {
    const message = payload?.message || res.statusText || "Request failed";
    const fields =
      payload && Array.isArray(payload.data)
        ? (payload.data as ValidationField[])
        : [];
    if (res.status === 401 && authToken) onUnauthorized();
    throw new ApiError(res.status, message, fields);
  }

  return (payload?.data as T) ?? (undefined as unknown as T);
}

export function apiGet<T>(path: string, init?: RequestInitEx): Promise<T> {
  return request<T>("GET", path, init);
}
export function apiPost<T>(path: string, body?: unknown, init?: RequestInitEx): Promise<T> {
  return request<T>("POST", path, {
    ...init,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}
export function apiPut<T>(path: string, body?: unknown, init?: RequestInitEx): Promise<T> {
  return request<T>("PUT", path, {
    ...init,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}
export function apiDelete<T>(path: string, init?: RequestInitEx): Promise<T> {
  return request<T>("DELETE", path, init);
}
export function apiUpload<T>(
  path: string,
  form: FormData,
  init?: Omit<RequestInitEx, "body">
): Promise<T> {
  return request<T>("POST", path, { ...init, body: form });
}

export const UPLOADS_URL =
  process.env.NEXT_PUBLIC_UPLOADS_URL?.replace(/\/$/, "") ??
  "http://localhost:3000";

// Resolve a backend-relative image path against the uploads origin.
export function resolveImage(url: string | null | undefined): string {
  if (!url) return "";
  if (/^https?:\/\//i.test(url)) return url;
  return `${UPLOADS_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}
