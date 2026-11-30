import { useCallback, useEffect, useRef, useState } from 'react'
import { answerQuiz, createQuizSession, getQuiz, getQuizSummary } from '../api'

// Satu-satunya data yang disimpan di peramban: UUID sesi anonim.
// Tidak ada nama, NIM, email, atau IP yang diminta maupun dikirim.
const SESSION_KEY = 'aqg-sesi'

function readSession() {
  try {
    return sessionStorage.getItem(SESSION_KEY)
  } catch {
    return null
  }
}

function writeSession(id) {
  try {
    if (id) sessionStorage.setItem(SESSION_KEY, id)
    else sessionStorage.removeItem(SESSION_KEY)
  } catch { /* Sesi tetap berlaku selama halaman terbuka bila penyimpanan diblokir. */ }
}

const freshAnswer = { chosen: null, pending: false, result: null, error: '' }
const idleSummary = { data: null, error: '', pending: false }

// Server menjawab 422 untuk session_id yang bukan UUID. Hanya pada
// kasus itu UUID lama dibuang dan diganti dengan sesi baru.
const isBadSession = (error) => error?.status === 422 && /session_id/i.test(String(error.message))

/**
 * Logika kuis mahasiswa. Penilaian sepenuhnya di backend; hook ini
 * hanya mengatur sesi, urutan soal, pengiriman jawaban, dan rekap.
 */
export default function useKuis() {
  const [phase, setPhase] = useState('loading')
  const [loadError, setLoadError] = useState(null)
  const [sessionId, setSessionId] = useState(readSession)
  const [items, setItems] = useState([])
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState(freshAnswer)
  const [attempts, setAttempts] = useState({})
  const [notice, setNotice] = useState('')
  const [summary, setSummary] = useState(idleSummary)
  const busy = useRef(false)
  const alive = useRef(true)
  const sessionRef = useRef(sessionId)

  useEffect(() => {
    alive.current = true
    return () => { alive.current = false }
  }, [])

  const rememberSession = useCallback((id) => {
    sessionRef.current = id
    writeSession(id)
    setSessionId(id)
  }, [])

  const ensureSession = useCallback(async () => {
    if (sessionRef.current) return sessionRef.current
    const { session_id: id } = await createQuizSession()
    rememberSession(id)
    return id
  }, [rememberSession])

  const load = useCallback(async ({ keepIndex = false } = {}) => {
    setPhase('loading')
    setLoadError(null)
    try {
      await ensureSession()
      const list = await getQuiz()
      if (!alive.current) return
      setItems(list)
      setAnswer(freshAnswer)
      setIndex((current) => (keepIndex && current < list.length ? current : 0))
      setPhase(list.length ? 'question' : 'empty')
    } catch (error) {
      if (!alive.current) return
      setLoadError(error)
      setPhase('error')
    }
  }, [ensureSession])

  useEffect(() => { load() }, [load])

  async function submit(chosen) {
    const value = String(chosen ?? '').trim()
    if (busy.current || answer.result || !value) return
    const item = items[index]
    busy.current = true
    setNotice('')
    setAnswer({ chosen: value, pending: true, result: null, error: '' })
    try {
      let result
      try {
        result = await answerQuiz({ session_id: await ensureSession(), item_id: item.item_id, chosen: value })
      } catch (error) {
        if (!isBadSession(error)) throw error
        rememberSession(null)
        result = await answerQuiz({ session_id: await ensureSession(), item_id: item.item_id, chosen: value })
      }
      if (!alive.current) return
      setAttempts((all) => ({ ...all, [item.item_id]: (all[item.item_id] || 0) + 1 }))
      setAnswer({ chosen: value, pending: false, result, error: '' })
    } catch (error) {
      if (!alive.current) return
      if (error.status === 404) {
        setNotice(`Soal ${item.item_id} tidak lagi tersedia. Daftar soal terbit dimuat ulang dan kamu dipindahkan ke soal berikutnya.`)
        await load({ keepIndex: true })
        return
      }
      setAnswer({ chosen: value, pending: false, result: null, error: error.message })
    } finally {
      busy.current = false
    }
  }

  function retry() {
    setNotice('')
    setAnswer(freshAnswer)
  }

  async function loadSummary() {
    setPhase('summary')
    setSummary({ data: null, error: '', pending: true })
    try {
      const id = sessionRef.current
      const data = id ? await getQuizSummary(id) : { session_id: null, total: 0, correct: 0, answers: [] }
      if (alive.current) setSummary({ data, error: '', pending: false })
    } catch (error) {
      if (alive.current) setSummary({ data: null, error: error.message, pending: false })
    }
  }

  function next() {
    setNotice('')
    if (index + 1 < items.length) {
      setIndex(index + 1)
      setAnswer(freshAnswer)
    } else {
      loadSummary()
    }
  }

  function backToQuiz() {
    setSummary(idleSummary)
    setAnswer(freshAnswer)
    setIndex(0)
    setPhase(items.length ? 'question' : 'empty')
  }

  function newSession() {
    rememberSession(null)
    setAttempts({})
    setNotice('')
    setSummary(idleSummary)
    load()
  }

  return {
    phase, loadError, sessionId, items, index, item: items[index] || null,
    answer, attempts, notice, summary,
    reload: () => load({ keepIndex: true }),
    submit, retry, next, loadSummary, backToQuiz, newSession,
  }
}
