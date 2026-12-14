import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import FormField from '../components/FormField'
import PasswordField from '../components/PasswordField'
import LogoMark from '../components/LogoMark'
import { authService } from '../services/authService'

const initialForm = {
  firstname: '',
  lastname: '',
  username: '',
  password: '',
  confirmPassword: '',
  address: '',
}

function Register() {
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    if (new TextEncoder().encode(form.password).length > 72) {
      setError('Password must be no more than 72 bytes.')
      return
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setSubmitting(true)
    try {
      await authService.register({
        firstname: form.firstname,
        lastname: form.lastname,
        username: form.username,
        password: form.password,
        address: form.address,
      })
      navigate('/login', {
        replace: true,
        state: { message: 'Your account is ready. Sign in to continue.' },
      })
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to create your account. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-layout register-layout" aria-labelledby="register-title">
        <div className="auth-aside">
          <Link className="auth-brand" to="/login"><LogoMark /> <span>SecureAccess</span></Link>
          <div className="auth-aside-copy">
            <h2>Create Account</h2>
            <p>Join us and get started!</p>
          </div>
          <div className="aside-orbit aside-orbit-one" />
          <div className="aside-orbit aside-orbit-two" />
        </div>
        <div className="auth-form-panel register-form-panel">
          <div className="auth-heading">
            <h1 id="register-title">Register</h1>
            <p>Fill in the details below to create your account.</p>
          </div>
          {error && <div className="form-error" role="alert">{error}</div>}
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <FormField label="First name" name="firstname" value={form.firstname} onChange={updateField}
                autoComplete="given-name" maxLength={100} placeholder="First name" />
              <FormField label="Last name" name="lastname" value={form.lastname} onChange={updateField}
                autoComplete="family-name" maxLength={100} placeholder="Last name" />
            </div>
            <FormField label="Username" name="username" value={form.username} onChange={updateField}
              autoComplete="username" maxLength={50} placeholder="Username" icon="user" />
            <PasswordField label="Password" name="password" value={form.password} onChange={updateField}
              autoComplete="new-password" placeholder="Password" />
            <PasswordField label="Confirm password" name="confirmPassword" value={form.confirmPassword}
              onChange={updateField} autoComplete="new-password" placeholder="Confirm password" />
            <FormField label="Address" name="address" value={form.address} onChange={updateField}
              autoComplete="street-address" maxLength={255} placeholder="Address" />
            <button className="primary-button" type="submit" disabled={submitting}>
              {submitting ? 'Creating account…' : 'Register'}
            </button>
          </form>
          <p className="auth-footer">Already have an account? <Link to="/login">Login</Link></p>
        </div>
      </section>
    </main>
  )
}

export default Register
