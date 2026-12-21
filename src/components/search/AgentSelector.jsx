import { Building2, Globe } from 'lucide-react'
import { cn } from '../../utils/cn'

const AGENT_OPTIONS = [
  {
    id: 'internal',
    title: 'Internal Agent',
    description:
      'Search company information, internal documents, employee records, client information, emails, databases, and connected enterprise applications.',
    icon: Building2,
  },
  {
    id: 'external',
    title: 'External Agent',
    description:
      'Search public information, industry trends, external websites, research reports, third-party APIs, and cloud-accessible public resources.',
    icon: Globe,
  },
]

export default function AgentSelector({ selectedAgent, onSelect }) {
  return (
    <fieldset>
      <legend className="mb-2 text-xs font-semibold text-slate-600">
        Choose a search agent
      </legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {AGENT_OPTIONS.map((agent) => {
          const Icon = agent.icon
          const selected = selectedAgent === agent.id

          return (
            <button
              key={agent.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelect(agent.id)}
              className={cn(
                'min-h-[148px] rounded-[14px] border p-4 text-left transition-colors',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]',
                selected
                  ? 'border-[#2563EB] bg-[#EFF6FF]'
                  : 'border-slate-200 bg-white hover:border-blue-200 hover:bg-slate-50',
              )}
            >
              <div className="flex items-start gap-3">
                <span
                  className={cn(
                    'flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px]',
                    selected ? 'bg-white text-[#2563EB]' : 'bg-slate-100 text-slate-600',
                  )}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span
                  className={cn(
                    'ml-auto flex h-5 w-5 shrink-0 items-center justify-center rounded-full border',
                    selected ? 'border-[#2563EB] bg-[#2563EB]' : 'border-slate-300 bg-white',
                  )}
                  aria-hidden="true"
                >
                  {selected && <span className="h-2 w-2 rounded-full bg-white" />}
                </span>
              </div>
              <span className="mt-3 block text-sm font-semibold text-slate-900">
                {agent.title}
              </span>
              <span className="mt-1 block text-xs leading-5 text-slate-500">
                {agent.description}
              </span>
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
