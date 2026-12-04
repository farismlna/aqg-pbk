import { useEffect, useRef, useState } from 'react'
import { Icon } from '../dosen/Status'
import CodeBlock, { blankLine, BLANK } from './CodeBlock'
import { Notice } from './Badge'

const FORMAT = { mcq: 'PILIHAN GANDA', fill_in_blank: 'ISIAN RUMPANG' }

function cardLabel(item, answer, attempts) {
  const parts = [FORMAT[item.item_format] || item.item_format, item.item_id]
  if (answer.result?.correct) parts.push(attempts > 1 ? 'PERCOBAAN ULANG BERHASIL' : 'JAWABAN BENAR')
  else if (answer.result) parts.push('JAWABAN TERKUNCI')
  return parts.join(' · ')
}

function optionState(option, answer) {
  const id = option.option_id || option.text
  if (answer.chosen !== id) return answer.pending || answer.result ? 'locked' : 'idle'
  if (answer.pending) return 'pending'
  if (answer.result) return answer.result.correct ? 'correct' : 'wrong'
  return answer.error ? 'failed' : 'idle'
}

const OPTION_TAG = { correct: 'Benar', wrong: 'Pilihan Anda', failed: 'Belum terkirim' }

function Options({ item, answer, onSubmit }) {
  const group = useRef(null)
  const locked = answer.pending || Boolean(answer.result)

  // Panah atas/bawah memindahkan fokus antaropsi; Enter atau Spasi mengirim.
  function onKeyDown(event) {
    if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return
    const buttons = [...group.current.querySelectorAll('button')]
    const at = buttons.indexOf(document.activeElement)
    if (at < 0) return
    event.preventDefault()
    const step = event.key === 'ArrowDown' ? 1 : -1
    buttons[(at + step + buttons.length) % buttons.length].focus()
  }

  return (
    <div className="options" role="group" aria-labelledby="option-hint" ref={group} onKeyDown={onKeyDown}>
      <p id="option-hint" className="micro">Pilih satu jawaban (aktivasi opsi langsung mengirim ke server):</p>
      {item.distractors.map((option) => {
        const id = option.option_id || option.text
        const state = optionState(option, answer)
        return (
          <button key={id} type="button" className={'answer-option ' + state}
            aria-disabled={locked || undefined} aria-busy={state === 'pending' || undefined}
            onClick={() => { if (!locked) onSubmit(id) }}>
            <span className="option-main">
              {option.option_id && <span className="key-badge" aria-hidden="true">{option.option_id}</span>}
              <span className="option-text">
                {option.option_id && <span className="sr-only">Pilihan {option.option_id}: </span>}
                {option.text}
              </span>
            </span>
            {state === 'pending' && <span className="option-tag pending"><Icon name="spinner" />Mengirim…</span>}
            {OPTION_TAG[state] && <span className={'option-tag ' + state}>{OPTION_TAG[state]}</span>}
          </button>
        )
      })}
    </div>
  )
}

function BlankField({ item, answer, onSubmit }) {
  const [value, setValue] = useState(answer.chosen || '')
  const [empty, setEmpty] = useState(false)
  const input = useRef(null)
  const previousChoice = useRef(answer.chosen)
  const locked = answer.pending || Boolean(answer.result)
  const line = blankLine(item.code)

  useEffect(() => {
    setValue(answer.chosen || '')
    if (previousChoice.current && !answer.chosen) input.current?.focus({ preventScroll: true })
    previousChoice.current = answer.chosen
  }, [item.item_id, answer.chosen])

  function send(event) {
    event.preventDefault()
    if (locked) return
    if (!value.trim()) {
      setEmpty(true)
      input.current?.focus()
      return
    }
    setEmpty(false)
    onSubmit(value)
  }

  return (
    <form className="blank-form" onSubmit={send} noValidate>
      {line > 0 && (
        <p className="blank-marker">
          <span>Penanda rumpang baris {line}:</span><code>{BLANK}</code>
          <span className="muted">(isi kata kunci Python yang tepat)</span>
        </p>
      )}
      <label className="field">
        <span className="field-label">Jawaban Anda</span>
        <input ref={input} value={value} readOnly={locked} aria-invalid={empty || undefined}
          aria-describedby="blank-help" autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}
          placeholder="Ketik kata kunci Python…" onChange={(event) => { setValue(event.target.value); setEmpty(false) }} />
        <span id="blank-help" className="micro">
          {empty ? 'Isi jawaban dulu sebelum mengirim.' : 'Tekan Enter atau klik Jawab untuk mengirim. Spasi luar otomatis dibersihkan.'}
        </span>
      </label>
      {!answer.result && (
        <div className="blank-actions">
          <p className="micro">Kunci tidak ditampilkan sebelum jawaban dinilai.</p>
          <button type="submit" className="btn primary" disabled={answer.pending}>
            {answer.pending ? <><Icon name="spinner" />Mengirim…</> : 'Jawab'}
          </button>
        </div>
      )}
    </form>
  )
}

export default function QuestionCard({ item, answer, attempts, onSubmit, focusOnMount }) {
  const heading = useRef(null)
  const previousItem = useRef(focusOnMount ? null : item.item_id)
  const isMcq = item.item_format === 'mcq'
  const filled = !isMcq && answer.result?.correct ? answer.chosen : null

  useEffect(() => {
    if (previousItem.current !== item.item_id) heading.current?.focus({ preventScroll: true })
    previousItem.current = item.item_id
  }, [item.item_id])

  return (
    <section className={'quiz-card ' + (answer.result ? (answer.result.correct ? 'is-correct' : 'is-wrong') : '')}
      aria-labelledby="quiz-stem">
      <p className="card-label">{cardLabel(item, answer, attempts)}</p>
      <h2 id="quiz-stem" className="stem" tabIndex={-1} ref={heading}>{item.stem}</h2>
      {item.code && <CodeBlock code={item.code} fill={filled} />}
      {isMcq
        ? <Options item={item} answer={answer} onSubmit={onSubmit} />
        : <BlankField item={item} answer={answer} onSubmit={onSubmit} />}
      {answer.error && (
        <>
          <Notice title="Pengiriman belum dapat dikonfirmasi" focus>
            {answer.error} Pilihan Anda tetap disimpan di layar; backend mencatat setiap kiriman yang diterimanya.
          </Notice>
          {isMcq && (
            <button type="button" className="btn primary fit" onClick={() => onSubmit(answer.chosen)}>
              Kirim ulang pilihan {answer.chosen}
            </button>
          )}
        </>
      )}
    </section>
  )
}
