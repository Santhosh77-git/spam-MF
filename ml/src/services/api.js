import { API_URL, TIMEOUT_MS } from "../config/apiConfig.js";

// UPDATE 1: request body. Change "message" if the backend expects another key.
const buildRequestBody = (text) => ({ message: text });

// UPDATE 2: response mapping. Replace these guesses with the real format.
// Must return true (spam) or false (not spam).
function mapResponse(data) {
  const raw = data?.prediction ?? data?.result ?? data?.label ?? data?.is_spam;
  const value = String(raw).trim().toLowerCase();
  // Assumes 1 = spam and 0 = not spam. Confirm this with the backend.
  if (["spam", "true", "1"].includes(value)) return true;
  if (["ham", "not spam", "not_spam", "false", "0"].includes(value)) return false;
  // Never guess: an unknown format must not show as "NOT SPAM".
  throw new Error("The server replied in an unexpected format. Update mapResponse() in src/services/api.js.");
}

export async function checkMessage(text) {
  if (API_URL === "YOUR_BACKEND_URL") {
    throw new Error("Backend URL is not set yet. Add it in src/config/apiConfig.js.");
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    let response;
    try {
      response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildRequestBody(text)),
        signal: controller.signal,
      });
    } catch {
      throw new Error(
        controller.signal.aborted
          ? "The server took too long to respond. Try again."
          : "Cannot reach the backend. Check that it is running and allows requests from this site (CORS)."
      );
    }
    if (!response.ok) {
      throw new Error(`The server returned an error (${response.status}). Try again.`);
    }
    const data = await response.json().catch(() => {
      throw new Error("The server did not return valid JSON.");
    });
    return mapResponse(data);
  } finally {
    clearTimeout(timer);
  }
}
