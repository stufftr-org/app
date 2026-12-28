// After signing out the user says what happens to the account's chats: they stay in this browser, or
// go (with sync on, to the user's sync first). Closing the dialog keeps them.

const $ = (id) => document.getElementById(id);

/** What it needs of the chat; returns what to call with the pubkey of an account that signed out */
export function createSignOut({ canSaveChat, saveChat, forgetChat, closeChat }) {
  const dialog = $('signed-out');
  const leaving = new Set();
  dialog.addEventListener('close', () => {
    for (const pubkey of leaving) void closeChat(pubkey);
    leaving.clear();
  });
  $('keep').addEventListener('click', () => dialog.close());
  $('forget').addEventListener('click', async ({ target }) => {
    // Moving them to the sync, or taking them out, can take a while
    const label = target.textContent;
    target.disabled = $('keep').disabled = true;
    target.textContent = 'Removing… this can take a minute';
    await new Promise(requestAnimationFrame);
    for (const pubkey of [...leaving]) {
      if (!canSaveChat(pubkey)) await forgetChat(pubkey);
      else if (!(await saveChat(pubkey)).success) continue; // still here: said below
      leaving.delete(pubkey);
    }
    target.disabled = $('keep').disabled = false;
    target.textContent = label;
    $('leaving-error').hidden = leaving.size === 0;
    if (leaving.size === 0) dialog.close();
  });
  return (pubkey) => {
    leaving.add(pubkey);
    const syncs = [...leaving].some(canSaveChat);
    $('leaving-synced').hidden = !syncs;
    $('leaving-only-here').hidden = syncs;
    $('leaving-error').hidden = true;
    if (!dialog.open) dialog.showModal();
  };
}
