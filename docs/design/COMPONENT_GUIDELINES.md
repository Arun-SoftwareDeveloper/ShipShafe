# ShipShape Component Guidelines

All reusable UI components live in `apps/web/src/components/ui/`:

- `TestStatusBadge`: Always pairs a semantic icon (`CheckCircle2`, `XCircle`, `AlertTriangle`, `Loader2`, `Clock`) with text label — never color alone.
- `OriginBadge`: Explicitly marks data provenance (`Measured`, `Demo Fixture (Simulated)`, `Analytical Estimate`).
- `PipelineVisualizer`: Linear horizontal stage flow (`Source Control -> Build -> Automated Tests -> Staging -> Production`) with clickable stage inspection.
- `QualityGatePanel`: Aggregates suite verdicts into `Pass`, `Pass with Warnings`, or `Blocked` with explicit policy reasons.
- `TestResultTable`: Accessible `<table>` with `scope="col"`, search/filter controls, and expandable row details.
- `CodeLogViewer`: Monospace inset well with copy action and zero distracting animation.
- `PerformanceChart`: Responsive SVG latency/RPS visualization with p50/p90/p95/p99 readouts.
- `AccessibilityIssueCard`: WCAG 2.2 criterion, impact level, selector, and automated-vs-manual compliance disclaimer.
- `SecurityFindingCard`: Severity, redacted evidence, and remediation steps.
- `ApprovalDialog`: Modal confirmation requiring explicit authorization before active scans, external k6 runs, or production deployments.
