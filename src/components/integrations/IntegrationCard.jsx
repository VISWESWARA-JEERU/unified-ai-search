import SourceGlyph from '../SourceGlyph'
import { cn } from '../../utils/cn'

export default function IntegrationCard({ integration, onManage }) {
  const { connected, status } = integration
  const state = status || (connected ? 'demo_connected' : 'disconnected')
  const statusLabel =
    state === 'demo_connected'
      ? 'Demo connected'
      : state === 'not_configured'
        ? 'Not configured'
        : 'Disconnected'
  const statusClass =
    state === 'demo_connected'
      ? 'bg-emerald-50 text-emerald-700'
      : state === 'not_configured'
        ? 'bg-amber-50 text-amber-700'
        : 'bg-slate-100 text-slate-500'

  return (
    <article className="flex h-full flex-col rounded-[14px] border border-slate-200 bg-white p-4">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-blue-50 text-[#2563EB]">
          <SourceGlyph id={integration.id} className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-900">{integration.name}</h3>
            <span
              className={cn(
                'inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium',
                statusClass,
              )}
            >
              <span
                className={cn(
                  'h-1.5 w-1.5 rounded-full',
                  state === 'demo_connected'
                    ? 'bg-emerald-500'
                    : state === 'not_configured'
                      ? 'bg-amber-500'
                      : 'bg-slate-400',
                )}
              />
              {statusLabel}
            </span>
          </div>
          <p className="mt-1 text-sm leading-5 text-slate-500">{integration.description}</p>
        </div>
      </div>
      <div className="mt-4">
        {connected ? (
          <button
            type="button"
            onClick={onManage}
            className="rounded-[10px] border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Manage
          </button>
        ) : (
          <button
            type="button"
            onClick={onManage}
            className="rounded-[10px] border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
          >
            View setup
          </button>
        )}
      </div>
    </article>
  )
}
