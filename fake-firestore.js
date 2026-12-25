// A tiny in-memory stand-in for the parts of the Firestore Admin API the org service uses:
// collection/doc paths, get/set(merge)/delete, where("f","==",v), auto ids. Enough to exercise
// permissions and tenant isolation in plain node without the emulator.
function makeDb() {
  const store = new Map(); let seq = 0;
  const clone = (v) => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));
  const snap = (path) => { const d = store.get(path); return { exists: d !== undefined, id: path.split("/").pop(), data: () => clone(d), ref: docRef(path) }; };
  function docRef(path) {
    return {
      id: path.split("/").pop(), path,
      collection: (c) => colRef(`${path}/${c}`),
      get: async () => snap(path),
      set: async (v, opt) => { store.set(path, opt && opt.merge ? { ...(store.get(path) || {}), ...clone(v) } : clone(v)); },
      update: async (v) => { if (!store.has(path)) throw new Error("no doc " + path); store.set(path, { ...store.get(path), ...clone(v) }); },
      delete: async () => { store.delete(path); }
    };
  }
  function query(path, filters) {
    return {
      where: (f, op, v) => { if (op !== "==") throw new Error("only == supported"); return query(path, [...filters, [f, v]]); },
      get: async () => {
        const depth = path.split("/").length + 1, docs = [];
        for (const k of store.keys()) if (k.startsWith(path + "/") && k.split("/").length === depth) { const d = store.get(k); if (filters.every(([f, v]) => d[f] === v)) docs.push(snap(k)); }
        return { docs, empty: !docs.length, size: docs.length, forEach: (fn) => docs.forEach(fn) };
      }
    };
  }
  function colRef(path) { const q = query(path, []); return { ...q, path, doc: (id) => docRef(`${path}/${id || "auto" + String(++seq).padStart(6, "0")}`) }; }
  return { collection: (c) => colRef(c), _store: store };
}
module.exports = { makeDb };
