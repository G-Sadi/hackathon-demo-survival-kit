# Hackathon Demo Survival Checklist (1-Page Kit)

Stop losing hackathons to 10-second stage crashes. Drop these 3 lightweight templates into any React / Vite / Next.js project before you step on stage.

- **Subscribe for Weekly Dev & AI Builds:** [ASL Spectra on YouTube](https://m.youtube.com/@team-spectra_2026/videos?view=0&sort=dd&shelf_id=2)

---

## 10-Minute Pre-Stage Checklist

- [ ] **No hardcoded `localhost:3000`** — every API URL reads from `.env` with a local mock fallback.
- [ ] **Every `fetch()` has a 3-second timeout** — never let a judge stare at an infinite spinner.
- [ ] **Root `<App />` is wrapped in `<DemoErrorBoundary>`** — zero White Screen of Death on weird input.
- [ ] **1-Click Local Demo Mode (`?demo=true`)** — toggle pre-cached responses instantly if venue Wi-Fi dies.
- [ ] **Test on mobile hotspot** — if it breaks off your home Wi-Fi, it will break on stage.
- [ ] **Disable browser extensions & notifications** — run in a clean Incognito window at 100% zoom.

---

## Fix #1 — Kill Hardcoded `localhost` & `401` Errors (`.env` + Fallback)

Create a `.env` file (and set the same key in Vercel / Render / Railway):

```env
VITE_API_BASE_URL=https://your-live-backend.onrender.com
VITE_DEMO_FALLBACK=true
```

Then read it safely in code:

```js
export const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "https://your-live-backend.onrender.com";

export const DEMO_MODE =
  import.meta.env.VITE_DEMO_FALLBACK === "true" ||
  new URLSearchParams(window.location.search).has("demo");
```

---

## Fix #2 — Kill Frozen Spinners & `504` Timeouts (`safeFetch.js`)

Use `safeFetch()` (included in this repo) so every API call automatically falls back to cached mock data if the server takes longer than **3 seconds**:

```js
import { safeFetch } from "./safeFetch";

const data = await safeFetch(`${API_BASE}/api/predict`, {
  method: "POST",
  timeoutMs: 3000,
  fallbackData: { status: "ok", score: 98, source: "local-demo-cache" },
});
```

---

## Fix #3 — Kill the White Screen of Death (`DemoErrorBoundary.jsx`)

Wrap your main app in `<DemoErrorBoundary>` (included in this repo) so even an `Uncaught TypeError` on unexpected judge input recovers gracefully in 1 click:

```jsx
import DemoErrorBoundary from "./DemoErrorBoundary";
import App from "./App";

export default function Root() {
  return (
    <DemoErrorBoundary>
      <App />
    </DemoErrorBoundary>
  );
}
```

---

## License
MIT — free to fork, remix, and ship at your next hackathon. Credit **ASL Spectra** if this saved your pitch!
