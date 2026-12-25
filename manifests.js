// "My manifests": the ones the user added, each a setting of its own. With sync on they are
// in the user's private space (Evolu, encrypted), so all their devices have the same ones.

export const PREFIX = 'stufftr-app:manifest:';
/** What <str-post-sync> lists under "What syncs" */
export const MANIFESTS_SYNC_PART = {
  label: 'My manifests',
  settings: (name) => name.startsWith(PREFIX),
};

/** Bigger files aren't read; the kit's own limits come after */
const MAX_BYTES = 1_000_000;

/** `pubkey()`: whose manifests; nobody's are this device's, and everyone here sees them */
export function createManifests(settings, pubkey) {
  const nameOf = (id) => `${PREFIX}${pubkey() ?? 'nobody'}:${id}`;
  const own = () => [`${PREFIX}nobody:`, `${PREFIX}${pubkey() ?? 'nobody'}:`];
  const all = async () =>
    Object.entries(await settings.all()).flatMap(([name, value]) => {
      const prefix = own().find((p) => name.startsWith(p));
      const isEntry = value && (value.src || value.manifest);
      return prefix && isEntry ? [{ ...value, id: name.slice(prefix.length), name: value.name, key: name }] : [];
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
      const entry = { at: Date.now(), name: name ?? '', ...(src ? { src } : { manifest }) };
      const kept = await settings.set(nameOf(id), entry);
      if (!kept.success) throw kept.error;
      return id;
    },
    remove: async (id) => {
      const entry = (await all()).find((p) => p.id === id);
      if (entry) await settings.remove(entry.key);
    },
    subscribe: settings.subscribe,
  };
}

/** What is wrong, and where, e.g. "'metadata.name' is missing" */
function problemOf({ code, path, keyword, limit, detail }) {
  const name = path?.slice(1).replaceAll('/', '.');
  const at = name ? `'${name}'` : 'the manifest';
  if (code === 'format') return "'body' is missing, or isn't a list";
  if (code === 'body-format') return "the format in 'body' isn't supported, or is another version";
  if (code === 'too-large' || code === 'too-deep') return `${at} is too big (limit: ${detail ?? limit})`;
  if (code !== 'schema') return `${at}: ${code}${detail ? ` (${detail})` : ''}`;
  if (keyword === 'required') return `${[limit].flat().map((key) => `'${key}'`).join(', ')} missing in ${at}`;
  return `${at} doesn't match ${keyword}: ${JSON.stringify(limit)}`;
}

/** Text as a manifest to open: `{ manifest, name }`; throws an Error to show */
export async function readManifest(text, { findJsonObject, loadForRender, fetchManifestAt }) {
  if (text.length > MAX_BYTES) throw new Error('Too big: a manifest can have up to 1 MB.');
  const found = findJsonObject(text);
  if (!found.success) throw new Error('Wrong format: not valid JSON.');
  const loaded = await loadForRender(found.data, { resolve: (ref) => fetchManifestAt(ref) });
  if (!loaded.spec) {
    const fatal = loaded.issues.filter((issue) => issue.severity === 'fatal');
    const why = fatal.slice(0, 3).map(problemOf).join('; ');
    throw new Error(why ? `Wrong format: ${why}.` : 'Wrong format.');
  }
  return { manifest: found.data, name: loaded.merged?.metadata?.name ?? '' };
}
