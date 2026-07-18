import { mockUser } from './mock-data.js'

export async function apiGet(url, { fallback } = {}) {
  try {
    const response = await fetch(url)

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`)
    }

    return { data: await response.json(), error: null }
  } catch (error) {
    if (fallback !== undefined) {
      return { data: fallback, error: null, fromFallback: true }
    }

    return { data: null, error: error.message || 'Unknown error' }
  }
}

export async function apiPost(url, body, { fallback } = {}) {
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`)
    }

    return { data: await response.json(), error: null }
  } catch (error) {
    if (fallback !== undefined) {
      return { data: fallback, error: null, fromFallback: true }
    }

    return { data: null, error: error.message || 'Unknown error' }
  }
}

export async function fetchUser(id = 1) {
  const { getUserUrl } = await import('./endpoints.js')
  return apiGet(getUserUrl(id), { fallback: mockUser })
}
