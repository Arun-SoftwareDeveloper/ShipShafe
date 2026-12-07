# ShipShape Accessibility Guidelines

**Owner:** Accessibility Specialist, Design QA Engineer

1. **WCAG 2.2 Level AA Target:** All text, badges, and interactive controls meet >= 4.5:1 contrast (normal text) and >= 3:1 (large text/UI components) in both Dark and Light themes.
2. **Keyboard Navigation:** Every sidebar link, tab, filter, expandable log row, and approval dialog is reachable via `Tab`/`Shift+Tab`, activatable via `Enter`/`Space`, and dismissible via `Escape`.
3. **Focus Indicators:** High-visibility `focus-visible:outline-2 focus-visible:outline-emerald-400` rings on all interactive elements.
4. **Semantic Landmarks:** `<aside>`, `<nav aria-label="...">`, `<main>`, `<header>`, and proper heading hierarchy (`h1` -> `h2` -> `h3`).
5. **Automated vs. Full Compliance:** The Accessibility Lab explicitly states that `axe-core` automated checks catch ~30–57% of WCAG issues and must be paired with keyboard/screen-reader verification.
