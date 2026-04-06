const BASE_URL = '/api/users'

async function handleResponse(res) {
  if (res.status === 204) return null

  const text = await res.text()
  const data = text ? JSON.parse(text) : null

  if (!res.ok) {
    if (Array.isArray(data)) {
      throw new Error(data.join('\n'))
    }
    throw new Error(data?.error ?? `Erro ${res.status}`)
  }

  return data
}

export async function getUsers() {
  const res = await fetch(BASE_URL)
  return handleResponse(res)
}

export async function createUser(data) {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  return handleResponse(res)
}

export async function updateUser(id, data) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  return handleResponse(res)
}

export async function deleteUser(id) {
  const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' })
  return handleResponse(res)
}
