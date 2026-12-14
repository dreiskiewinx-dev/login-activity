import { useAuth } from '../context/useAuth'

function formatDate(value) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'long',
    timeStyle: 'short',
  }).format(new Date(value))
}

function Profile() {
  const { user } = useAuth()

  return (
    <div className="content-page">
      <header className="page-header">
        <div>
          <h1>Profile</h1>
          <p>Your personal and account information.</p>
        </div>
      </header>
      <section className="information-card" aria-labelledby="profile-details-title">
        <div className="card-heading">
          <div>
            <h2 id="profile-details-title">Profile details</h2>
            <p>Information associated with your account</p>
          </div>
        </div>
        <dl className="details-grid profile-details-grid">
          <div><dt>First name</dt><dd>{user.firstname}</dd></div>
          <div><dt>Last name</dt><dd>{user.lastname}</dd></div>
          <div><dt>Username</dt><dd>{user.username}</dd></div>
          <div><dt>Address</dt><dd>{user.address}</dd></div>
          <div><dt>Created date</dt><dd>{formatDate(user.createdat)}</dd></div>
          <div><dt>Updated date</dt><dd>{formatDate(user.updatedat)}</dd></div>
        </dl>
      </section>
    </div>
  )
}

export default Profile
