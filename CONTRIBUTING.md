# Contributing to ShipShape

Thank you for your interest in contributing to **ShipShape**!

## Development Workflow
1. Ensure Node.js `>= 20.19.0` and npm `>= 10.x` are installed.
2. Run `npm install && npm run build:packages`.
3. Create a feature branch (`feat/<topic>` or `fix/<topic>`).
4. Verify all checks pass before opening a pull request:
   ```bash
   npm run typecheck
   npm test
   npm run build
   ```

## Engineering Standards
- **Zero Fake Telemetry:** Distinguish `measured`, `simulated`, and `estimated` data explicitly.
- **Security First:** Never commit `.env`, secrets, or API keys; validate all inputs with Zod.
- **Accessibility:** Maintain WCAG 2.2 AA contrast, keyboard navigation, and `motion-reduce` support.
