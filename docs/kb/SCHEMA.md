# abe.dev Knowledge Base Schema

- **Write scope**: Project-only (`.kb.json` locks writes inside this repo).
- **Wiki pages**: Live in `wiki/<domain>/<slug>.md` with YAML frontmatter (`title`, `domain`, `type`, `created`, `updated`, `sources`, `summary`, `tags`).
- **Type prefixes**: `ref-` (`reference`), `overview-` (`overview`), `compare-` (`compare`).
- **Session captures**: Land in `raw/_inbox/sessions/YYYY-MM-DD-<topic>.md` (`stub` → `ready` → ingest into `wiki/`).
- **Sources**: `sources` counts the PRs, commits, or `raw/` files listed under 來源; the index total is the sum of every page's `sources`, as `kb_lint` checks it.
- **Upkeep**: When code changes make a page wrong, update the page in the same PR and bump `updated`.
