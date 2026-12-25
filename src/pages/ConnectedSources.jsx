import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { useOutletContext } from 'react-router-dom'
import IntegrationCard from '../components/integrations/IntegrationCard'
import Modal from '../components/ui/Modal'
import { cn } from '../utils/cn'
import { getIntegrationStatus, isIntegrationAvailable, integrationStatusLabel } from '../utils/integrationStatus'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'internal', label: 'Internal' },
  { id: 'external', label: 'External' },
  { id: 'connected', label: 'Connected' },
  { id: 'setup', label: 'Needs setup' },
]

export default function ConnectedSources() {
  const { integrations, setIntegrationConnected } = useOutletContext()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [managedId, setManagedId] = useState(null)

  const connectedCount = integrations.filter(isIntegrationAvailable).length
  const managed = integrations.find((item) => item.id === managedId)

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return integrations.filter((item) => {
      const haystack = `${item.name} ${item.description}`.toLowerCase()
      if (needle && !haystack.includes(needle)) return false
      if (filter === 'internal' && item.group !== 'internal') return false
      if (filter === 'external' && item.group !== 'external') return false
      if (filter === 'connected' && !isIntegrationAvailable(item)) return false
      if (
        filter === 'setup'
        && ['connected', 'demo_connected'].includes(getIntegrationStatus(item))
      ) return false
      return true
    })
  }, [integrations, query, filter])

  const groups = [
    { id: 'internal', label: 'Internal', items: visible.filter((item) => item.group === 'internal') },
    { id: 'external', label: 'External', items: visible.filter((item) => item.group === 'external') },
  ].filter((group) => group.items.length > 0)

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <p className="text-sm text-slate-500">
            {connectedCount} of {integrations.length} integrations available
          </p>
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search integrations"
              className="w-full rounded-[12px] border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-blue-400"
            />
          </div>
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={cn(
                'shrink-0 rounded-full px-3 py-1.5 text-sm',
                filter === item.id
                  ? 'bg-[#2563EB] text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        {groups.length === 0 && (
          <p className="mt-10 text-center text-sm text-slate-500">No integrations match this filter.</p>
        )}

        <div className="mt-6 space-y-8">
          {groups.map((group) => (
            <section key={group.id}>
              <h2 className="text-[11px] font-semibold tracking-[0.08em] text-slate-400">
                {group.label.toUpperCase()}
              </h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {group.items.map((integration) => (
                  <IntegrationCard
                    key={integration.id}
                    integration={integration}
                    onManage={() => setManagedId(integration.id)}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      {managed && (
        <Modal title={managed.name} onClose={() => setManagedId(null)}>
          <p className="text-sm leading-6 text-slate-600">{managed.description}</p>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Status</dt>
              <dd className="text-slate-800">{integrationStatusLabel(managed)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Access</dt>
              <dd className="text-slate-800">Read, demo only</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Sync</dt>
              <dd className="text-slate-800">No backend sync in demo</dd>
            </div>
          </dl>
          <div className="mt-5 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setManagedId(null)}
              className="rounded-[10px] px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                setIntegrationConnected(managed.id, false)
                setManagedId(null)
              }}
              className="rounded-[10px] border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Disconnect
            </button>
          </div>
        </Modal>
      )}
    </div>
  )
}
