import { API_URL, TIMEOUT_MS } from "../config/apiConfig.js";

const buildRequestBody = (text) => ({ message: text });

function getProbability(data, isSpam) {
  const nested = data?.data ?? data;
  const explicitProbability =
    nested?.spam_probability ??
    nested?.spamProbability ??
    nested?.probability ??
    nested?.probabilities?.spam;
  if (explicitProbability != null) {
    if (typeof explicitProbability !== "number" || !Number.isFinite(explicitProbability)) {
      throw new Error("The backend returned an invalid spam probability. Return a number from 0 to 1 or 0 to 100.");
    }
    if (explicitProbability >= 0 && explicitProbability <= 1) return explicitProbability;
    if (explicitProbability > 1 && explicitProbability <= 100) return explicitProbability / 100;
    throw new Error("The backend returned an invalid spam probability. Return a number from 0 to 1 or 0 to 100.");
  }
  const confidence = nested?.confidence;
  if (confidence != null) {
    if (typeof confidence !== "number" || !Number.isFinite(confidence)) {
      throw new Error("The backend returned an invalid confidence. Return a number from 0 to 1 or 0 to 100.");
    }
    const classConfidence = confidence >= 0 && confidence <= 1
      ? confidence
      : confidence > 1 && confidence <= 100
        ? confidence / 100
        : null;
    if (classConfidence == null) {
      throw new Error("The backend returned an invalid confidence. Return a number from 0 to 1 or 0 to 100.");
    }
    return isSpam ? classConfidence : 1 - classConfidence;
  }
  return null;
}

function mapResponse(data) {
  const nested = data?.data ?? data;
  const raw = nested?.prediction ?? nested?.result ?? nested?.label ?? nested?.is_spam;
  const value = String(raw).trim().toLowerCase();
  let isSpam;
  if (["spam", "true", "1"].includes(value)) isSpam = true;
  else if (["ham", "not spam", "not_spam", "false", "0"].includes(value)) isSpam = false;
  else {
    throw new Error("The server replied in an unexpected format. Update mapResponse() in src/services/api.js.");
  }
  const probability = getProbability(data, isSpam);
  if (probability == null) {
    throw new Error("The ML backend did not return a spam probability. Include spam_probability or confidence in its response.");
  }
  return { isSpam, probability, source: "backend" };
}

export async function checkMessage(text) {
  if (API_URL === "YOUR_BACKEND_URL") {
    throw new Error("ML backend URL is not set. Add your prediction endpoint in src/config/apiConfig.js.");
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
          : "Cannot reach the backend. Check that it is running and allows requests from this site (CORS).",
      );
    }
    if (!response.ok) {
      throw new Error(`The server returned an error (${response.status}). Try again.`);
    }
    let data;
    try {
      data = await response.json();
    } catch {
      throw new Error("The server did not return valid JSON.");
    }
    return mapResponse(data);
  } finally {
    clearTimeout(timer);
  }
}
