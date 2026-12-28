const API_BASE = "https://sarvsewabharat.org/api/api";

type Result<T> = { ok: true; data: T } | { ok: false; message: string };

async function post<T extends { status?: string; message?: string }>(
  path: string,
  body: unknown,
  fallback: string,
): Promise<Result<T>> {
  try {
    const response = await fetch(`${API_BASE}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
    });
    const data = (await response.json()) as T;
    if (response.ok && data.status === "success") return { ok: true, data };
    return { ok: false, message: data.message || fallback };
  } catch {
    return {
      ok: false,
      message: "We couldn't reach our server. Check your connection and try again.",
    };
  }
}

export type ContactMessage = { name: string; email: string; phone: string; message: string };

export function sendContactMessage(body: ContactMessage) {
  return post(
    "/contact",
    body,
    "Your message wasn't sent. Try again, or call us instead.",
  );
}

export type Donation = {
  name: string;
  email: string;
  phone: string;
  pan: string;
  city: string;
  state: string;
  cause: string;
  message: string;
  amount: number;
};

export function startDonation(body: Donation) {
  return post<{ status?: string; message?: string; payment_url?: string }>(
    "/payment/initiate",
    body,
    "The payment didn't start and you haven't been charged. Try again, or use UPI or bank transfer.",
  );
}
