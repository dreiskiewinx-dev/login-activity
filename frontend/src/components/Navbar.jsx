import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import LogoMark from './LogoMark'

function Icon({ name }) {
  const paths = {
    dashboard: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" /></>,
    profile: <><circle cx="12" cy="8" r="4" /><path d="M5 21a7 7 0 0 1 14 0" /></>,
    logout: <><path d="M10 17l5-5-5-5" /><path d="M15 12H3" /><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" /></>,
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  )
}

function Navbar() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    try {
      await logout()
      navigate('/login', { replace: true })
    } catch {
      navigate('/login', {
        replace: true,
        state: { error: 'Logout could not be confirmed because the server is unavailable. Please try again.' },
      })
    }
  }

  return (
    <aside className="sidebar">
      <NavLink className="brand" to="/dashboard" aria-label="Account home">
        <LogoMark />
        <span>SecureAccess</span>
      </NavLink>
      <nav className="side-nav" aria-label="Main navigation">
        <NavLink to="/dashboard" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          <Icon name="dashboard" />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/profile" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          <Icon name="profile" />
          <span>Profile</span>
        </NavLink>
      </nav>
      <div className="sidebar-spacer" />
      <button className="nav-link logout-link" type="button" onClick={handleLogout}>
        <Icon name="logout" />
        <span>Logout</span>
      </button>
    </aside>
  )
}

export default Navbar
