# ShipShape Theme Tokens

All visual tokens are defined as CSS custom properties in `apps/web/src/app/globals.css` under `:root` (Precision Dark) and `.light` (Alabaster Light).

## Semantic Token Architecture
- **Surface Hierarchy:**
  - `--bg-canvas`: Primary application backdrop
  - `--bg-panel`: Elevated card / control panel surface
  - `--bg-inset`: Recessed code, log, and input wells
  - `--border-subtle` / `--border-strong`: 1px structural dividers
- **Brand & Action:**
  - `--brand-primary`: Quality Emerald (verified pass, primary CTA, active navigation)
  - `--brand-secondary`: Precision Cobalt (links, analytical focus, engineering mode)
- **Semantic Status:**
  - `--status-pass`: Verified passing tests, healthy services, `Pass` release gate
  - `--status-warn`: Non-blocking warnings, `Pass with Warnings`, analytical estimates
  - `--status-fail`: Failing assertions, `Blocked` release gate, critical security/a11y defects
  - `--status-running`: Active BullMQ worker execution / CI stage in progress
  - `--status-neutral`: Pending, skipped, or unconfigured states
