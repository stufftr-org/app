// The app (plain JavaScript, stufftr's split modules from the kit's CDN): one menu (<str-app-nav>)
// for the chats and the user's manifests, and beside it what is open: a chat (<str-chat>) or a manifest
// (manifestView.js). This file wires them, with several accounts, notifications and the settings.
import {
  accountChat,
  allowNotifications,
  browserChatSigner,
  bunkerBackend,
  canSaveChat,
  chatEntryId,
  chatEntryTarget,
  chatHistoryPart,
  closeChat,
  connectBunker,
  createAccounts,
  fetchProfiles,
  followColorScheme,
  followPageSigner,
  forgetChat,
  nameOf,
  notificationsAllowed,
  pageBackend,
  pictureOf,
  saveChat,
  showNotifications,
  startChatHistory,
  startOfflineCache,
} from 'https://stufftr.org/kit/split/chat.js';
import { registerServiceWorker } from 'https://stufftr.org/kit/split/pwa.js';
import { DEFAULT_SYNC_PARTS, spaceRows, startEvolustrSync } from 'https://stufftr.org/kit/split/sync.js';
import { createManifests, MANIFESTS_SYNC_PART, readManifest } from './manifests.js';
import { createManifestView, loadKit } from './manifestView.js';
import { readRoute, routeHash } from './route.js';
import { createSignOut } from './signOut.js';

const $ = (id) => document.getElementById(id);
const nav = $('nav');
const chatView = $('chat');
const switcher = $('accounts');
switcher.messages = { add: 'Another account' };

// Where Marmot messages are kept besides this browser (Evolu loads on first use): in the user's own
// sync, once they turn it on, and in a history a chat shares
const openRows = () => spaceRows(['wss://free.evoluhq.com']);
const sync = startEvolustrSync({
  gateways: ['nsite.lol'],
  parts: { ...DEFAULT_SYNC_PARTS, chats: chatHistoryPart(), manifests: MANIFESTS_SYNC_PART },
});
$('sync').sync = sync;
// Turning it on or unlocking asks the signer, whose questions a dialog would cover
$('sync').addEventListener('click', (event) => {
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
      icon: 'icon-192.png',
      isShown: (n) =>
        n.pubkey === accounts.active()?.pubkey &&
        isChatShown() &&
        n.conversation.id === chatView.conversation,
      onClick: ({ pubkey, conversation }) => openConversation(pubkey, conversation.id),
    }),
  ];
  const active = accounts.active();
  showChatsOf(active && chats.get(active.pubkey));
  // Messages that came while another account was signed in
  if (active && accounts.ready(active.pubkey)) void chatView.chat?.unlock();
  await fetchProfiles(accounts.list().map((a) => a.pubkey));
  await showAccounts();
  await showManifests();
}

async function openConversation(pubkey, id) {
  accounts.switchTo(pubkey);
  showChatsOf(chats.get(pubkey));
  open({ chat: id });
}

// What the user picked for the chat, under Settings; the menu's chats get some of it too
const CHAT_OPTIONS = ['mode', 'min-security', 'allow-downgrade', 'plugins'];
const chatOptions = { filter: '', create: 'dm,group,channel', minSecurity: 'public', allowDowngrade: true };
function showChatsOf(chat) {
  // Another account: its chats are others
  if (chatView.chat && chat !== chatView.chat && isChatShown()) open(undefined);
  chatView.chat = chat;
  nav.entryProps = { 'str-chat-list': { chat, ...chatOptions } };
}

// Manifests (the menu calls them pages): the user's own, and one that is only open (from a link, or JSON)
const manifests = createManifests(sync.settings, () => accounts.active()?.pubkey);
let saved = [];
let opened; // `{ id, src }` or `{ id, manifest }`, with its name; not in "My manifests"
let openedCount = 0;
// Each has an id of its own: the menu keeps what it read of a page by its id
const openedAs = (page) => ({ ...page, id: `opened-${++openedCount}` });
const isOpened = (id) => id.startsWith('opened-');
const realSections = new Map(); // by the page's id in the menu
const manifestView = createManifestView({
  sections: (page, list) => {
    realSections.set(menuId(page), list);
    drawMenu();
  },
  named: () => drawMenu(),
});
const menuId = (page) =>
  saved.find((p) => (page.src ? p.src === page.src : p.manifest === page.manifest))?.id ?? page.id;
const CHATS = { id: 'chats', label: 'Chats', icon: '💬', entries: ['str-chat-list'] };
const REMOVE = { id: 'remove', label: 'Remove from my manifests' };
const CLOSE = { id: 'close', label: 'Close' };

function drawMenu() {
  const entry = ({ id, src, manifest, name }, action) => ({
    id,
    ...(src ? { src } : { manifest }),
    // Until a page from a link has loaded
    label: name || 'Manifest',
    icon: isOpened(id) ? '📄' : '🗂️',
    actions: [action],
    sections: realSections.get(id),
  });
  nav.pages = [
    CHATS,
    ...saved.map((page) => entry(page, REMOVE)),
    ...(opened ? [entry(opened, CLOSE)] : []),
  ];
}

async function showManifests() {
  const before = new Map(saved.map((page) => [page.id, page]));
  // The same objects while they are the same pages: an open one isn't drawn again
  saved = (await manifests.list()).map((page) => {
    const known = before.get(page.id);
    return known && known.src === page.src && known.at === page.at ? known : page;
  });
  if (opened && !isOpened(menuId(opened))) opened = undefined;
  drawMenu();
  // Removed on another device, or another account's now
  if (now?.my && !saved.some((page) => page.id === now.my)) open(undefined);
  // A page of this account named in the address, now that it is known
  const route = readRoute(location.hash);
  if (route?.my && now?.my !== route.my) open(route, { push: false });
}

// What is open: a route (route.js), or `{ page, section? }` for JSON that isn't saved
let now;
const isChatShown = () => !!now?.chat;
const pageOf = ({ src, my, page }) => {
  if (page) return opened?.id === page ? opened : undefined;
  if (my) return saved.find((p) => p.id === my);
  // An naddr of the same manifest is another text: a saved one is found by what it was saved with
  return saved.find((p) => p.src === src) ?? (opened?.src === src ? opened : undefined);
};

function open(route, { push = true } = {}) {
  let page;
  if (route && !route.chat) {
    page = pageOf(route);
    if (!page && route.src) {
      opened = openedAs({ src: route.src });
      page = opened;
      drawMenu();
    }
    // Not this account's, or its sync hasn't brought it yet (showManifests opens it then)
    if (!page) {
      open(undefined, { push: false });
      return;
    }
  }
  const wasPage = now && !now.chat;
  now = route;
  document.body.classList.toggle('open', !!route);
  $('page').hidden = !page;
  chatView.hidden = !!page;
  if (page) {
    const id = menuId(page);
    void manifestView.open(Object.assign(page, { saved: !isOpened(id) }), route.section);
    nav.selected = { page: id, ...(route.section ? { section: route.section } : {}) };
  } else {
    if (wasPage) manifestView.leave();
    chatView.conversation = route?.chat;
    chatView.thread = route?.thread;
    nav.selected = route && {
      page: 'chats',
      item: chatEntryId({ conversation: route.chat, thread: route.thread }),
    };
  }
  const hash = routeHash(route);
  if (push && hash !== routeHash(readRoute(location.hash))) {
    history.pushState(null, '', `${location.pathname}${location.search}${hash}`);
  }
}
addEventListener('popstate', () => open(readRoute(location.hash), { push: false }));

/** An entry of the menu as a route */
const routeOf = ({ page, section, item }) => {
  if (page === 'chats') {
    const { conversation, thread } = chatEntryTarget(item ?? '');
    return conversation ? { chat: conversation, thread } : undefined;
  }
  const of = opened?.id === page ? opened : saved.find((p) => p.id === page);
  if (!of) return undefined;
  if (of.src) return { src: of.src, section };
  return isOpened(page) ? { page, section } : { my: page, section };
};
nav.addEventListener('str-menu-open', ({ detail }) => {
  const route = routeOf(detail);
  if (route) open(route);
});
nav.addEventListener('str-menu-action', async ({ detail: { page, action } }) => {
  const isOpen = nav.selected?.page === page;
  if (action === 'close') opened = undefined;
  if (action === 'remove') await manifests.remove(page);
  realSections.delete(page);
  if (isOpen) open(undefined);
  await showManifests();
});

// Pins and folded entries stay on this device
const kept = (name, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(`stufftr-app:${name}`)) ?? fallback;
  } catch {
    return fallback;
  }
};
const keep = (name, value) => localStorage.setItem(`stufftr-app:${name}`, JSON.stringify(value));
nav.pinned = kept('pinned', []);
nav.folded = kept('folded', {});
nav.addEventListener('str-menu-pin', ({ detail }) => keep('pinned', detail.pinned));
nav.addEventListener('str-menu-fold', ({ detail }) => keep('folded', detail.folded));

// The chat: a thread opened in it, a chat started or left, a message found from the menu
chatView.addEventListener('chat-thread', ({ detail: thread }) => {
  if (now?.chat) open({ chat: now.chat, thread: thread || undefined });
});
chatView.addEventListener('chat-open', ({ detail: { id } }) => {
  if (now?.chat && now.chat !== id) open({ chat: id });
});
for (const from of [nav, chatView]) {
  from.addEventListener('chat-left', ({ detail: gone }) => {
    const shown = now?.chat && chatView.chat?.conversation(now.chat);
    const isGone =
      now?.chat === gone.id || (gone.community && shown?.community?.id === gone.community.id);
    if (isGone && gone.closed !== 'deleted') open(undefined);
    else if (now?.chat === gone.id) open(undefined);
  });
}
// The notice above the chats says so while the signer may ask
nav.addEventListener('chat-starting', ({ detail }) => {
  chatOptions.starting = detail;
  showChatsOf(chatView.chat);
});
nav.addEventListener('chat-message', ({ detail: id }) => {
  chatView.updateComplete.then(() => chatView.showMessage?.(id));
});
for (const back of document.querySelectorAll('.back')) {
  back.addEventListener('click', () => open(undefined));
}

// Opening a manifest: a link, pasted JSON, or a file chosen or dropped
const openError = (text) => {
  $('open-error').textContent = text;
  $('open-error').hidden = !text;
};
/** A link or an address in what was pasted, else undefined */
const addressIn = (text) => {
  const trimmed = text.trim();
  if (/^(naddr1[02-9ac-hj-np-z]+|30078:[0-9a-f]{64}:\S+)$/.test(trimmed)) return trimmed;
  const at = trimmed.indexOf('#/manifest/');
  return at >= 0 && !/\s/.test(trimmed) ? readRoute(trimmed.slice(at))?.src : undefined;
};
async function openText(text) {
  openError('');
  const src = addressIn(text);
  if (src) {
    $('open-page').close();
    open({ src });
    return;
  }
  try {
    opened = openedAs(await readManifest(text, await loadKit()));
    drawMenu();
    $('open-page').close();
    const id = menuId(opened);
    open(isOpened(id) ? { page: id } : { my: id });
  } catch (error) {
    openError(error.message);
    if (!$('open-page').open) $('open-page').showModal();
  }
}
$('open-open').addEventListener('click', () => {
  openError('');
  $('open-page').showModal();
});
$('open-form').addEventListener('submit', (event) => {
  event.preventDefault();
  void openText(event.target.elements.text.value);
});
$('open-file').addEventListener('change', async ({ target }) => {
  const [file] = target.files;
  target.value = '';
  if (file) await openText(await file.text());
});
// Dropped anywhere but on the chat, where a file is something to send
const dropsManifest = (event) =>
  event.dataTransfer?.types.includes('Files') && !event.composedPath().includes(chatView);
addEventListener('dragover', (event) => {
  if (dropsManifest(event)) event.preventDefault();
});
addEventListener('drop', async (event) => {
  if (!dropsManifest(event) || event.defaultPrevented) return;
  event.preventDefault();
  const [file] = event.dataTransfer.files;
  if (file) await openText(await file.text());
});
$('add-page').addEventListener('click', async () => {
  const { page } = manifestView;
  if (!page) return;
  const { section } = now ?? {};
  try {
    const id = await manifests.add(page);
    await showManifests();
    const added = saved.find((p) => p.id === id);
    // The page as it is drawn, with what is typed in it
    if (added && page.manifest) added.manifest = page.manifest;
    opened = undefined;
    drawMenu();
    open(page.src ? { src: page.src, section } : { my: id, section });
  } catch (error) {
    alert(`It couldn’t be added: ${error.message}`);
  }
});
// A link to a page here, e.g. in a message, opens in this window
document.addEventListener('click', (event) => {
  const link = event.composedPath().find((e) => e.localName === 'a' && e.href);
  if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey) return;
  const { origin, hash } = new URL(link.href);
  const route = origin === location.origin ? readRoute(hash) : undefined;
  if (!route?.src) return;
  event.preventDefault();
  open(route);
});
manifests.subscribe(() => void showManifests());
drawMenu();
open(readRoute(location.hash), { push: false });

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
  const asked = await chatView.chat?.devices?.ask();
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

// Settings: the theme, notifications, and the chat's parameters
const options = $('options');
let stopScheme = () => {};
const setScheme = (scheme) => {
  stopScheme();
  stopScheme = followColorScheme(scheme);
};
options.elements.scheme.value = localStorage.getItem('stufftr-app:scheme') ?? 'system';
setScheme(options.elements.scheme.value);

options.addEventListener('change', ({ target: { name, value } }) => {
  if (name === 'scheme') {
    localStorage.setItem('stufftr-app:scheme', value);
    setScheme(value);
    return;
  }
  if (CHAT_OPTIONS.includes(name)) chatView.setAttribute(name, value);
  if (name === 'filter' || name === 'create') chatOptions[name] = value;
  if (name === 'min-security') chatOptions.minSecurity = value;
  if (name === 'allow-downgrade') chatOptions.allowDowngrade = value !== 'false';
  showChatsOf(chatView.chat);
});

const notify = $('notify');
notify.hidden = notificationsAllowed();
notify.addEventListener('click', async () => {
  notify.hidden = await allowNotifications();
});
$('open-settings').addEventListener('click', () => $('settings').showModal());

registerServiceWorker('sw.js');
