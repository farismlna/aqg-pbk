export const BLANK = '____'

/**
 * Pembaca kode Python statis dengan nomor baris.
 * Tidak ada penyorotan sintaksis: kode ditampilkan apa adanya sebagai teks.
 * `fill` (opsional) mengganti penanda rumpang pertama dengan jawaban yang benar.
 */
export default function CodeBlock({ code, fill }) {
  const text = fill ? code.replace(BLANK, fill) : code
  const lines = text.replace(/\n$/, '').split('\n')
  return (
    <figure className="code-reader" aria-label={`Kode Python, ${lines.length} baris`}>
      <figcaption className="code-reader-head" aria-hidden="true">
        <span>Python 3 · Hanya baca</span><span>{'<= 79 kol'}</span>
      </figcaption>
      <pre tabIndex={0}><code>{lines.map((line, i) => (
        <span className="code-row" key={i}>
          <span className="code-no" aria-hidden="true">{i + 1}</span>
          <span>{line || ' '}</span>{'\n'}
        </span>
      ))}</code></pre>
    </figure>
  )
}

export function blankLine(code) {
  if (!code) return 0
  return code.split('\n').findIndex((line) => line.includes(BLANK)) + 1
}
