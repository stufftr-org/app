// The app (plain JavaScript, stufftr's split modules from the kit's CDN). What it shows is a manifest,
// app.json: the menu, and beside it an open chat or manifest. What is open is in the address
// (`#chat=…`, `#manifest=…&section=…`), so this file opens something by changing it. The rest here is
// what a manifest can't be: the account, sync, notifications, signing out and the install.
import {
  accountChat,
  allowNotifications,
  browserChatSigner,
  closeChat,
  fetchProfiles,
  leaveChat,
  notificationsAllowed,
  pageBackend,
  setChatAddress,
  setInviteBase,
  setPageChat,
  chatSearch,
  shareIntoChat,
  showNotifications,
  startChatHistory,
  startOfflineCache,
} from 'https://stufftr.org/kit/split/chat.js';
import {
  manifestLink,
  ownPostTypeSearch,
  readManifestLink,
  registerManifestOpener,
  registerAddressKeeper,
  registerManifestAt,
  saveManifestDraft,
} from 'https://stufftr.org/kit/split/dashboard.js';
import { onKnownPublicKeyChange, shareIntoPost } from 'https://stufftr.org/kit/split/base.js';
import 'https://stufftr.org/kit/split/plugins.js';
import 'https://stufftr.org/kit/split/dashboard-editor.js';
import {
  registerServiceWorker,
  registerShareAction,
  sharedText,
} from 'https://stufftr.org/kit/split/pwa.js';
import { keepMapSettingsIn } from 'https://stufftr.org/kit/split/map.js';
import { spaceRows, startEvolustrSync } from 'https://stufftr.org/kit/split/sync.js';
// "Fill with AI" and its settings: small, the rest loads when somebody opens them
import 'https://stufftr.org/kit/split/ai.js';

// Links to a person lead here: the page opens `#chat=npub1…` itself (`<str-chat-new invites>`)
setChatAddress(`${location.origin}/`);

const $ = (id) => document.getElementById(id);
setPageChat(undefined); // the account's, once it is known (follow)
setInviteBase(location.origin); // links to a community made here open here (404.html)

// Where things are kept besides this browser (Evolu loads on first use): in the user's own sync, as
// they choose in Settings (messages only once they do), and in a history a chat shares
const openRows = () => spaceRows(['wss://free.evoluhq.com']);
const sync = startEvolustrSync({ gateways: ['nsite.lol'] });
void keepMapSettingsIn(sync.settings);
// Turning it on or unlocking asks the signer, whose questions a dialog would cover
$('kept').addEventListener('click', (event) => {
  const path = event.composedPath();
  const isSync = path.some((e) => e.localName === 'str-post-sync');
  if (isSync && path.some((e) => e.part?.contains('primary'))) $('settings').close();
});
startChatHistory({ open: openRows, sync });
// Profiles, follow lists and relay lists of everybody seen, offline too, so names show at once; "On
// this device" shows them with limits
startOfflineCache({ plan: { kinds: [0, 3, 10002], seen: true } });

// The account: whoever is signed in with the page's signer, where another one is added and chosen
const signers = pageBackend(browserChatSigner());
let account;
let chat;
let stopNotifications = () => {};

async function follow(pubkey) {
  if (pubkey === account) return;
  const before = account;
  account = pubkey;
  chat = undefined;
  setPageChat(undefined);
  stopNotifications();
  if (before && openIn('chat')) open({}); // the account before's
  if (before && pubkey) void closeChat(before);
  else if (before) void leaveChat(before); // asks what happens to its chats
  if (!pubkey) return;
  const opened = await accountChat(pubkey, signers.signer({ pubkey, via: 'page' })).catch(() => undefined);
  if (account !== pubkey || !opened) return; // another one was chosen meanwhile
  chat = opened;
  setPageChat(chat);
  stopNotifications = showNotifications([chat], {
    icon: 'stufftr-192.png',
    isShown: ({ conversation }) => conversation.id === openIn('chat'),
    onClick: ({ conversation }) => open({ chat: conversation.id }),
  });
  // Messages that came while nobody, or another account, was signed in
  void chat.unlock();
  void fetchProfiles([pubkey]);
}

// What is open is in the address: app.json's state follows it, and Back and a reload work
registerAddressKeeper();
const openIn = (name) => new URLSearchParams(location.hash.slice(1)).get(name) ?? '';
/** The account's chat, once somebody is signed in */
const chatReady = () =>
  new Promise((resolve) => {
    const look = () => {
      if (chat) resolve(chat);
      else setTimeout(look, 500);
    };
    look();
  });
/** Opens `{ chat }`, `{ manifest }` or `{ openPost }`; `{}`: only the menu */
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
  $('settings').close(); // from a draft in it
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
  // The group's space with its manifest: without it, a reload would post to everyone by default
  const persist = { '/chat': 'address', '/manifest': 'address', '/section': 'address', '/space': 'address', '/openPost': 'address' };
  Object.assign($('app'), { persist, manifest });
  $('kept').manifest = settings;
}
void start();
// An invite link to a community (404.html hands it over): joined, its channel opens
$('invite').addEventListener('chat-select', (event) => open({ chat: event.detail.id }));

// Where the signer's widget is (see the page's styles)
const placeSigner = ({ loggedIn, pubkey }) => {
  document.body.classList.toggle('signed-in', loggedIn);
  document.body.classList.toggle('signed-out', !loggedIn);
  void follow(loggedIn ? pubkey : undefined);
};
// An extension says who it is once something asks it
onKnownPublicKeyChange((pubkey) => void follow(pubkey));
if (window.NostrBridge) {
  placeSigner(window.NostrBridge.getAuthState());
  window.NostrBridge.onAuthChange(placeSigner);
}

$('get-chats').addEventListener('click', async () => {
  $('settings').close();
  const asked = await chat?.devices?.ask();
  if (asked && !asked.success) alert(asked.error.message);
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

// Something shared from another app (manifest.webmanifest, share_target) becomes the draft of a chat
// or of a post of one's own types, found by one search, or a note: nothing is sent by it. It may come before the account is back
const received = (shared) => ({
  text: sharedText(shared),
  files: shared.files.map(({ blob, name, type }) => new File([blob], name, { type })),
});
registerShareAction({
  id: 'chat',
  label: 'Send in a chat',
  search: { ...chatSearch(), near: async (query) => chatSearch(await chatReady()).near(query) },
  run: async (shared, found) => {
    const id = await shareIntoChat(await chatReady(), received(shared), undefined, found?.id);
    if (id) open({ chat: id });
  },
});
registerShareAction({
  id: 'post-type',
  label: 'Your post types',
  search: ownPostTypeSearch(),
  run: (shared, found) => shareIntoPost(received(shared), { postType: found.id, heading: found.label }),
});
registerShareAction({
  id: 'post',
  label: 'Write a post',
  run: (shared) => shareIntoPost(received(shared)),
});
// Asks what to do with it; it takes shares from here on
document.body.append(document.createElement('str-share-chooser'));

registerServiceWorker('sw.js');
