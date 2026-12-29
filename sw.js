// The app's service worker: stufftr's parts (@stufftr/pwa). It keeps the app for offline;
// conversations are on the device already. A new version of the page: change 'v11'.
// The kit comes live from its CDN: listed files and everything under KIT are fetched from the
// network first, the cache is used only offline, so kit fixes arrive without a new version here.
const KIT = 'https://stufftr.org/kit/';
importScripts(`${KIT}pwa-sw.js`);

StufftrPwa.startServiceWorker({
  app: 'stufftr-app',
  plan: StufftrPwa.precachePlan(
    [
      'index.html',
      'app.js',
      'app.json',
      'settings.json',
      'manifest.webmanifest',
      'favicon.svg',
      'stufftr-192.png',
      'stufftr-512.png',
      `${KIT}ui.css`,
      `${KIT}split/ai.js`,
      `${KIT}split/base.js`,
      `${KIT}split/chat.js`,
      `${KIT}split/dashboard.js`,
      `${KIT}split/dashboard-editor.js`,
      `${KIT}split/map.js`,
      `${KIT}split/plugins.js`,
      `${KIT}split/pwa.js`,
      `${KIT}split/sync.js`,
    ],
    'v11',
    'stufftr-app'
  ),
  // The kit's split chunks, and the sign-in widget, kept for offline too
  sites: [KIT, 'https://signer.shardsigner.com/'],
});
