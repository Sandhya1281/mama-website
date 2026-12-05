# Browser checks

Run the reusable end-to-end checks with:

```powershell
npm run test:e2e
```

The runner reads `documentation/implementation-checklist.md` and visits only routes marked **Complete**. By default, it starts a dedicated Vite server on `127.0.0.1:4179`, launches Chrome through Playwright, and stops its own server afterward. Set `PLAYWRIGHT_BASE_URL` to use an already-running server, or `PLAYWRIGHT_CHANNEL` to choose another installed browser channel.

It captures full-page screenshots at 1440×900 and 390×844 in `tests/screenshots/`, checks route rendering, local navigation/assets, JavaScript errors, image loading, and horizontal overflow, and verifies desktop dropdown, mobile menu, scroll cue, and CTA behavior. Contact form validation runs when `/contact` is marked **Complete** in the checklist; while that route is Not started, the report records the validation as skipped.

For focused visual review before routes are marked complete, set `PLAYWRIGHT_ROUTES` to comma-separated documented paths, such as `$env:PLAYWRIGHT_ROUTES='/,/about'`. This also enables contact form validation when `/contact` is explicitly included. Without this setting, only checklist entries marked Complete are tested.

Machine-readable results and a concise summary are written to `tests/reports/`.
