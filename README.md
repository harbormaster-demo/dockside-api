# dockside-api

> **Demo repository — intentionally vulnerable.** This repo is a live fixture
> for a **governed dependency-patrol agent** (Claude Managed Agents + the
> Anthropic Terraform provider). It is seeded with outdated, vulnerable
> dependency versions on purpose. A scheduled agent audits it weekly and
> maintains **[PR #1](../../pull/1)** — a tested fix with a per-CVE table, plus
> dated re-verification comments from each patrol run. Please don't report the
> known CVEs or open fix PRs; they're the demo.

Berth booking and arrival notices for the dockside terminal.

```bash
npm ci
npm test
```

Modules:

- `src/manifest.js` — vessel normalization, berth-priority sorting, arrival notices
- `src/tides.js` — port-authority tide feed client
