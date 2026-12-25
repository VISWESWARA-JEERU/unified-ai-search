const baseUrl = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')
const demoMode = (import.meta.env.VITE_API_MODE || 'demo').toLowerCase() === 'demo'

export function isDemoMode() {
  return demoMode
}

export async function apiRequest(path, options = {}) {
  if (!baseUrl) {
    throw new Error('Backend API is not configured.')
  }

  const response = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })

  if (!response.ok) {
    let detail = `Request failed with status ${response.status}.`
    try {
      const body = await response.json()
      detail = body.detail || body.message || detail
    } catch {
      // Keep the status-based fallback when the response is not JSON.
    }
    throw new Error(detail)
  }

  if (response.status === 204) return null
  return response.json()
}
