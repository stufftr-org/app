# stufftr app

The app at **[app.stufftr.org](https://app.stufftr.org)**: your chats and any manifests (feeds, agendas, maps, post forms, ...) in one menu, built from the [stufftr kit](https://github.com/stufftr-org/kit).

The app is itself a manifest: [app.json](app.json) is the menu with an open chat or manifest beside it, [settings.json](settings.json) the settings. How that works is in the kit's guide, [An app's menu](https://stufftr.org/kit/docs/guide/app-menu).
[app.js](app.js) adds what a manifest can't do:

- **Several accounts**: sign in with the page's signer (nostr-shard-signer's widget, or an extension); "Another account" keeps bunkers beside it, with notifications for all of them while the app is open.
- **Links with a manifest in them** (`#manifest=…`, e.g. [from an AI](https://stufftr.org/kit/docs/guide/with-ai)): shown without publishing or saving anything; "Save draft" keeps one.
- **Sync** (Settings): messages, drafts, chat names, the menu and the theme on all your devices. Sync passes data between devices, it isn't cloud storage: each device keeps its own copy, and the relay (Evolu's test relay today) may delete what it holds. Signing out with sync on can remove the chats from the browser, so do it only when another device has them.
- **Shares from other apps** (Android, once installed): text and photos wait in the chat you choose, nothing is sent before you press Send.
- **Installing it, offline use and notifications.**

## The kit comes from its live CDN
The app loads stufftr from the kit's CDN at `https://stufftr.org/kit/` (the `split/` parts, `pwa-sw.js`, `ui.css`), which the kit rebuilds on every merge to its `main`. A kit fix reaches the app without a change here; a kit bug reaches it just as fast. The service worker fetches these files from the network first and uses its cache only offline.

When the app has more users, it can pin a kit version again (a versioned CDN path, stufftr-org/kit#642).

## Run it
Any static server from the repo root, e.g. `python3 -m http.server 8080`, then open http://localhost:8080/. GitHub Pages serves `main` at app.stufftr.org.
