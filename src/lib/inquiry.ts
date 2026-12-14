/**
 * Sends a site form to the site's own Worker (worker/index.js), which emails it
 * to the team through Resend. Throws on any non-2xx answer or network failure,
 * so the caller can show its inline fallback.
 */
export async function postInquiry(
  path: "/api/contact-inquiry" | "/api/booking-inquiry",
  body: Record<string, unknown>,
): Promise<void> {
  const res = await fetch(path, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ ...body, page: typeof window !== "undefined" ? window.location.pathname : "" }),
  });
  if (!res.ok) throw new Error(`inquiry ${res.status}`);
}

/** Reads a FormData field as a trimmed string ("" when absent). */
export const field = (data: FormData, name: string) => String(data.get(name) ?? "").trim();
