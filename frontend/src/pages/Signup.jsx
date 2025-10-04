import React, { useState } from 'react'
import { supabase } from '../utils/supabaseClient'
import { useNavigate } from 'react-router-dom'

function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const handleSignup = async (e) => {
    e.preventDefault()
    setError(null)
    if (password !== confirmPassword) {
      setError("Passwords do not match")
      return
    }
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) {
      setError(error.message)
    } else {
      navigate('/login')
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-background px-4 bold-typography">
      <div className="mb-6">
        <img
          src={import.meta.env.VITE_BRAND_LOGO || '/brand-logo.png'}
          alt="AInsight"
          className="h-12 w-auto select-none"
        />
        <h1 className="sr-only">AInsight</h1>
      </div>
      <div className="w-full max-w-md p-8 glass rounded-3xl hover-lift depth-3d">
        <h1 className="text-4xl font-bold mb-6 gradient-text">Sign Up</h1>
        {error && <p className="text-destructive mb-4 glow-destructive">{error}</p>}
        <form onSubmit={handleSignup} className="space-y-4">
          <label className="label" htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            className="input-modern"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
          <label className="label" htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            className="input-modern"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="new-password"
          />
          <label className="label" htmlFor="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            type="password"
            className="input-modern"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            autoComplete="new-password"
          />
          <button type="submit" className="btn btn-modern w-full hover-lift">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  )
}

export default Signup
