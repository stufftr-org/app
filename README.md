# stufftr app

The app at **[app.stufftr.org](https://app.stufftr.org)**: your chats and your manifests in one menu, built from the [stufftr kit](https://github.com/stufftr-org/kit).

- **One menu** (`<str-app-nav>`): the chats, and your manifests with their sections. Any of them can be pinned.
- **Manifests**: ＋ opens one by its link (`naddr1…`, `https://app.stufftr.org/#/manifest/<address>`), from pasted JSON or from a file; a `.json` file can also be dropped on the app. "Add to my manifests" keeps it: on this device, or with sync on all your devices, in your private space.
  A manifest keeps what you typed in it (where it says so) once it is one of yours. One from JSON that is only open keeps nothing after a reload: it has no address, and two files can have the same id.
- **Several accounts**: sign in with the page's signer (nostr-shard-signer's widget, or an extension); "Another account" keeps bunkers beside it, with notifications for all of them while the app is open.
- **Private posts** (a Marmot chat's ⋯ menu, experimental): posts only the group's members can read.
- **Sync** (chat list and Settings): Marmot messages on all your devices. Sync passes data between devices, it isn't cloud storage: each device keeps its own copy, and the relay (Evolu's test relay today) may delete what it holds. When you sign out, you choose whether the chats stay in the browser.
- **On this device** (a chat's ⋯ menu): the space chats take, and the offline cache.
- **Settings** (⚙): the theme, sync, and the chat's parameters.

## The kit comes from its live CDN
The app loads stufftr from the kit's CDN at `https://stufftr.org/kit/` (the `split/` parts, `pwa-sw.js`, `ui.css`), which the kit rebuilds on every merge to its `main`. A kit fix reaches the app without a change here; a kit bug reaches it just as fast. The service worker fetches these files from the network first and uses its cache only offline.

When the app has more users, it can pin a kit version again (a versioned CDN path, stufftr-org/kit#642).

## Run it
Any static server from the repo root, e.g. `python3 -m http.server 8080`, then open http://localhost:8080/. GitHub Pages serves `main` at app.stufftr.org.

## The code
`app.js` wires the menu, the accounts and what is open; `manifests.js` is "My manifests", `manifestView.js` the view of an open one, `route.js` the address, `signOut.js` the question after signing out.
