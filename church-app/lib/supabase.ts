// Supabase over its REST API: no client library, no polyfills.
// The app only reads public tables and adds inquiries; the database's
// row-level security (supabase/schema.sql) is what enforces that.

const url = process.env.EXPO_PUBLIC_SUPABASE_URL?.replace(/\/$/, '');
const key = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

export const supabaseConfigured = Boolean(url && key);

const headers = () => ({
  apikey: key!,
  Authorization: `Bearer ${key}`,
  'Content-Type': 'application/json',
});

/** GET /rest/v1/<table>?<query>, e.g. select('announcements', 'select=*&order=created_at.desc') */
export async function select<T>(table: string, query: string): Promise<T[]> {
  if (!supabaseConfigured) throw new Error('Supabase is not configured');
  const res = await fetch(`${url}/rest/v1/${table}?${query}`, { headers: headers() });
  if (!res.ok) throw new Error(`${table}: ${res.status}`);
  return res.json();
}

export async function insert(table: string, row: Record<string, unknown>): Promise<void> {
  if (!supabaseConfigured) throw new Error('Supabase is not configured');
  const res = await fetch(`${url}/rest/v1/${table}`, {
    method: 'POST',
    headers: { ...headers(), Prefer: 'return=minimal' },
    body: JSON.stringify(row),
  });
  if (!res.ok) throw new Error(`${table}: ${res.status} ${await res.text()}`);
}
