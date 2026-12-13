# stufftr app

The app at **[app.stufftr.org](https://app.stufftr.org)**: chats today, later dashboards (spores, feeds, pinned views) built from the [stufftr kit](https://github.com/stufftr-org/kit).

It started as a copy of the kit's chat example (`examples/chat-pwa`, history kept), so it begins with what that example does:

- **Several accounts**: sign in with the page's signer (nostr-shard-signer's widget, or an extension); "Another account" keeps bunkers beside it, with notifications for all of them while the app is open.
- **Private posts** (a Marmot chat's ⋯ menu, experimental): posts only the group's members can read.
- **Sync** (chat list and Settings): Marmot messages on all your devices. It uses **Evolu's test relay, which may delete data**: keep important chats on another device too.
- **On this device** (a chat's ⋯ menu): the space chats take, and the offline cache.
- **Settings** (⚙): the theme, and the chat panel's parameters.

## The kit is vendored
The app loads stufftr from a pinned copy in `vendor/stufftr/` (the CDN's `split/` parts, `pwa-sw.js`, `ui.css`), never from the kit's live site, so a kit release can't break it. `vendor/stufftr/VERSION` names the kit commit.

- Update: `scripts/vendorKit.sh <kit commit or tag>` (needs git, Node 22, pnpm), read the kit's changes since the old commit, test, then open a PR.
- Check: `scripts/vendorKit.sh --check` compares the files with `vendor/stufftr/SHA256SUMS`.

## Run it
Any static server from the repo root, e.g. `python3 -m http.server 8080`, then open http://localhost:8080/. GitHub Pages serves `main` at app.stufftr.org.
