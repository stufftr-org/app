# stufftr app

The app at **[app.stufftr.org](https://app.stufftr.org)**: chats today, later dashboards (spores, feeds, pinned views) built from the [stufftr kit](https://github.com/stufftr-org/kit).

It started as a copy of the kit's chat example (`examples/chat-pwa`, history kept), so it begins with what that example does:

- **Several accounts**: sign in with the page's signer (nostr-shard-signer's widget, or an extension); "Another account" keeps bunkers beside it, with notifications for all of them while the app is open.
- **Private posts** (a Marmot chat's ⋯ menu, experimental): posts only the group's members can read.
- **Sync** (chat list and Settings): Marmot messages on all your devices. Sync passes data between devices, it isn't cloud storage: each device keeps its own copy, and the relay (Evolu's test relay today) may delete what it holds. Signing out with sync on removes the chats from the browser, so do it only when another device has them.
- **On this device** (a chat's ⋯ menu): the space chats take, and the offline cache.
- **Settings** (⚙): the theme, and the chat panel's parameters.

## The kit comes from its live CDN
The app loads stufftr from the kit's CDN at `https://stufftr.org/kit/` (the `split/` parts, `pwa-sw.js`, `ui.css`), which the kit rebuilds on every merge to its `main`. A kit fix reaches the app without a change here; a kit bug reaches it just as fast. The service worker fetches these files from the network first and uses its cache only offline.

When the app has more users, it can pin a kit version again (a versioned CDN path, stufftr-org/kit#642).

## Run it
Any static server from the repo root, e.g. `python3 -m http.server 8080`, then open http://localhost:8080/. GitHub Pages serves `main` at app.stufftr.org.
