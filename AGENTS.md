# Project instructions

- Use the `cf` CLI for Cloudflare unless the project has a Wrangler configuration file.
- Never send secrets to the public GitHub repository. Keep API keys, tokens, passwords, private keys, and real `.env` files out of commits, issues, pull requests, and logs.
- Never put Emma's personal files in this repository. Do not copy, stage, commit, or push personal files.
- Keep original Drive files, internal evidence, and employer or client data private. Publish only material Emma has approved and has permission to share.
- Review the staged diff and deployment files before pushing or publishing.

## Site layout

- `site/index.html`: the public home page (still the starter page).
- `site/lab/`: the designs being refined. Read `site/lab/AGENTS.md` before any design work: it holds the rules agreed with Emma.
- `site/archive/round-1/`: the first twelve directions and what was said about them. Reference only.
- Keep the archive for Emma: never delete, prune or rewrite anything under `site/archive/`, including its local `assets/` folders. When a design is retired, move it into the archive with its assets instead of removing it.
- `site/**/assets/` is git-ignored: it holds images copied from private sources.
