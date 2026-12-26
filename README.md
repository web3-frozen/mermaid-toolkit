# Mermaid Toolkit

Self-hosted Mermaid tooling for solutions architecture:

- **Mermaid Live Editor** with self-hosted Kroki renderer links (no `mermaid.ink` / `kroki.io` dependency)
- **Kroki** gateway + Mermaid companion deployment (see `homelab-apps/workloads/kroki`)
- **Diagram-as-code templates and examples** validated and rendered by Mermaid CLI in CI
- **Static rendered gallery + per-diagram architecture explanation pages** published as a container image (`mermaid-diagrams`)

## Published services

| Service | URL |
|---------|-----|
| Mermaid Live Editor | https://mermaid.dummysui.monster |
| Kroki renderer gateway | https://kroki.dummysui.monster |
| Rendered template gallery | https://diagrams.dummysui.monster |

All public hostnames are restricted to the operator IP allowlist at the Traefik ingress layer.

## Repository layout

```
diagrams/
  examples/    Complete worked examples (AWS Enterprise Landing Zone, etc.)
  templates/   Reusable C4, architecture-beta, flowchart, sequence, ERD,
               state, timeline, gantt, and mindmap templates
  aws-well-architected/
    phase1/    Framework overview + six pillar reference architectures (7)
    phase2/    Cloud Foundations + OPS/SEC/REL/PERF/COST/SUS questions (57)
    phase3/    All 15 official Lens reference architectures (15)
               Every .mmd requires a sibling .md architecture explanation
scripts/
  render.mjs   Runs mmdc, renders SVG/PNG, copies sources, and builds
               dist/index.html, dist/diagram/<id>.html one-pagers, and catalog.json
Dockerfile.gallery / nginx-gallery.conf
.github/workflows/
  diagrams.yaml          PR validation, render, gallery image push on main
  live-editor-image.yaml Builds the self-hosted Live Editor image from upstream
```

## Local usage

Requirements: Node.js 26+ and a Chromium/Chrome binary.

```bash
npm ci
export PUPPETEER_EXECUTABLE_PATH="$(command -v chromium || command -v google-chrome)"
npm run validate   # parse/render check only
npm run render     # build dist/ (SVG, PNG examples, sources, gallery)
npm run clean
```

The generated `dist/` directory contains:

- `svg/<id>.svg` for every diagram
- `png/<id>.png` for examples (2x scale)
- `source/<id>.mmd` raw Mermaid sources
- `catalog.json` machine-readable diagram list
- `index.html` searchable gallery
- `diagram/<id>.html` one-pager with the rendered diagram and its architecture explanation
  (includes a Print / Save PDF view)

Add `%% title:`, `%% description:`, and optional `%% category:` comments at the top
of any `.mmd` file to control its gallery metadata. Add a sibling `.md` file with
the same basename for its architecture explanation; CI fails if any diagram is
missing one.

## Self-hosted Live Editor image

`live-editor-image.yaml` checks out the pinned upstream `mermaid-js/mermaid-live-editor`
commit and builds `ghcr.io/web3-frozen/mermaid-live-editor` with:

- `MERMAID_KROKI_RENDERER_URL=https://kroki.dummysui.monster`
- `MERMAID_RENDERER_URL` empty (disables external `mermaid.ink` PNG/SVG links)
- `MERMAID_IS_ENABLED_MERMAID_CHART_LINKS=false`
- `MERMAID_HIDE_PRIVACY_POLICY=true`

Kroki usage is available from the editor's Actions panel and produces links such as
`https://kroki.dummysui.monster/mermaid/svg/<encoded-diagram>`.

## Worked example

See `diagrams/examples/aws-landing-zone-enterprise.mmd` for an AWS multi-account
Enterprise Landing Zone reference architecture covering Control Tower,
Organizations/SCPs, IAM Identity Center, Security/Log Archive OUs, centralized
network inspection, shared services, isolated workloads, and guardrails.

## AWS Well-Architected coverage

The gallery includes 79 original Mermaid reference architectures covering:

- Phase 1: framework overview + six pillar reference architectures
- Phase 2: Cloud Foundations (7) + all framework questions (OPS 7, SEC 11, REL 13, PERF 5, COST 10, SUS 4)
- Phase 3: one reference architecture per official Well-Architected Lens (15)

See `docs/aws-well-architected-coverage.md` for the full mapping and official sources.
These are original diagrams based on public AWS guidance, not official AWS artwork.

## Credits

- Upstream Live Editor: [mermaid-js/mermaid-live-editor](https://github.com/mermaid-js/mermaid-live-editor) (MIT)
- Renderer: [yuzutech/kroki](https://github.com/yuzutech/kroki) and `kroki-mermaid`
