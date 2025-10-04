import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../utils/supabaseClient'
import toast from 'react-hot-toast'

function Onboarding() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [url, setUrl] = useState('')
  const [cadence, setCadence] = useState('daily')
  const [saving, setSaving] = useState(false)

  const next = () => setStep((s) => Math.min(3, s + 1))
  const back = () => setStep((s) => Math.max(1, s - 1))

  const saveAndFinish = async () => {
    try {
      setSaving(true)
      const { data: { user }, error: uerr } = await supabase.auth.getUser()
      if (uerr || !user) throw new Error('You must be signed in')

      // Insert competitor if provided
      if (url) {
        const payload = {
          name: new URL(url).hostname,
          website: url,
          user_id: user.id,
        }
        const { error: compErr } = await supabase.from('competitors').insert(payload)
        if (compErr) throw compErr
      }

      // Save basic preferences (create profiles row if not exists)
      await supabase.rpc('ensure_profile', { uid: user.id }).catch(() => {})
      const { error: prefErr } = await supabase
        .from('profiles')
        .update({ alert_cadence: cadence })
        .eq('id', user.id)
      if (prefErr) {
        // Try insert if update fails
        await supabase.from('profiles').insert({ id: user.id, alert_cadence: cadence }).catch(() => {})
      }

      toast.success('Onboarding complete')
      navigate('/')
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e)
      toast.error(e.message || 'Failed to complete onboarding')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-heading mb-6">Welcome to AInsight</h1>
      <div className="card p-6">
        {step === 1 && (
          <div>
            <h2 className="text-xl font-semibold mb-2">Add your first competitor</h2>
            <p className="text-muted-foreground mb-4">Paste a website URL to get started. You can skip and add later.</p>
            <input
              className="input mb-4"
              type="url"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
            <div className="flex justify-between">
              <div />
              <button className="btn btn-primary" onClick={next}>Next</button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-xl font-semibold mb-2">Alert cadence</h2>
            <p className="text-muted-foreground mb-4">How often should we notify you?</p>
            <select className="input mb-4" value={cadence} onChange={(e) => setCadence(e.target.value)}>
              <option value="realtime">Real-time</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
            </select>
            <div className="flex justify-between">
              <button className="btn btn-secondary" onClick={back}>Back</button>
              <button className="btn btn-primary" onClick={next}>Next</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-xl font-semibold mb-2">All set!</h2>
            <p className="text-muted-foreground mb-4">We’ll use your preferences to tailor your dashboard.</p>
            <div className="flex justify-between">
              <button className="btn btn-secondary" onClick={back} disabled={saving}>Back</button>
              <button className="btn btn-primary" onClick={saveAndFinish} disabled={saving}>
                {saving ? 'Finishing...' : 'Finish'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Onboarding
