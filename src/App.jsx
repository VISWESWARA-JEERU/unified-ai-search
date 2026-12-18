import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import ConnectedSources from './pages/ConnectedSources'
import Dashboard from './pages/Dashboard'
import SearchWorkspace from './pages/SearchWorkspace'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<SearchWorkspace />} />
          <Route path="sources" element={<ConnectedSources />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
