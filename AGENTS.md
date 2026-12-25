# Agent Instructions

Guidance for AI coding agents (and humans) working in this repo. Claude Code reads it through CLAUDE.md.

**The kit and a manifest first**, before any code (the kit's `AGENTS.md` has the whole rule):

- **Warn the user before you write code for something the [kit](https://github.com/stufftr-org/kit) or a manifest does, or is planned to do.** Look first at the kit's components, packages and open issues. Say what you would write, what exists or is planned for it, and how to do it with that, also when that way is more work. Start only after the user has chosen.
- Something the kit can't do yet is a missing component there: an issue in the kit, not code here.
- Some things do need code (e.g. a poster creator): the user decides that.
- Code by design: the PWA and the signer.

- **This is a product built on the kit,** not part of it. Generic logic or UI that other apps would need goes to the kit ([stufftr-org/kit](https://github.com/stufftr-org/kit)) as an issue there, not into this app. The kit's rules apply to code here too where they fit: its `AGENTS.md` (names with `str-`, tokens only, messages objects for text, no classes holding state) and its ADRs.
- **The kit comes live from `https://stufftr.org/kit/`** (rebuilt on every merge to the kit's `main`): don't copy kit files into this repo. A kit bug seen here is fixed in the kit.
- **Plain HTML, no build:** the app is served as it is from the repo root by GitHub Pages. Keep it that way until a build is decided.
- **Service worker:** a change to any cached file needs a new cache version in `sw.js` (`'v1'` → `'v2'`).
- **Users' data lives in their browser at app.stufftr.org:** storage names start with `stufftr-app` (app settings) or the kit's `stufftr` names; don't rename them without moving the old data.
- **Branches and PRs:** work on a branch and open a PR; the user validates on the PR and merges. Never push to `main`.
- Issues are the list of open work; a bug reported in chat gets an issue before the fix.
- **Landing page:** https://stufftr.org (repo `stufftr-org/stufftr-org.github.io`) says what this app does. When that changes (e.g. it opens pages and other manifests), open a PR there too and link it from yours.
