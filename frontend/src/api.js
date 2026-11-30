export class ApiError extends Error {
  constructor(message, status, detail = null) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.detail = detail
  }
}

function errorMessage(detail, status) {
  if (typeof detail === 'string' && detail.trim()) return detail
  if (Array.isArray(detail)) {
    const messages = detail.map(({ loc, msg }) => [loc?.join('.'), msg].filter(Boolean).join(': '))
    if (messages.length) return messages.join('\n')
  }
  return detail?.message || `Permintaan ke server gagal (HTTP ${status}).`
}

async function request(path, { method = 'GET', body, signal, pdf = false } = {}) {
  const options = { method, signal }
  if (body instanceof FormData) {
    options.body = body
  } else if (body !== undefined) {
    options.headers = { 'Content-Type': 'application/json' }
    options.body = JSON.stringify(body)
  }

  let response
  try {
    response = await fetch('/api' + path, options)
  } catch (error) {
    if (signal?.aborted) throw error
    throw new ApiError('Gagal terhubung ke server. Periksa koneksi lalu coba lagi.', 0)
  }

  const type = response.headers.get('content-type') || ''
  if (!response.ok) {
    let detail = null
    if (type.includes('application/json')) {
      const payload = await response.json().catch(() => null)
      detail = payload?.detail ?? null
    } else if (type.includes('text/plain') && response.status < 500) {
      detail = await response.text()
    }
    throw new ApiError(errorMessage(detail, response.status), response.status, detail)
  }

  if (pdf && type.includes('application/pdf')) return response.blob()
  if (!pdf && type.includes('application/json')) return response.json()
  throw new ApiError('Format respons server tidak sesuai.', response.status)
}

function itemPath(id) {
  return '/items/' + encodeURIComponent(id)
}

export const getHealth = (signal) => request('/health', { signal })
export const getModule = (signal) => request('/modules', { signal })
export const getModuleFile = (signal) => request('/modules/file', { signal, pdf: true })

export function uploadModule(file) {
  const body = new FormData()
  body.append('file', file)
  return request('/modules', { method: 'POST', body })
}

export const generateItems = (body) => request('/generate', { method: 'POST', body })
export function getItems(status, signal) {
  const query = status ? '?' + new URLSearchParams({ status }) : ''
  return request('/items' + query, { signal })
}
export const getItem = (id, signal) => request(itemPath(id), { signal })
export const updateItem = (id, item) => request(itemPath(id), { method: 'PUT', body: item })

function itemAction(id, action, body = {}) {
  return request(itemPath(id) + '/' + action, { method: 'POST', body })
}

export const approveItem = (id) => itemAction(id, 'approve')
export const rejectItem = (id) => itemAction(id, 'reject')
export const publishItem = (id) => itemAction(id, 'publish')
export const regenerateItem = (id, body) => itemAction(id, 'regenerate', body)

export const createQuizSession = () => request('/quiz/session', { method: 'POST', body: {} })
export const getQuiz = (signal) => request('/quiz', { signal })
export const answerQuiz = (body) => request('/quiz/answer', { method: 'POST', body })
export function getQuizSummary(sessionId, signal) {
  const query = new URLSearchParams({ session_id: sessionId })
  return request('/quiz/summary?' + query, { signal })
}
