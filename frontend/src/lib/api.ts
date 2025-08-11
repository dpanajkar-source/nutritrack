const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
export async function post<T>(path: string, body: any): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })
  if (!res.ok) throw await res.json()
  return res.json()
}