# abe.dev Knowledge Base Schema

- **Scope**: Project KB lives in `docs/kb/`. `kb_capture` asks whether to save to `project` or `personal`; add `"isolate": true` to `.kb.json` if this repo should block personal KB access.
- **Wiki pages**: Live in `wiki/<domain>/<slug>.md` with YAML frontmatter (`title`, `domain`, `type`, `created`, `updated`, `sources`, `summary`, `tags`).
- **Type prefixes**: `ref-` (`reference`), `overview-` (`overview`), `compare-` (`compare`).
- **Session captures**: Land in `raw/_inbox/sessions/YYYY-MM-DD-<topic>.md` (`stub` → `ready` → ingest into `wiki/`).
- **Sources**: `sources` counts the PRs, commits, or `raw/` files listed under 來源; the index total is the sum of every page's `sources`, as `kb_lint` checks it.
- **Upkeep**: When code changes make a page wrong, update the page in the same PR and bump `updated`.
- **Watches**: `watches` lists the source and config files a page describes, as paths from the repo root. `kb_audit` flags the page when one of them changes after `updated` or is deleted; check the page, then fix it or bump `updated`.
