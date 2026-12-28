type EventParams = Record<string, string | number>;

declare global {
  interface Window {
    gtag?: (command: "event", name: string, params?: EventParams) => void;
  }
}

/**
 * Sends one event to Google Analytics. Never pass names, phone numbers, emails or PANs.
 *
 * There is deliberately no "purchase" event here: reaching the success page does
 * not prove a payment, so purchases must be reported by the payment backend.
 */
export function track(name: string, params?: EventParams) {
  window.gtag?.("event", name, params);
}
