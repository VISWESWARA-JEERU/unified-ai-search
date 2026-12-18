import { useEffect, useRef, useState } from 'react'
import { Sparkles } from 'lucide-react'
import AgentCard from './AgentCard'
import SourceSelector from './SourceSelector'
import { AGENTS, sourcesForAgent } from '../../data/mockData'
import { cn } from '../../utils/cn'
import { sameSet } from '../../utils/format'

export default function RoutingPreview({
  routing,
  detected,
  integrations,
  onToggleAgent,
  onToggleSource,
  onConfirm,
  onReset,
  onEditQuestion,
  confirming,
}) {
  const sourcesRef = useRef(null)
  const [pulse, setPulse] = useState(false)
  const edited =
    !sameSet(routing.agents, detected.agents) || !sameSet(routing.sources, detected.sources)
  const groups = routing.agents.map((agentId) => ({
    id: agentId,
    label: agentId === 'internal' ? 'INTERNAL SOURCES' : 'EXTERNAL SOURCES',
    sources: sourcesForAgent(agentId, integrations),
  }))
  const canConfirm = routing.agents.length > 0 && routing.sources.length > 0 && !confirming

  useEffect(() => {
    if (!pulse) return undefined
    const timer = window.setTimeout(() => setPulse(false), 1600)
    return () => window.clearTimeout(timer)
  }, [pulse])

  function editRouting() {
    setPulse(true)
    sourcesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }

  return (
    <section className="rounded-[14px] border border-slate-200 bg-white p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Search Routing Preview</h2>
          <p className="mt-1 max-w-xl text-sm leading-6 text-slate-500">
            Review the agents and sources for this question, then confirm the search.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
          <Sparkles className="h-3.5 w-3.5" />
          {edited ? 'Edited' : 'Auto detected'}
        </span>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {AGENTS.map((agent) => (
          <AgentCard
            key={agent.id}
            agent={agent}
            sources={sourcesForAgent(agent.id, integrations)}
            selected={routing.agents.includes(agent.id)}
            onToggle={() => onToggleAgent(agent.id)}
          />
        ))}
      </div>

      <div ref={sourcesRef} className={cn('mt-5 rounded-[14px]', pulse && 'ring-2 ring-blue-200')}>
        {groups.length > 0 ? (
          <SourceSelector groups={groups} selectedIds={routing.sources} onToggle={onToggleSource} />
        ) : (
          <p className="rounded-[12px] border border-dashed border-slate-200 px-3 py-4 text-sm text-slate-500">
            Select an agent to see its sources.
          </p>
        )}
      </div>

      <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <button
            type="button"
            onClick={editRouting}
            className="text-sm font-medium text-[#2563EB] hover:underline"
          >
            Edit routing
          </button>
          <button
            type="button"
            onClick={onEditQuestion}
            className="text-sm text-slate-500 hover:text-slate-800"
          >
            Edit question
          </button>
          {edited && (
            <button type="button" onClick={onReset} className="text-sm text-slate-500 hover:text-slate-800">
              Reset
            </button>
          )}
        </div>
        <div className="flex flex-col items-stretch gap-2 sm:items-end">
          <button
            type="button"
            onClick={onConfirm}
            disabled={!canConfirm}
            className="inline-flex items-center justify-center rounded-[12px] bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Confirm & Search
          </button>
          {!canConfirm && (
            <p className="text-xs text-slate-500">Select at least one agent and one connected source.</p>
          )}
        </div>
      </div>
    </section>
  )
}
