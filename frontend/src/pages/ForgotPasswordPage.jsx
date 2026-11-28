import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../components/auth/AuthLayout'

export default function ForgotPasswordPage() {
  const [notice, setNotice] = useState('')

  function submit(event) {
    event.preventDefault()
    event.currentTarget.reset()
    setNotice('Password reset is unavailable until the backend authentication API is connected. No reset email was sent.')
  }

  return (
    <AuthLayout
      title="Reset your password"
      description="Enter your account email to request a password reset."
      footer={<>Remembered your password? <Link to="/login">Back to login</Link></>}
    >
      <form className="auth-form" onSubmit={submit}>
        <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
        {notice && <p className="auth-notice" role="status">{notice}</p>}
        <button className="auth-button primary full-width" type="submit">Request reset link</button>
      </form>
    </AuthLayout>
  )
}
