import { useCallback, useEffect, useState } from 'react'
import { employeesService } from '../services/employeesService.js'

export function useEmployees() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [pending, setPending] = useState(false)
  const [loadError, setLoadError] = useState('')
  const [mutationError, setMutationError] = useState('')

  const reload = useCallback(async () => {
    setLoading(true)
    setLoadError('')
    try {
      setEmployees(await employeesService.list())
    } catch (error) {
      setLoadError(error.message || 'Unable to load employees.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    reload()
  }, [reload])

  async function create(employee) {
    setPending(true)
    setMutationError('')
    try {
      const created = await employeesService.create(employee)
      if (created?.id != null) {
        setEmployees((current) => [...current, created])
      } else {
        await reload()
      }
    } catch (error) {
      setMutationError(error.message || 'Unable to create employee.')
      throw error
    } finally {
      setPending(false)
    }
  }

  async function update(id, employee) {
    setPending(true)
    setMutationError('')
    try {
      const updated = await employeesService.update(id, employee)
      if (updated?.id != null) {
        setEmployees((current) =>
          current.map((item) => (String(item.id) === String(id) ? updated : item)),
        )
      } else {
        await reload()
      }
    } catch (error) {
      setMutationError(error.message || 'Unable to update employee.')
      throw error
    } finally {
      setPending(false)
    }
  }

  async function remove(id) {
    setPending(true)
    setMutationError('')
    try {
      await employeesService.remove(id)
      setEmployees((current) =>
        current.filter((item) => String(item.id) !== String(id)),
      )
    } catch (error) {
      setMutationError(error.message || 'Unable to delete employee.')
      throw error
    } finally {
      setPending(false)
    }
  }

  return {
    employees,
    loading,
    pending,
    loadError,
    mutationError,
    reload,
    create,
    update,
    remove,
  }
}
