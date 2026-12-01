import { useState } from 'react'
import type { FormEvent } from 'react'

function Auth() {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch(
        `http://localhost:8000/auth.php?action=${mode}`,
        {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, password }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong')
      }

      window.location.href = '/'
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Connection error'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <a href="/">← Back to store</a>

      <form className="auth-form" onSubmit={handleSubmit}>
        <h1>
          {mode === 'login' ? 'Log in' : 'Create account'}
        </h1>

        <label>Email</label>
        <input
          type="email"
          placeholder="Email address"
          aria-label="Email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Password"
          aria-label="Password"
          autoComplete={
            mode === 'login' ? 'current-password' : 'new-password'
          }
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={8}
          required
        />

        {error && <p className="auth-error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading
            ? 'Please wait...'
            : mode === 'login'
              ? 'Log in'
              : 'Register'}
        </button>

        <button
          type="button"
          className="switch-auth"
          onClick={() => {
            setMode(mode === 'login' ? 'register' : 'login')
            setError('')
          }}
        >
          {mode === 'login'
            ? 'Create an account'
            : 'Already have an account? Log in'}
        </button>
      </form>
    </main>
  )
}

export default Auth