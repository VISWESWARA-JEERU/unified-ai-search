import { Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import SourceGlyph from '../SourceGlyph'
import { cn } from '../../utils/cn'
import { isIntegrationAvailable, integrationStatusLabel } from '../../utils/integrationStatus'

function SourceButton({ source, selected, onToggle }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => onToggle(source.id)}
      className={cn(
        'flex items-center gap-3 rounded-[12px] border px-3 py-2.5 text-left',
        selected
          ? 'border-[#2563EB] bg-[#EFF6FF]'
          : 'border-slate-200 bg-white hover:border-slate-300',
      )}
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-white text-slate-600">
        <SourceGlyph id={source.id} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-slate-800">{source.name}</span>
        <span className="block text-xs text-slate-500">{source.docType}</span>
      </span>
      <span
        className={cn(
          'flex h-4 w-4 shrink-0 items-center justify-center rounded border',
          selected ? 'border-[#2563EB] bg-[#2563EB] text-white' : 'border-slate-300 bg-white',
        )}
      >
        {selected && <Check className="h-3 w-3" />}
      </span>
    </button>
  )
}

function UnavailableSource({ source }) {
  return (
    <div className="flex items-center gap-3 rounded-[12px] border border-dashed border-slate-200 bg-slate-50 px-3 py-2.5">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-white text-slate-400">
        <SourceGlyph id={source.id} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-slate-600">{source.name}</span>
        <span className="block text-xs text-slate-400">{integrationStatusLabel(source)}</span>
      </span>
      <Link to="/sources" className="shrink-0 text-xs font-medium text-[#2563EB] hover:underline">
        Connect
      </Link>
    </div>
  )
}

export default function SourceSelector({ groups, selectedIds, onToggle }) {
  return (
    <div className="space-y-5">
      {groups.map((group) => {
        const available = group.sources.filter(isIntegrationAvailable)
        const unavailable = group.sources.filter((source) => !isIntegrationAvailable(source))

        return (
          <section key={group.id}>
            <h3 className="mb-2 text-[11px] font-semibold tracking-[0.08em] text-slate-400">
              {group.label}
            </h3>
            {available.length > 0 ? (
              <div className="grid gap-2 sm:grid-cols-2">
                {available.map((source) => (
                  <SourceButton
                    key={source.id}
                    source={source}
                    selected={selectedIds.includes(source.id)}
                    onToggle={onToggle}
                  />
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">No available sources in this group.</p>
            )}
            {unavailable.length > 0 && (
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {unavailable.map((source) => (
                  <UnavailableSource key={source.id} source={source} />
                ))}
              </div>
            )}
          </section>
        )
      })}
    </div>
  )
}
