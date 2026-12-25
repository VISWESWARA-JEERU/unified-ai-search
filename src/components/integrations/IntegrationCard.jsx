import SourceGlyph from '../SourceGlyph'
import { cn } from '../../utils/cn'

export default function IntegrationCard({ integration, onManage }) {
  const { connected } = integration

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
                connected ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500',
              )}
            >
              <span
                className={cn('h-1.5 w-1.5 rounded-full', connected ? 'bg-emerald-500' : 'bg-slate-400')}
              />
              {connected ? 'Connected' : 'Not connected'}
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
