import axios from 'axios'

const baseUrl = (
  import.meta.env.VITE_LEAVE_API_URL ||
  import.meta.env.VITE_EMPLOYEES_API_URL ||
  'https://6b2e52f5e8db50601fe20b80.mockapi.io'
).replace(/\/$/, '')

const localKey = 'day8-leaves'

function readLocal() {
  try {
    const value = JSON.parse(localStorage.getItem(localKey) || '[]')
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

function writeLocal(leaves) {
  localStorage.setItem(localKey, JSON.stringify(leaves))
}

function isMissingResource(error) {
  return error.response?.status === 404
}

function localResponse(data) {
  return Promise.resolve({ data })
}

export async function listLeaves() {
  try {
    return await axios.get(`${baseUrl}/leaves`)
  } catch (error) {
    if (isMissingResource(error)) return localResponse(readLocal())
    throw error
  }
}

export async function getLeave(id) {
  try {
    return await axios.get(`${baseUrl}/leaves/${id}`)
  } catch (error) {
    if (isMissingResource(error)) {
      const leave = readLocal().find((item) => String(item.id) === String(id))
      if (leave) return localResponse(leave)
      const missing = new Error('Leave request not found.')
      missing.response = { status: 404, data: { message: missing.message } }
      throw missing
    }
    throw error
  }
}

export async function createLeave(payload) {
  try {
    const response = await axios.post(`${baseUrl}/leaves`, payload)
    const leaves = readLocal()
    const created = { ...payload, ...response.data, id: response.data?.id || `local-${Date.now()}` }
    writeLocal([...leaves.filter((leave) => String(leave.id) !== String(created.id)), created])
    return response
  } catch (error) {
    if (isMissingResource(error) || error.code === 'ERR_NETWORK') {
      const leaves = readLocal()
      const created = { ...payload, id: `local-${Date.now()}` }
      writeLocal([...leaves, created])
      return localResponse(created)
    }
    throw error
  }
}

export async function updateLeave(id, payload) {
  try {
    const response = await axios.put(`${baseUrl}/leaves/${id}`, payload)
    const leaves = readLocal()
    const updated = { ...payload, ...response.data, id }
    writeLocal(leaves.map((leave) => String(leave.id) === String(id) ? updated : leave))
    return response
  } catch (error) {
    if (isMissingResource(error) || error.code === 'ERR_NETWORK') {
      const leaves = readLocal()
      const updated = { ...payload, id }
      writeLocal(leaves.map((leave) => String(leave.id) === String(id) ? updated : leave))
      return localResponse(updated)
    }
    throw error
  }
}

export async function deleteLeave(id) {
  try {
    const response = await axios.delete(`${baseUrl}/leaves/${id}`)
    writeLocal(readLocal().filter((leave) => String(leave.id) !== String(id)))
    return response
  } catch (error) {
    if (isMissingResource(error) || error.code === 'ERR_NETWORK') {
      writeLocal(readLocal().filter((leave) => String(leave.id) !== String(id)))
      return localResponse(null)
    }
    throw error
  }
}
