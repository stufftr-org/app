# Agent Instructions

Guidance for AI coding agents (and humans) working in this repo. Claude Code reads it through CLAUDE.md.

- **This is a product built on the kit,** not part of it. Generic logic or UI that other apps would need goes to the kit ([stufftr-org/kit](https://github.com/stufftr-org/kit)) as an issue there, not into this app. The kit's rules apply to code here too where they fit: its `AGENTS.md` (names with `str-`, tokens only, messages objects for text, no classes holding state) and its ADRs.
- **Never edit `vendor/stufftr/`:** it's a pinned build of the kit. Change it only with `scripts/vendorKit.sh <kit commit>`, and say in the PR which kit commits it brings and what you tested.
- **Plain HTML, no build:** the app is served as it is from the repo root by GitHub Pages. Keep it that way until a build is decided.
- **Service worker:** a change to any cached file needs a new cache version in `sw.js` (`'v1'` → `'v2'`).
- **Users' data lives in their browser at app.stufftr.org:** storage names start with `stufftr-app` (app settings) or the kit's `stufftr` names; don't rename them without moving the old data.
- **Branches and PRs:** work on a branch and open a PR; the user validates on the PR and merges. Never push to `main`.
- Issues are the list of open work; a bug reported in chat gets an issue before the fix.
