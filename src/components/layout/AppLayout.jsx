import { useEffect, useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import Header from './Header'
import Sidebar from './Sidebar'
import { useWorkspace } from '../../hooks/useWorkspace'

export default function AppLayout() {
  const workspace = useWorkspace()
  const navigate = useNavigate()
  const location = useLocation()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const meta = {
      '/': 'AI Search Workspace',
      '/sources': 'Connected Sources',
      '/dashboard': 'Dashboard',
    }
    document.title = `${meta[location.pathname] || 'Unified AI Search'} · Unified AI Search`
  }, [location.pathname])

  function closeMobile() {
    setMobileOpen(false)
  }

  function toggleSidebar() {
    if (window.matchMedia('(min-width: 1024px)').matches) {
      setCollapsed((value) => !value)
      return
    }
    setMobileOpen((value) => !value)
  }

  function newSearch() {
    workspace.startNewSearch()
    closeMobile()
    navigate('/')
  }

  function openConversation(id) {
    workspace.openConversation(id)
    closeMobile()
    navigate('/')
  }

  return (
    <div className="flex h-full overflow-hidden bg-[#F8FAFC] text-slate-900">
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onCloseMobile={closeMobile}
        conversations={workspace.conversations}
        activeId={workspace.activeId}
        onNewSearch={newSearch}
        onOpenConversation={openConversation}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header onToggleSidebar={toggleSidebar} />
        <main className="min-h-0 flex-1 overflow-hidden">
          <Outlet
            context={{
              ...workspace,
              startNewSearch: newSearch,
              openConversation,
            }}
          />
        </main>
      </div>
    </div>
  )
}
