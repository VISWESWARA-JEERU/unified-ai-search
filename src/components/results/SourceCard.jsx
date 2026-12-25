import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import SourceGlyph from '../SourceGlyph'
import Modal from '../ui/Modal'

export default function SourceCard({ source }) {
  const [open, setOpen] = useState(false)
  if (!source || typeof source !== 'object') return null
  const sourceId = source.id || `source-${source.sourceId || 'unknown'}`

  return (
    <>
      <article
        id={`source-${sourceId}`}
        className="rounded-[12px] border border-slate-200 bg-white px-3.5 py-3"
      >
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-slate-50 text-slate-600">
            <SourceGlyph id={source.sourceId} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-sm font-medium text-slate-900">
                <span className="mr-1.5 text-slate-400">[{source.ref}]</span>
                {source.title}
              </h3>
              <button
                type="button"
                onClick={() => {
                  if (source.url) {
                    window.open(source.url, '_blank', 'noopener,noreferrer')
                  } else {
                    setOpen(true)
                  }
                }}
                className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#2563EB] hover:underline"
              >
                Open
                <ExternalLink className="h-3 w-3" />
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              {source.application || 'Unknown source'} · {source.type || 'Source'}
              {source.date ? ` · ${source.date}` : ''}
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {source.snippet || 'No source snippet was provided.'}
            </p>
          </div>
        </div>
      </article>

      {open && (
        <Modal title="Original source" onClose={() => setOpen(false)}>
          <p className="text-sm leading-6 text-slate-600">
            No live document is linked in this demo. A production workspace would open the original
            item in {source.application}.
          </p>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Title</dt>
              <dd className="text-right text-slate-800">{source.title}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Application</dt>
              <dd className="text-slate-800">{source.application}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Type</dt>
              <dd className="text-slate-800">{source.type}</dd>
            </div>
            {source.date && (
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Date</dt>
                <dd className="text-slate-800">{source.date}</dd>
              </div>
            )}
          </dl>
        </Modal>
      )}
    </>
  )
}
