import { Cable, LayoutDashboard, Network, Plus, Search } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { cn } from '../../utils/cn'
import { historyGroup } from '../../utils/format'

const NAV = [
  { to: '/', label: 'AI Search', icon: Search, end: true },
  { to: '/sources', label: 'Connected Sources', icon: Cable },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
]

const GROUPS = ['Today', 'Yesterday', 'Previous']

export default function Sidebar({
  collapsed,
  mobileOpen,
  onCloseMobile,
  conversations,
  activeId,
  onNewSearch,
  onOpenConversation,
}) {
  const grouped = GROUPS.map((label) => ({
    label,
    items: conversations.filter((item) => historyGroup(item.updatedAt) === label),
  })).filter((group) => group.items.length > 0)

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden"
          onClick={onCloseMobile}
        />
      )}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col border-r border-slate-200 bg-white transition-transform duration-200 lg:static lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
          collapsed ? 'lg:w-[72px]' : 'lg:w-[260px]',
        )}
      >
        <div className={cn('flex items-center gap-2.5 px-4 pt-4 pb-3', collapsed && 'lg:justify-center lg:px-2')}>
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[#2563EB] text-white">
            <Network className="h-4 w-4" />
          </div>
          <div className={cn('min-w-0', collapsed && 'lg:hidden')}>
            <p className="truncate text-sm font-semibold text-slate-900">Unified AI Search</p>
          </div>
        </div>

        <div className={cn('px-3', collapsed && 'lg:px-2')}>
          <button
            type="button"
            onClick={onNewSearch}
            title="New Search"
            className={cn(
              'flex w-full items-center gap-2 rounded-[12px] border border-slate-200 bg-white py-2.5 text-sm font-medium text-slate-800 shadow-sm hover:bg-slate-50',
              collapsed ? 'justify-start px-3 lg:justify-center lg:px-0' : 'px-3',
            )}
          >
            <Plus className="h-4 w-4 shrink-0" />
            <span className={cn(collapsed && 'lg:hidden')}>New Search</span>
          </button>
        </div>

        <nav className={cn('mt-3 space-y-1 px-3', collapsed && 'lg:px-2')} aria-label="Primary">
          {NAV.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                title={item.label}
                onClick={onCloseMobile}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-2.5 rounded-[10px] py-2 text-sm font-medium',
                    collapsed ? 'px-3 lg:justify-center lg:px-0' : 'px-3',
                    isActive
                      ? 'bg-blue-50 text-[#2563EB]'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
                  )
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className={cn('truncate', collapsed && 'lg:hidden')}>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>

        <div className={cn('mt-5 min-h-0 flex-1 overflow-y-auto px-3 pb-3', collapsed && 'lg:px-2')}>
          <div className={cn(collapsed && 'lg:hidden')}>
            <p className="px-2 text-[11px] font-semibold tracking-[0.08em] text-slate-400">
              SEARCH HISTORY
            </p>
            {grouped.length === 0 && (
              <p className="px-2 py-3 text-sm text-slate-400">No searches yet</p>
            )}
            <div className="mt-2 space-y-4">
              {grouped.map((group) => (
                <div key={group.label}>
                  <p className="px-2 pb-1 text-[11px] font-medium text-slate-400">{group.label}</p>
                  <div className="space-y-0.5">
                    {group.items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onOpenConversation(item.id)}
                        className={cn(
                          'block w-full truncate rounded-[10px] px-2.5 py-2 text-left text-sm',
                          activeId === item.id
                            ? 'bg-slate-100 font-medium text-slate-900'
                            : 'text-slate-600 hover:bg-slate-100',
                        )}
                      >
                        {item.title}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={cn('border-t border-slate-200 p-3', collapsed && 'lg:px-2')}>
          <div className={cn('flex items-center gap-2.5 rounded-[12px] px-1.5 py-1.5', collapsed && 'lg:justify-center lg:px-0')}>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
              WM
            </div>
            <div className={cn('min-w-0', collapsed && 'lg:hidden')}>
              <p className="truncate text-sm font-medium text-slate-900">Workspace member</p>
              <p className="truncate text-xs text-slate-500">Enterprise demo</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
