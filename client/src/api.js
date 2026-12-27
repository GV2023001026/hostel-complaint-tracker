export async function api(path = '', options = {}) {
  const res = await fetch(`/api/complaints${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (res.status === 204) return null;

  const data = await res.json().catch(() => null);
  if (!res.ok || data === null) throw new Error(data?.error || 'Cannot reach the server');
  return data;
}
