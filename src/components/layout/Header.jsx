import { PanelLeft } from 'lucide-react'
import { useLocation } from 'react-router-dom'

const META = {
  '/': {
    title: 'AI Search Workspace',
    description: 'Search across your connected information sources.',
  },
  '/sources': {
    title: 'Connected Sources',
    description: 'Manage the systems available to this workspace.',
  },
  '/dashboard': {
    title: 'Dashboard',
    description: 'Search activity and workspace shortcuts.',
  },
}

export default function Header({ onToggleSidebar }) {
  const { pathname } = useLocation()
  const meta = META[pathname] || META['/']

  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b border-slate-200 bg-white px-3 sm:px-5">
      <button
        type="button"
        aria-label="Toggle sidebar"
        onClick={onToggleSidebar}
        className="flex h-9 w-9 items-center justify-center rounded-[10px] text-slate-600 hover:bg-slate-100"
      >
        <PanelLeft className="h-5 w-5" />
      </button>
      <div className="min-w-0">
        <h1 className="truncate text-[15px] font-semibold text-slate-900">{meta.title}</h1>
        <p className="hidden truncate text-xs text-slate-500 sm:block">{meta.description}</p>
      </div>
      <div className="ml-auto shrink-0">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
          <span className="hidden sm:inline">Auto mode</span>
          <span className="sm:hidden">Auto</span>
        </span>
      </div>
    </header>
  )
}
