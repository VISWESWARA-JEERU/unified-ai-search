import { useState } from 'react'
import { Check, Copy, ThumbsDown, ThumbsUp } from 'lucide-react'
import SourceCard from './SourceCard'
import { cn } from '../../utils/cn'
import { isDemoMode } from '../../services/apiClient'

function answerText(response) {
  const paragraphs = Array.isArray(response?.paragraphs)
    ? response.paragraphs.filter((paragraph) => typeof paragraph === 'string')
    : []
  const sections = Array.isArray(response?.sections)
    ? response.sections.filter((section) => section && typeof section === 'object')
    : []
  const findings = Array.isArray(response?.findings)
    ? response.findings.filter((finding) => typeof finding === 'string')
    : []
  const references = Array.isArray(response?.references)
    ? response.references.filter((source) => source && typeof source === 'object')
    : []
  const lines = [response?.disclaimer || '', '', ...paragraphs, '']
  sections.forEach((section) => {
    lines.push(section.heading, section.body, '')
  })
  lines.push('Key findings')
  findings.forEach((finding) => lines.push(`- ${finding}`))
  lines.push('', 'Source references')
  references.forEach((source) => {
    lines.push(`[${source.ref}] ${source.title} — ${source.application}`)
  })
  return lines.join('\n')
}

export default function AIResponse({ response }) {
  const [copied, setCopied] = useState(false)
  const [vote, setVote] = useState(null)
  const paragraphs = Array.isArray(response?.paragraphs)
    ? response.paragraphs.filter((paragraph) => typeof paragraph === 'string')
    : []
  const sections = Array.isArray(response?.sections)
    ? response.sections.filter((section) => section && typeof section === 'object')
    : []
  const findings = Array.isArray(response?.findings)
    ? response.findings.filter((finding) => typeof finding === 'string')
    : []
  const references = Array.isArray(response?.references)
    ? response.references.filter((source) => source && typeof source === 'object')
    : []
  const disclaimer = response?.disclaimer

  async function copyAnswer() {
    const text = answerText(response)
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const area = document.createElement('textarea')
      area.value = text
      document.body.appendChild(area)
      area.select()
      document.execCommand('copy')
      area.remove()
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  function openReference(id) {
    document.getElementById(`source-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <article className="space-y-5">
      {(disclaimer || isDemoMode()) && (
        <p className="rounded-[12px] border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-900">
          {disclaimer || 'Demonstration mode: no live backend response was requested.'}
        </p>
      )}
      {paragraphs.length === 0 && sections.length === 0 && findings.length === 0 && references.length === 0 && (
        <p className="rounded-[12px] border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-600">
          No answer content was returned for this search.
        </p>
      )}

      <div className="space-y-3 text-[15px] leading-7 text-slate-700">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {sections.map((section) => (
          <section key={section.heading}>
            <h3 className="text-sm font-semibold text-slate-900">{section.heading}</h3>
            <p className="mt-1">{section.body}</p>
          </section>
        ))}
      </div>

      <section>
        <h3 className="text-sm font-semibold text-slate-900">Key findings</h3>
        <ul className="mt-2 space-y-2">
          {findings.map((finding) => (
            <li key={finding} className="flex gap-2.5 text-sm leading-6 text-slate-700">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
              <span>{finding}</span>
            </li>
          ))}
        </ul>
      </section>

      {references.length > 0 && (
        <section>
          <h3 className="text-sm font-semibold text-slate-900">Source references</h3>
          <ol className="mt-2 space-y-1.5">
            {references.map((source) => (
              <li key={source.id} className="text-sm leading-6">
                <button
                  type="button"
                  onClick={() => openReference(source.id)}
                  className="text-left text-[#2563EB] hover:underline"
                >
                  [{source.ref}] {source.title}
                </button>
                <span className="text-slate-500"> · {source.application}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {references.length > 0 && (
        <div className="space-y-2">
          {references.map((source) => (
            <SourceCard key={source.id} source={source} />
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2 border-t border-slate-200 pt-3">
        <button
          type="button"
          onClick={copyAnswer}
          className="inline-flex items-center gap-1.5 rounded-[10px] border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied' : 'Copy answer'}
        </button>
        <button
          type="button"
          aria-pressed={vote === 'up'}
          onClick={() => setVote((current) => (current === 'up' ? null : 'up'))}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-[10px] border px-2.5 py-1.5 text-xs font-medium',
            vote === 'up'
              ? 'border-blue-200 bg-blue-50 text-blue-700'
              : 'border-slate-200 text-slate-600 hover:bg-slate-50',
          )}
        >
          <ThumbsUp className="h-3.5 w-3.5" />
          Helpful
        </button>
        <button
          type="button"
          aria-pressed={vote === 'down'}
          onClick={() => setVote((current) => (current === 'down' ? null : 'down'))}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-[10px] border px-2.5 py-1.5 text-xs font-medium',
            vote === 'down'
              ? 'border-slate-300 bg-slate-100 text-slate-800'
              : 'border-slate-200 text-slate-600 hover:bg-slate-50',
          )}
        >
          <ThumbsDown className="h-3.5 w-3.5" />
          Not helpful
        </button>
        {vote && (
          <span className="text-xs text-slate-500">
            {isDemoMode() ? 'Demo feedback is not sent to a backend.' : 'Feedback action requires a backend API.'}
          </span>
        )}
      </div>
    </article>
  )
}
