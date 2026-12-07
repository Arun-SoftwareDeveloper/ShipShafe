# ShipShape Motion & Animation Guidelines

**Owners:** 5 Animation Designers, 5 Motion Designers, Accessibility Specialist

## Principles
1. **Purposeful State Transitions:** Use subtle 150ms–200ms `ease-out` transitions for pipeline stage changes, test result reveals, expandable log accordions, and release gate verdicts.
2. **Zero Distraction During Analysis:** Never animate log lines, code blocks, stack traces, or data tables while the user is reading.
3. **Reduced Motion Compliance:** All animated progress indicators (`animate-spin`, pulse bars) use Tailwind `motion-safe:` / `motion-reduce:` utilities so users with `prefers-reduced-motion: reduce` experience instant, static state updates.
