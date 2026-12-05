/**
 * ASL Spectra — Hackathon-Proof Fetch Wrapper
 * Prevents infinite loading spinners & 504 crashes during live demos.
 */
export async function safeFetch(url, options = {}) {
  const {
    timeoutMs = 3000,
    fallbackData = null,
    forceMock = false,
    ...fetchOptions
  } = options;

  // Instant mock mode if ?demo=true is in URL or forceMock is enabled
  const urlDemoMode =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).has("demo");

  if ((forceMock || urlDemoMode) && fallbackData !== null) {
    return fallbackData;
  }

  try {
    const res = await fetch(url, {
      ...fetchOptions,
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    return await res.json();
  } catch (err) {
    console.warn(`[safeFetch] Live API failed (${err.message}); using fallback.`, url);
    if (fallbackData !== null) {
      return fallbackData;
    }
    throw err;
  }
}
