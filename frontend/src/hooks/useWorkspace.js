import { useEffect, useState } from 'react'
import { getHealth, getModule } from '../api'

const loading = { data: null, error: '', pending: true }

export function useResource(load) {
  const [state, setState] = useState(loading)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    load(controller.signal).then(
      (data) => {
        if (!controller.signal.aborted) setState({ data, error: '', pending: false })
      },
      (error) => {
        if (!controller.signal.aborted) setState({ data: null, error: error.message, status: error.status, pending: false })
      },
    )
    return () => controller.abort()
  }, [load, attempt])

  function retry() {
    setState(loading)
    setAttempt((current) => current + 1)
  }
  return { ...state, retry }
}

export const useHealth = () => useResource(getHealth)
export const useModul = () => useResource(getModule)
