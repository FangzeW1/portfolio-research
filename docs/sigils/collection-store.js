export const COLLECTION_KEY = "sigils-collection-v1";

function browserStorage() {
  try { return globalThis.localStorage || null; } catch { return null; }
}

// Store stable IDs rather than copies of artwork. Redesigns and new catalog
// releases are automatically reflected in a player's existing collection.
export function createCollection(catalog, storage = browserStorage()) {
  const known = new Set(catalog.map(e=>e.id));
  const remembered = new Set();
  let persistent = Boolean(storage);

  function refresh() {
    if (!storage) return;
    try {
      const raw=storage.getItem(COLLECTION_KEY);
      let decoded;
      try { decoded=JSON.parse(raw ?? "[]"); } catch { decoded=[]; }
      if (Array.isArray(decoded)) {
        for (const id of decoded) if (typeof id==="string") remembered.add(id);
      }
    } catch { persistent=false; }
  }

  function ids() {
    refresh();
    return new Set([...remembered].filter(id=>known.has(id)));
  }

  function discover(newIds) {
    refresh();
    let changed=false;
    for (const id of newIds) {
      if (known.has(id) && !remembered.has(id)) {
        remembered.add(id);
        changed=true;
      }
    }
    if (changed && storage) {
      try { storage.setItem(COLLECTION_KEY,JSON.stringify([...remembered])); }
      catch { persistent=false; }
    }
  }

  refresh();
  return { ids, discover, get persistent() { return persistent; } };
}
