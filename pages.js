// "My pages": pages and post types the user added, each a setting of its own. With sync on they are
// in the user's private space (Evolu, encrypted), so all their devices have the same ones.

export const PAGE_PREFIX = 'stufftr-app:page:';
/** What <str-post-sync> lists under "What syncs" */
export const PAGES_SYNC_PART = {
  label: 'My pages',
  settings: (name) => name.startsWith(PAGE_PREFIX),
};

/** Bigger files aren't read; the kit's own limits come after */
const MAX_BYTES = 1_000_000;

/** `pubkey()`: whose pages; nobody's are this device's, and everyone here sees them */
export function createPages(settings, pubkey) {
  const nameOf = (id) => `${PAGE_PREFIX}${pubkey() ?? 'nobody'}:${id}`;
  const own = () => [`${PAGE_PREFIX}nobody:`, `${PAGE_PREFIX}${pubkey() ?? 'nobody'}:`];
  const all = async () =>
    Object.entries(await settings.all()).flatMap(([name, value]) => {
      const prefix = own().find((p) => name.startsWith(p));
      const isPage = value && (value.src || value.manifest);
      return prefix && isPage ? [{ ...value, id: name.slice(prefix.length), name: value.name, key: name }] : [];
    });
  return {
    list: async () => (await all()).sort((a, b) => (a.at ?? 0) - (b.at ?? 0)),
    /** Adds it, or answers the one that is there already; throws what the store says */
    add: async ({ src, manifest, name }) => {
      const same = (await all()).find((p) =>
        src ? p.src === src : JSON.stringify(p.manifest) === JSON.stringify(manifest)
      );
      if (same) return same.id;
      const id = crypto.randomUUID();
      const page = { at: Date.now(), name: name ?? '', ...(src ? { src } : { manifest }) };
      const kept = await settings.set(nameOf(id), page);
      if (!kept.success) throw kept.error;
      return id;
    },
    remove: async (id) => {
      const page = (await all()).find((p) => p.id === id);
      if (page) await settings.remove(page.key);
    },
    subscribe: settings.subscribe,
  };
}

/** What is wrong with a manifest that can't be opened, in plain words */
function problemOf({ code, path, limit }) {
  const at = path ? ` (at ${path})` : '';
  if (code === 'format') return "This is JSON, but not a stufftr page or form: it has no 'body'.";
  if (code === 'body-format') return 'It is made for another version of stufftr, which this app can’t draw.';
  if (code === 'too-large' || code === 'too-deep') return `It is too big to open${at}.`;
  if (code === 'schema' && Array.isArray(limit)) return `Something is missing${at}: ${limit.join(', ')}.`;
  return `Something in it is wrong${at}: ${code}.`;
}

/** Text as a manifest to open: `{ manifest, name }`; throws an Error to show */
export async function readManifest(text, { findJsonObject, loadForRender, fetchManifestAt }) {
  if (text.length > MAX_BYTES) throw new Error('This is too big for a page.');
  const found = findJsonObject(text);
  if (!found.success) throw new Error('This isn’t JSON. Copy all of it, from the first { to the last }.');
  const loaded = await loadForRender(found.data, { resolve: (ref) => fetchManifestAt(ref) });
  if (!loaded.spec) {
    const fatal = loaded.issues.filter((issue) => issue.severity === 'fatal');
    throw new Error(fatal.slice(0, 3).map(problemOf).join(' ') || 'This can’t be opened.');
  }
  return { manifest: found.data, name: loaded.merged?.metadata?.name ?? '' };
}
