import { useAuth } from '../context/useAuth'

function initials(user) {
  return `${user.firstname?.[0] || ''}${user.lastname?.[0] || ''}`.toUpperCase()
}

function formatDate(value) {
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'long' }).format(new Date(value))
}

function Dashboard() {
  const { user } = useAuth()

  return (
    <div className="content-page">
      <header className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back, {user.firstname} {user.lastname}!</p>
        </div>
      </header>
      <section className="information-card" aria-labelledby="dashboard-profile-title">
        <div className="card-heading">
          <div>
            <h2 id="dashboard-profile-title">Profile Information</h2>
            <p>Your account details</p>
          </div>
        </div>
        <div className="profile-summary">
          <div className="avatar" aria-hidden="true">{initials(user)}</div>
          <div>
            <div className="summary-name">{user.firstname} {user.lastname}</div>
            <div className="summary-username">@{user.username}</div>
          </div>
        </div>
        <dl className="details-grid">
          <div><dt>First name</dt><dd>{user.firstname}</dd></div>
          <div><dt>Last name</dt><dd>{user.lastname}</dd></div>
          <div><dt>Username</dt><dd>{user.username}</dd></div>
          <div><dt>Address</dt><dd>{user.address}</dd></div>
          <div><dt>Account created</dt><dd>{formatDate(user.createdat)}</dd></div>
        </dl>
      </section>
    </div>
  )
}

export default Dashboard
