type ApiOk<T> = { ok: true; data: T; status: number };
type ApiErr = { ok: false; error: { message: string; status?: number } };

const API_URL = import.meta.env.VITE_API_URL as string | undefined;

function extractMessage(payload: unknown): string | null {
  if (!payload || typeof payload !== "object") return null;
  const obj = payload as Record<string, unknown>;

  if (typeof obj.message === "string" && obj.message.trim()) return obj.message;
  if (typeof obj.error === "string" && obj.error.trim()) return obj.error;

  if (obj.error && typeof obj.error === "object") {
    const nested = obj.error as Record<string, unknown>;
    if (typeof nested.message === "string" && nested.message.trim()) return nested.message;
  }
  return null;
}

export async function apiRequest<T>(
  path: string,
  opts?: { method?: string; body?: unknown; timeoutMs?: number }
): Promise<ApiOk<T> | ApiErr> {
  if (!API_URL) return { ok: false, error: { message: "Missing VITE_API_URL in env." } };

  const controller = new AbortController();
  const timeoutMs = opts?.timeoutMs ?? 10000;
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(`${API_URL}${path}`, {
      method: opts?.method ?? "GET",
      headers: { "Content-Type": "application/json" },
      body: opts?.body !== undefined ? JSON.stringify(opts.body) : undefined,
      signal: controller.signal,
    });

    const status = res.status;

    const text = await res.text();
    let parsed: unknown = null;
    if (text) {
      try { parsed = JSON.parse(text); } catch { parsed = text; }
    }

    if (!res.ok) {
      return {
        ok: false,
        error: { message: extractMessage(parsed) ?? `Request failed (${status}).`, status },
      };
    }

    return { ok: true, data: parsed as T, status };
  } catch (e: any) {
    if (e?.name === "AbortError") return { ok: false, error: { message: "Request timed out. Please try again." } };
    return { ok: false, error: { message: "Network error. Check your connection and try again." } };
  } finally {
    clearTimeout(timer);
  }
}
