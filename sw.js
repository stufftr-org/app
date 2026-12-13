// The app's service worker: stufftr's parts (@stufftr/pwa). It keeps the app for offline;
// conversations are on the device already. A new version of the page: change 'v1'.
importScripts('vendor/stufftr/pwa-sw.js');

StufftrPwa.startServiceWorker({
  app: 'stufftr-app',
  plan: StufftrPwa.precachePlan(
    [
      'index.html',
      'app.js',
      'manifest.webmanifest',
      'icon-192.png',
      'icon-512.png',
      'vendor/stufftr/ui.css',
      'vendor/stufftr/split/chat.js',
      'vendor/stufftr/split/pwa.js',
      'vendor/stufftr/split/sync.js',
    ],
    'v1',
    'stufftr-app'
  ),
  // The sign-in widget, kept for offline too
  sites: ['https://signer.shardsigner.com/'],
});
