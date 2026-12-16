// Nachgebautes Cloudflare-D1 auf node:sqlite (nur was der Worker braucht).
import { DatabaseSync } from "node:sqlite";

export function fakeD1() {
  const db = new DatabaseSync(":memory:");
  const stmt = (sql, args = []) => ({
    bind: (...a) => stmt(sql, a),
    async run() { const r = db.prepare(sql).run(...args); return { meta: { changes: Number(r.changes) } }; },
    async first() {
      const p = db.prepare(sql);
      if (/\bRETURNING\b/i.test(sql)) { const rows = p.all(...args); return rows[0] ? { ...rows[0] } : null; }
      const r = p.get(...args); return r ? { ...r } : null;
    },
    async all() { return { results: db.prepare(sql).all(...args).map(r => ({ ...r })) }; },
  });
  return { prepare: sql => stmt(sql), _db: db };
}
