import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import { useAuth } from '../context/useAuth'

function AppLayout() {
  const { user } = useAuth()

  return (
    <div className="app-shell">
      <Navbar />
      <div className="workspace">
        <header className="topbar">
          <div className="topbar-user">
            <span className="topbar-avatar">
              {`${user.firstname?.[0] || ''}${user.lastname?.[0] || ''}`.toUpperCase()}
            </span>
            <span>{user.firstname} {user.lastname}</span>
          </div>
        </header>
        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AppLayout
