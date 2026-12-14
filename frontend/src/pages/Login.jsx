import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import FormField from '../components/FormField'
import PasswordField from '../components/PasswordField'
import LogoMark from '../components/LogoMark'
import { authService } from '../services/authService'
import { useAuth } from '../context/useAuth'

function Login() {
  const [form, setForm] = useState({ username: '', password: '', remember: false })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { setUser } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  function updateField(event) {
    const { name, value, checked, type } = event.target
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    if (!form.username.trim() || !form.password) {
      setError('Enter your username and password.')
      return
    }

    setSubmitting(true)
    try {
      const { data } = await authService.login({
        username: form.username.trim(),
        password: form.password,
        remember: form.remember,
      })
      setUser(data.user)
      navigate('/dashboard', { replace: true })
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to connect. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-layout" aria-labelledby="login-title">
        <div className="auth-aside">
          <Link className="auth-brand" to="/login"><LogoMark /> <span>SecureAccess</span></Link>
          <div className="auth-aside-copy">
            <h2>Login</h2>
            <p>Welcome back!<br />Sign in to continue.</p>
          </div>
          <div className="aside-orbit aside-orbit-one" />
          <div className="aside-orbit aside-orbit-two" />
        </div>
        <div className="auth-form-panel">
          <div className="auth-heading">
            <h1 id="login-title">Sign In</h1>
            <p>Enter your credentials to access your account.</p>
          </div>
          {location.state?.message && <div className="success-message" role="status">{location.state.message}</div>}
          {location.state?.error && <div className="form-error" role="alert">{location.state.error}</div>}
          {error && <div className="form-error" role="alert">{error}</div>}
          <form className="auth-form" onSubmit={handleSubmit}>
            <FormField
              label="Username"
              name="username"
              value={form.username}
              onChange={updateField}
              autoComplete="username"
              maxLength={50}
              placeholder="Username"
              icon="user"
            />
            <PasswordField
              label="Password"
              name="password"
              value={form.password}
              onChange={updateField}
              autoComplete="current-password"
              placeholder="Password"
            />
            <label className="remember-option">
              <input type="checkbox" name="remember" checked={form.remember} onChange={updateField} />
              <span>Remember me</span>
            </label>
            <button className="primary-button" type="submit" disabled={submitting}>
              {submitting ? 'Signing in…' : 'Login'}
            </button>
          </form>
          <p className="auth-footer">Don’t have an account? <Link to="/register">Register</Link></p>
        </div>
      </section>
    </main>
  )
}

export default Login
