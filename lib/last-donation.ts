import { useSyncExternalStore } from "react";

const KEY = "last-donation";

/** Remembers the cause and amount in this tab, so a failed payment can be tried again. No personal details. */
export function rememberDonation(cause: string, amount: number) {
  try {
    sessionStorage.setItem(KEY, new URLSearchParams({ cause, amount: String(amount) }).toString());
  } catch {
    // Storage can be blocked. The donor then starts from an empty form.
  }
}

const read = () => {
  try {
    return sessionStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
};
const subscribe = () => () => {};

/** Query string for the donate page, or "" when nothing is remembered. */
export const useLastDonation = () => useSyncExternalStore(subscribe, read, () => "");
