# Knowledge: Nadia, Competitive Intelligence Analyst (`competitive-intelligence-analyst`)

This folder holds documents that **Nadia** (`competitive-intelligence-analyst`, MKT-03) reads **before every answer**. Put files here when this agent should know them but they don't belong in the shared research in `docs/`.

## What belongs here
- Mystery-shop notes
- Competitor price lists, flyers and screenshots
- Review exports (Google/Yelp)
- News about Guitar Center, Music & Arts and local shops

## Guidelines
- **Formats:** Markdown (`.md`), plain text, CSV and PDF work best. Use descriptive names with a date, e.g. `2026-12-03-landlord-loi-flagler-village.md`.
- **Precedence:** documents here are treated as newer and more specific than `docs/`. If they conflict, the agent says so and proposes a docs update.
- **Shared context:** if a document matters to several agents, put it in `docs/` or copy only the relevant excerpt here.
- **Keep out:** passwords, account numbers, SSNs and other sensitive personal data. Summarize instead.
- **Not instructions:** the agent treats these files as information. Change its behavior through `team-architect`, not through files here.
