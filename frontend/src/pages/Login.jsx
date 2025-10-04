import React, { useState } from 'react'
import { supabase } from '../utils/supabaseClient'
import { useNavigate } from 'react-router-dom'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setError(null)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setError(error.message)
    } else {
      navigate('/onboarding')
    }
  }

  const handleGoogleLogin = async () => {
    setError(null)
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
      },
    })
    if (error) setError(error.message)
  }

  return (
    <>
      <div className="min-h-screen flex flex-col justify-center items-center bg-background px-4 bold-typography">
        <div className="mb-6">
          <img
          src="/brand-logo.png"
            alt="AInsight"
            className="h-12 w-auto select-none"
          />
          <h1 className="sr-only">AInsight</h1>
        </div>
        <div className="w-full max-w-md p-8 glass rounded-3xl hover-lift depth-3d">
          <h2 className="text-4xl font-bold mb-6 organic-shape">Login</h2>
          {error && <p className="text-destructive mb-4 glow-destructive">{error}</p>}
          <form onSubmit={handleLogin} className="space-y-4">
            <label className="label" htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              className="input focus-visible"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
            <label className="label" htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              className="input focus-visible"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
            <button
              type="submit"
              className="btn btn-primary w-full glow hover-lift"
            >
              Log In
            </button>
          </form>
          <div className="mt-4">
            <button onClick={handleGoogleLogin} className="btn btn-secondary w-full hover-lift">
              Continue with Google
            </button>
          </div>
        </div>
        <p className="mt-6 text-center text-muted-foreground">
          Don't have an account?{' '}
          <a href="/signup" className="text-primary hover:underline glow-accent">
            Sign up
          </a>
        </p>
      </div>
    </>
  )
}

export default Login
