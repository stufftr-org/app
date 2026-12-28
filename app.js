// The app (plain JavaScript, stufftr's split modules from the kit's CDN). What it shows is a manifest,
// app.json: the menu, and beside it an open chat or manifest. What is open is in the address
// (`#chat=…`, `#manifest=…&section=…`), so this file opens something by changing it. The rest here is
// what a manifest can't be: several accounts, sync, notifications, signing out and the install.
import {
  accountChat,
  allowNotifications,
  browserChatSigner,
  bunkerBackend,
  canSaveChat,
  chatHistoryPart,
  chatSyncPart,
  closeChat,
  connectBunker,
  createAccounts,
  fetchProfiles,
  followPageSigner,
  forgetChat,
  nameOf,
  notificationsAllowed,
  pageBackend,
  pictureOf,
  saveChat,
  setPageChat,
  shareIntoChat,
  showNotifications,
  startChatHistory,
  startOfflineCache,
} from 'https://stufftr.org/kit/split/chat.js';
import {
  manifestLink,
  readManifestLink,
  registerManifestOpener,
  registerAddressKeeper,
  registerManifestAt,
  saveManifestDraft,
} from 'https://stufftr.org/kit/split/dashboard.js';
import { shareIntoPost } from 'https://stufftr.org/kit/split/base.js';
import 'https://stufftr.org/kit/split/plugins.js';
import 'https://stufftr.org/kit/split/dashboard-editor.js';
import {
  registerServiceWorker,
  registerShareAction,
  sharedText,
} from 'https://stufftr.org/kit/split/pwa.js';
import { DEFAULT_SYNC_PARTS, spaceRows, startEvolustrSync } from 'https://stufftr.org/kit/split/sync.js';
import { createSignOut } from './signOut.js';

const $ = (id) => document.getElementById(id);
const switcher = $('accounts');
switcher.messages = { add: 'Another account' };
setPageChat(undefined); // the active account's, once it is known (update)

// Where Marmot messages are kept besides this browser (Evolu loads on first use): in the user's own
// sync, once they turn it on, and in a history a chat shares
const openRows = () => spaceRows(['wss://free.evoluhq.com']);
const sync = startEvolustrSync({
  gateways: ['nsite.lol'],
  parts: { ...DEFAULT_SYNC_PARTS, chats: chatHistoryPart(), chatSettings: chatSyncPart() },
});
// Turning it on or unlocking asks the signer, whose questions a dialog would cover
$('kept').addEventListener('click', (event) => {
  if (event.composedPath().some((e) => e.part?.contains('primary'))) $('settings').close();
});
startChatHistory({ open: openRows, sync });
// Profiles, follow lists and relay lists, offline too; "On this device" shows them with limits
startOfflineCache({ plan: { kinds: [0, 3, 10002] } });

// Accounts: the page's signer has one at a time, each bunker answers for its own
const openPage = (url) => window.open(url, '_blank', 'noopener');
const accounts = createAccounts({
  backends: [pageBackend(browserChatSigner()), bunkerBackend(openPage)],
  storage: localStorage,
});
const chats = new Map(); // by pubkey
let stops = [];
let others = []; // accounts that stay when one more signs in

const openChat = async ({ pubkey }) => {
  const chat = await accountChat(pubkey, accounts.signer(pubkey)).catch(() => undefined);
  if (!accounts.list().some((a) => a.pubkey === pubkey)) await closeChat(pubkey);
  else if (chat) chats.set(pubkey, chat);
};

async function showAccounts() {
  const active = accounts.active();
  const items = await Promise.all(
    accounts.list().map(async ({ pubkey }) => {
      const chat = chats.get(pubkey);
      const unread = (await chat?.list())?.reduce((sum, c) => sum + c.unread, 0) ?? 0;
      return {
        id: pubkey,
        name: nameOf(pubkey),
        picture: pictureOf(pubkey),
        unread: unread + (chat?.locked() ?? 0),
        detail: accounts.ready(pubkey) ? '' : 'Switch to it in your signer to write',
      };
    })
  );
  if (items.length !== accounts.list().length) return; // changed meanwhile: shown again
  switcher.accounts = items;
  switcher.active = active?.pubkey ?? '';
  // With one account, the signer's widget is all it needs
  const signedIn = document.body.classList.contains('signed-in');
  switcher.hidden = items.length === 0 || (items.length === 1 && signedIn);
  // Signed out, the widget's sign-in is the only one: another account comes after the first
  $('open-accounts').hidden = items.length === 0;
}

const leave = createSignOut({ canSaveChat, saveChat, forgetChat, closeChat });

async function update() {
  // Removed, or signed out
  for (const pubkey of chats.keys()) {
    if (accounts.list().some((a) => a.pubkey === pubkey)) continue;
    chats.delete(pubkey);
    // Another account is being added: the ones before come back
    if (others.some((a) => a.pubkey === pubkey)) void closeChat(pubkey);
    else leave(pubkey);
  }
  await Promise.all(accounts.list().map(openChat));
  for (const stop of stops) stop();
  const all = [...chats.values()];
  stops = [
    ...all.map((chat) => chat.subscribe(() => void showAccounts())),
    showNotifications(all, {
      icon: 'stufftr-192.png',
      isShown: (n) =>
        n.pubkey === accounts.active()?.pubkey && n.conversation.id === openIn('chat'),
      onClick: ({ pubkey, conversation }) => openConversation(pubkey, conversation.id),
    }),
  ];
  const active = accounts.active();
  const chat = active && chats.get(active.pubkey);
  setPageChat(chat);
  // Messages that came while another account was signed in
  if (active && accounts.ready(active.pubkey)) void chat?.unlock();
  await fetchProfiles(accounts.list().map((a) => a.pubkey));
  await showAccounts();
}

function openConversation(pubkey, id) {
  accounts.switchTo(pubkey);
  setPageChat(chats.get(pubkey));
  open({ chat: id });
}

// What is open is in the address: app.json's state follows it, and Back and a reload work
registerAddressKeeper();
const openIn = (name) => new URLSearchParams(location.hash.slice(1)).get(name) ?? '';
/** Opens `{ chat }` or `{ manifest }`; `{}`: only the menu */
const open = (what) => {
  location.hash = new URLSearchParams(what);
};

// A link with the manifest itself in it (from an AI chat, a draft page): shown, nothing kept
const linked = new Map(); // by its text in the address
async function openLinked() {
  const text = openIn('manifest');
  if (text && !linked.has(text)) {
    const read = await readManifestLink(location.href);
    if (read && !read.success) {
      open({});
      alert(read.error.message);
    } else if (read?.data.manifest) {
      linked.set(text, read.data.manifest);
      registerManifestAt(text, read.data.manifest);
    }
  }
  $('linked').hidden = !linked.has(openIn('manifest'));
}
addEventListener('popstate', () => void openLinked());
$('keep-linked').addEventListener('click', async () => {
  const manifest = linked.get(openIn('manifest'));
  const address = await saveManifestDraft(manifest);
  if (address) open({ manifest: address });
  else alert(manifest.id ? 'Sign in first: a draft is kept with your account.' : 'Wrong format: the manifest has no "id".');
});

// A manifest edited here (its "⋯") and saved as a draft: that draft opens
addEventListener('str-manifest-draft', (event) => open({ manifest: event.detail.address }));

// "Open" on a manifest somebody sent in a chat: as such a link does
registerManifestOpener(async (what) => {
  location.href = await manifestLink(location.href, what.manifest ?? what.address);
});

// A manifest's file dropped anywhere opens as such a link does; what takes files itself (a chat, a
// form) got them first
addEventListener('dragover', (event) => {
  if (event.dataTransfer?.types.includes('Files')) event.preventDefault();
});
addEventListener('drop', async (event) => {
  const [file] = event.dataTransfer?.files ?? [];
  if (!file || event.defaultPrevented) return;
  event.preventDefault();
  try {
    location.href = await manifestLink(location.href, JSON.parse(await file.text()));
  } catch (error) {
    alert(`Wrong format: ${file.name} isn't JSON (${error.message}).`);
  }
});

// The app and its settings, once what the address names is known
async function start() {
  const manifestOf = (file) => fetch(file).then((response) => response.json());
  const [manifest, settings] = await Promise.all([
    manifestOf('app.json'),
    manifestOf('settings.json'),
    openLinked(),
  ]);
  const persist = { '/chat': 'address', '/manifest': 'address', '/section': 'address' };
  Object.assign($('app'), { persist, manifest });
  $('kept').manifest = settings;
}
void start();

// Where the signer's widget is (see the page's styles)
const placeSigner = ({ loggedIn }) => {
  document.body.classList.toggle('signed-in', loggedIn);
  document.body.classList.toggle('signed-out', !loggedIn);
  if (loggedIn) for (const account of others.splice(0)) accounts.add(account);
  void showAccounts();
};
if (window.NostrBridge) {
  placeSigner(window.NostrBridge.getAuthState());
  window.NostrBridge.onAuthChange(placeSigner);
}

accounts.subscribe(() => void update());
followPageSigner(accounts);
void update();

switcher.addEventListener('account-select', (e) => accounts.switchTo(e.detail));
switcher.addEventListener('account-add', () => $('add-account').showModal());
switcher.addEventListener('account-remove', async (e) => {
  const pubkey = e.detail;
  if (!confirm(`Remove ${nameOf(pubkey)} from this device?`)) return;
  if (window.NostrBridge?.getAuthState().pubkey === pubkey) await window.NostrBridge.logout();
  accounts.remove(pubkey);
});

$('get-chats').addEventListener('click', async () => {
  $('settings').close();
  const asked = await chats.get(accounts.active()?.pubkey)?.devices?.ask();
  if (asked && !asked.success) alert(asked.error.message);
});
$('open-accounts').addEventListener('click', () => {
  $('settings').close();
  $('add-account').showModal();
});
$('sign-in').addEventListener('click', async () => {
  $('add-account').close();
  // The signer has one account at a time: the ones it had are listed again after the sign-in
  if (window.NostrBridge?.getAuthState().loggedIn) {
    others = [...accounts.list()];
    await window.NostrBridge.logout();
  }
  await window.NostrBridge?.login();
});
$('bunker').addEventListener('submit', async (event) => {
  event.preventDefault();
  const error = $('bunker-error');
  error.hidden = true;
  try {
    const account = await connectBunker(new FormData(event.target).get('address'), openPage);
    accounts.add(account);
    accounts.switchTo(account.pubkey);
    $('add-account').close();
  } catch (e) {
    error.textContent = e.message ?? String(e);
    error.hidden = false;
  }
});

// The theme's light or dark, for the page before the kit has loaded (index.html)
new MutationObserver(() => {
  localStorage.setItem('stufftr-app:dark', document.documentElement.classList.contains('dark'));
}).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

const notify = $('notify');
notify.hidden = notificationsAllowed();
notify.addEventListener('click', async () => {
  notify.hidden = await allowNotifications();
});
$('open-settings').addEventListener('click', () => $('settings').showModal());

// Something shared from another app (manifest.webmanifest, share_target) becomes the chosen chat's
// draft, or a post to write: nothing is sent by it. It may come before the accounts are back
const chatReady = () =>
  new Promise((resolve) => {
    const look = () => {
      const chat = chats.get(accounts.active()?.pubkey);
      if (chat) resolve(chat);
      else setTimeout(look, 500);
    };
    look();
  });
const received = (shared) => ({
  text: sharedText(shared),
  files: shared.files.map(({ blob, name, type }) => new File([blob], name, { type })),
});
registerShareAction({
  id: 'chat',
  label: 'Send in a chat',
  run: async (shared) => {
    const id = await shareIntoChat(await chatReady(), received(shared));
    if (id) open({ chat: id });
  },
});
registerShareAction({
  id: 'post',
  label: 'Write a post',
  run: (shared) => shareIntoPost(received(shared)),
});
// Asks what to do with it; it takes shares from here on
document.body.append(document.createElement('str-share-chooser'));

registerServiceWorker('sw.js');
