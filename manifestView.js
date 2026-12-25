// The view of an open manifest: <str-dashboard> for one with sections, <str-post> for a post type.
// Its code loads with the first one.

const KIT = 'https://stufftr.org/kit/split/';
let loading;
/** The kit's parts for pages, once */
export const loadKit = () => {
  loading ??= Promise.all(['base', 'plugins', 'dashboard'].map((part) => import(`${KIT}${part}.js`)))
    .then((parts) => Object.assign({}, ...parts))
    .catch((error) => {
      loading = undefined; // offline: the next page tries again
      throw error;
    });
  return loading;
};

const $ = (id) => document.getElementById(id);

/** `sections(page, list)`: the open page's real sections; `named(page)`: its name is known */
export function createManifestView({ sections, named }) {
  let shown; // the page as it was opened
  let element;
  let opens = 0;

  const say = (text) => {
    $('page-message').textContent = text;
    $('page-message').hidden = !text;
  };

  return {
    /** `page`: `{ src }` or `{ manifest }`, `name`, `saved`; `section`: only that one */
    open: async (page, section) => {
      const isSame = shown && shown.src === page.src && shown.manifest === page.manifest;
      const own = ++opens;
      $('add-page').hidden = !!page.saved;
      $('page-name').textContent = page.name ?? '';
      if (isSame && element) {
        element.section = section ?? [];
        return;
      }
      shown = page;
      element = undefined;
      $('page-content').replaceChildren();
      const isFile = !!page.manifest;
      say('Loading…');
      try {
        const kit = await loadKit();
        const envelope = page.manifest ?? (await kit.fetchManifestAt(page.src).catch(() => undefined));
        const loaded = isFile
          ? await kit.loadForRender(envelope, { resolve: (ref) => kit.fetchManifestAt(ref) })
          : undefined;
        if (own !== opens) return;
        const isForm = !!envelope?.body && kit.isPostType(envelope);
        element = document.createElement(isForm ? 'str-post' : 'str-dashboard');
        // A page that isn't found says so itself, and asks about the relays its link names
        const source = isFile
          ? { manifest: page.manifest }
          : isForm
            ? { postType: page.src }
            : { src: page.src };
        // Two files may have the same id, under which values are kept: one could read the other's
        const nowhere = Object.keys(loaded?.persist ?? {}).map((pointer) => [pointer, null]);
        Object.assign(
          element,
          source,
          isForm
            ? { mode: 'compose' }
            : { anchors: false, section: section ?? [], persist: Object.fromEntries(nowhere) }
        );
        element.addEventListener('str-sections', (e) => {
          // With only one of them open it tells of that one
          if (shown === page && !element?.section?.length) sections(page, e.detail.sections);
        });
        if (!page.name && envelope?.metadata?.name) {
          page.name = envelope.metadata.name;
          named(page);
        }
        $('page-name').textContent = page.name ?? '';
        say('');
        $('page-content').replaceChildren(element);
      } catch {
        if (own === opens) say('The manifest couldn’t load. Check your connection and open it again.');
        shown = undefined;
      }
    },
    /** Something else is open: what is typed in the page stays until another page opens */
    leave: () => {
      opens += 1;
    },
    get page() {
      return shown;
    },
  };
}
