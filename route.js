// What is open, in the page's address: a reload or a link opens it again, Back goes back.
//   #chat=<id>&thread=<id>     a chat (as before)
//   #/manifest/<address>/<section>  a published manifest: 30078:<pubkey>:<d> or naddr1…
//   #/my/<id>/<section>         a manifest saved from JSON, on this account's devices only

const decode = (text) => {
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
};
const path = (kind, id, section) =>
  `#/${kind}/${encodeURIComponent(id)}${section ? `/${encodeURIComponent(section)}` : ''}`;

/** `{ chat, thread? }`, `{ src, section? }`, `{ my, section? }`; undefined for anything else */
export function readRoute(hash) {
  if (hash.startsWith('#chat=')) {
    const [chat, thread] = hash.slice('#chat='.length).split('&thread=').map(decode);
    return chat ? { chat, thread } : undefined;
  }
  const [, kind, id, section] = hash.split('/');
  if (!id || !hash.startsWith('#/')) return undefined;
  const at = { ...(section ? { section: decode(section) } : {}) };
  if (kind === 'manifest') return { src: decode(id), ...at };
  return kind === 'my' ? { my: decode(id), ...at } : undefined;
}

export function routeHash({ chat, thread, src, my, section } = {}) {
  // Behind a # an invite link has its secret: the browser's history mustn't keep it
  if (chat && !chat.includes('#')) {
    return `#chat=${encodeURIComponent(chat)}${thread ? `&thread=${encodeURIComponent(thread)}` : ''}`;
  }
  if (src) return path('manifest', src, section);
  return my ? path('my', my, section) : '';
}
