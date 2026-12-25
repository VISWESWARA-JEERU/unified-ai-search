import { Check, Database, Globe } from 'lucide-react'
import { cn } from '../../utils/cn'
import { isIntegrationAvailable } from '../../utils/integrationStatus'

const ICONS = {
  database: Database,
  globe: Globe,
}

export default function AgentCard({ agent, sources, selected, onToggle }) {
  const Icon = ICONS[agent.icon] || Database
  const connected = sources.filter(isIntegrationAvailable)
  const unavailable = sources.filter((source) => !isIntegrationAvailable(source))

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={selected}
      className={cn(
        'flex h-full flex-col rounded-[14px] border p-4 text-left transition-colors',
        selected
          ? 'border-[#2563EB] bg-[#EFF6FF]'
          : 'border-slate-200 bg-white hover:border-slate-300',
      )}
    >
      <div className="flex items-start gap-3">
        <span
          className={cn(
            'flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px]',
            selected ? 'bg-white text-[#2563EB]' : 'bg-slate-50 text-slate-600',
          )}
        >
          <Icon className="h-5 w-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold text-slate-900">{agent.name}</span>
          <span className="mt-1 block text-sm leading-5 text-slate-500">{agent.description}</span>
        </span>
        <span
          className={cn(
            'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border',
            selected ? 'border-[#2563EB] bg-[#2563EB] text-white' : 'border-slate-300 bg-white',
          )}
        >
          {selected && <Check className="h-3 w-3" />}
        </span>
      </div>

      <span className="mt-3 flex flex-wrap gap-1.5">
        {connected.map((source) => (
          <span
            key={source.id}
            className="rounded-full border border-slate-200 bg-white px-2 py-0.5 text-[11px] text-slate-600"
          >
            {source.name}
          </span>
        ))}
      </span>
      {unavailable.length > 0 && (
        <span className="mt-2 block text-[11px] leading-4 text-slate-400">
          Not connected: {unavailable.map((source) => source.name).join(', ')}
        </span>
      )}
    </button>
  )
}
