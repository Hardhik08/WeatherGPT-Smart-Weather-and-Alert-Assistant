import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../components/auth/AuthLayout'

export default function LoginPage() {
  const [notice, setNotice] = useState('')

  function submit(event) {
    event.preventDefault()
    event.currentTarget.reset()
    setNotice('Login is unavailable until the backend authentication API is connected. No credentials were submitted.')
  }

  return (
    <AuthLayout
      title="Welcome back"
      description="Log in to access your WeatherGPT services."
      footer={<>New to WeatherGPT? <Link to="/register">Create an account</Link></>}
    >
      <form className="auth-form" onSubmit={submit}>
        <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
        <label>Password<input name="password" type="password" autoComplete="current-password" required placeholder="Enter your password" /></label>
        {notice && <p className="auth-notice" role="status">{notice}</p>}
        <button className="auth-button primary full-width" type="submit">Log in</button>
        <Link className="auth-inline-link" to="/forgot-password">Forgot your password?</Link>
      </form>
    </AuthLayout>
  )
}
