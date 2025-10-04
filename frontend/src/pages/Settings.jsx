import React, { useState, useEffect } from 'react'
import { supabase } from '../utils/supabaseClient'
import toast from 'react-hot-toast'

function Settings() {
  const [profile, setProfile] = useState({ email: '', fullName: '' })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    setLoading(true)
    const { data: { user }, error: uerr } = await supabase.auth.getUser()
    if (uerr || !user) {
      setError('User not logged in')
      setLoading(false)
      return
    }
    const { data, error } = await supabase
      .from('profiles')
      .select('email, full_name')
      .eq('id', user.id)
      .single()

    if (error) {
      setError(error.message)
    } else {
      setProfile({ email: data.email, fullName: data.full_name })
    }
    setLoading(false)
  }

  const handleUpdate = async (e) => {
    e.preventDefault()
    setError(null)
    const { data: { user }, error: uerr } = await supabase.auth.getUser()
    if (uerr || !user) {
      setError('User not logged in')
      return
    }
    const { error } = await supabase
      .from('profiles')
      .update({ full_name: profile.fullName })
      .eq('id', user.id)

    if (error) {
      setError(error.message)
    } else {
      toast.success('Profile updated successfully')
    }
  }

  if (loading) {
    return (
      <div className="p-6 mx-auto max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-heading bold-typography"><span className="gradient-text">Settings</span></h1>
          <button className="btn btn-modern" disabled>Loading...</button>
        </div>
        <div className="card-glass p-6 rounded-xl">
          <div className="h-24 bg-muted/40 rounded animate-pulse" />
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 mx-auto max-w-2xl">
      <h1 className="font-heading bold-typography mb-6"><span className="gradient-text">Settings</span></h1>
      {error && <p className="text-destructive mb-4 glow-destructive">{error}</p>}
      <form onSubmit={handleUpdate} className="space-y-4 card card-glass p-6 rounded-xl">
        <div>
          <label className="label" htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            className="input-modern"
            value={profile.email}
            disabled
          />
        </div>
        <div>
          <label className="label" htmlFor="fullName">Full Name</label>
          <input
            id="fullName"
            type="text"
            className="input-modern"
            value={profile.fullName}
            onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
          />
        </div>
        <button type="submit" className="btn btn-modern hover-lift">
          Update Profile
        </button>
      </form>
    </div>
  )
}

export default Settings
