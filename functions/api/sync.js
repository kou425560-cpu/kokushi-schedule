// functions/api/sync.js
export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const key = url.searchParams.get('key');
  if (!key) return Response.json({ error: 'key required' }, { status: 400 });

  await env.DB.prepare(
    'CREATE TABLE IF NOT EXISTS sync_store (sync_key TEXT PRIMARY KEY, payload TEXT, updated_at INTEGER)'
  ).run();

  const row = await env.DB.prepare(
    'SELECT payload, updated_at FROM sync_store WHERE sync_key = ?'
  ).bind(key).first();

  if (!row) return Response.json({ found: false });
  return Response.json({ found: true, data: JSON.parse(row.payload), updatedAt: row.updated_at });
}

export async function onRequestPost({ request, env }) {
  const url = new URL(request.url);
  const key = url.searchParams.get('key');
  if (!key) return Response.json({ error: 'key required' }, { status: 400 });

  const body = await request.json();
  const now = Date.now();

  await env.DB.prepare(
    'CREATE TABLE IF NOT EXISTS sync_store (sync_key TEXT PRIMARY KEY, payload TEXT, updated_at INTEGER)'
  ).run();

  await env.DB.prepare(
    `INSERT INTO sync_store (sync_key, payload, updated_at) VALUES (?, ?, ?)
     ON CONFLICT(sync_key) DO UPDATE SET payload = excluded.payload, updated_at = excluded.updated_at`
  ).bind(key, JSON.stringify(body), now).run();

  return Response.json({ ok: true, updatedAt: now });
}
