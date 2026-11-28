import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../components/auth/AuthLayout'

export default function RegisterPage() {
  const [notice, setNotice] = useState('')

  function submit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    if (formData.get('password') !== formData.get('confirmPassword')) {
      setNotice('Passwords do not match.')
      return
    }
    event.currentTarget.reset()
    setNotice('Registration is unavailable until the backend authentication API is connected. No account was created.')
  }

  return (
    <AuthLayout
      title="Create your account"
      description="Sign up to save places, manage alerts, and use your WeatherGPT workspace."
      footer={<>Already registered? <Link to="/login">Log in</Link></>}
    >
      <form className="auth-form" onSubmit={submit}>
        <label>Name<input name="name" autoComplete="name" required placeholder="Your name" /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
        <label>Password<input name="password" type="password" autoComplete="new-password" minLength={8} required placeholder="At least 8 characters" /></label>
        <label>Confirm password<input name="confirmPassword" type="password" autoComplete="new-password" minLength={8} required placeholder="Re-enter your password" /></label>
        {notice && <p className="auth-notice" role="status">{notice}</p>}
        <button className="auth-button primary full-width" type="submit">Create account</button>
      </form>
    </AuthLayout>
  )
}
