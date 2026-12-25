const configuredUrl = import.meta.env.VITE_EMPLOYEES_API_URL || 'https://example.mockapi.io'
const baseUrl = configuredUrl.replace(/\/+$/, '')
const employeesUrl = `${baseUrl}/employees`

async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })

  if (!response.ok) {
    const message = await response.text()
    throw new Error(message || `Request failed (${response.status})`)
  }

  if (response.status === 204) return null

  const text = await response.text()
  return text ? JSON.parse(text) : null
}

function unwrapList(payload) {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.employees)) return payload.employees
  if (Array.isArray(payload?.data)) return payload.data
  return []
}

function unwrapEmployee(payload) {
  return payload?.employee ?? payload?.data ?? payload
}

export const employeesService = {
  async list() {
    return unwrapList(await request(employeesUrl))
  },

  async create(employee) {
    return unwrapEmployee(await request(employeesUrl, {
      method: 'POST',
      body: JSON.stringify(employee),
    }))
  },

  async update(id, employee) {
    return unwrapEmployee(await request(`${employeesUrl}/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(employee),
    }))
  },

  async remove(id) {
    await request(`${employeesUrl}/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    })
  },
}
