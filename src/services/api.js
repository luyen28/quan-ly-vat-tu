const BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

async function request(method, path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Lỗi server')
  return data
}

// ── Assets ──────────────────────────────────────────────────────
export const api = {
  assets: {
    list:   ()       => request('GET',    '/assets'),
    get:    (id)     => request('GET',    `/assets/${id}`),
    create: (body)   => request('POST',   '/assets', body),
    update: (id, body) => request('PUT',  `/assets/${id}`, body),
    delete: (id)     => request('DELETE', `/assets/${id}`),
  },

  maintenance: {
    list:     (assetId) => request('GET',    assetId ? `/maintenance?assetId=${assetId}` : '/maintenance'),
    create:   (body)    => request('POST',   '/maintenance', body),
    update:   (id, body) => request('PUT',  `/maintenance/${id}`, body),
    delete:   (id)      => request('DELETE', `/maintenance/${id}`),
  },

  categories: {
    list:   ()         => request('GET',    '/categories'),
    create: (body)     => request('POST',   '/categories', body),
    update: (id, body) => request('PUT',    `/categories/${id}`, body),
    delete: (id)       => request('DELETE', `/categories/${id}`),
  },
}
