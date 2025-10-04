import React, { useEffect, useState } from 'react'
import { supabase } from '../utils/supabaseClient'
import toast from 'react-hot-toast'
import { demoAlerts } from '../utils/demoData'

function Alerts() {
  const [alerts, setAlerts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showConfig, setShowConfig] = useState(false)

  useEffect(() => {
    fetchAlerts()
  }, [])

  const fetchAlerts = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('alerts')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching alerts:', error)
      setAlerts(demoAlerts)
      toast((t) => 'Showing demo alerts')
    } else {
      const rows = data || []
      setAlerts(rows.length > 0 ? rows : demoAlerts)
    }
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="p-6 mx-auto max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-heading bold-typography"><span className="gradient-text">Alerts</span></h1>
          <button className="btn btn-modern" disabled>Loading...</button>
        </div>
        <div className="card-glass overflow-hidden">
          <table className="table">
            <thead>
              <tr>
                <th className="th">Type</th>
                <th className="th">Competitor</th>
                <th className="th">Message</th>
                <th className="th">Date</th>
                <th className="th">Status</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 6 }).map((_, r) => (
                <tr key={r}>
                  {Array.from({ length: 5 }).map((_, c) => (
                    <td key={c} className="td">
                      <div className="h-4 w-full max-w-[200px] rounded bg-muted animate-pulse" />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 mx-auto max-w-7xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <h1 className="font-heading bold-typography"><span className="gradient-text">Alerts</span></h1>
        <button
          onClick={() => setShowConfig(!showConfig)}
          className="btn btn-modern hover-lift"
        >
          {showConfig ? 'View History' : 'Configure Alerts'}
        </button>
      </div>

      {showConfig ? (
        <div className="card card-glass p-6 rounded-xl">
          <h2 className="text-2xl font-heading mb-4 gradient-text">Alert Configuration</h2>
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); toast.success('Configuration saved'); setShowConfig(false) }}>
            <div>
              <label className="label">Alert Type</label>
              <select className="input-modern">
                <option>New Competitor Activity</option>
                <option>Major Product Updates</option>
                <option>Funding Announcements</option>
                <option>Partnership News</option>
              </select>
            </div>
            <div>
              <label className="label">Competitors</label>
              <select multiple className="input-modern">
                <option>All Competitors</option>
                {/* Add competitor options */}
              </select>
            </div>
            <div>
              <label className="label">Delivery Method</label>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  Email
                </label>
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  Slack
                </label>
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  Notion
                </label>
              </div>
            </div>
            <div>
              <label className="label">Frequency</label>
              <select className="input-modern">
                <option>Real-time</option>
                <option>Daily Summary</option>
                <option>Weekly Digest</option>
              </select>
            </div>
            <button type="submit" className="btn btn-modern hover-lift">
              Save Configuration
            </button>
          </form>
        </div>
      ) : (
        <div className="card card-glass overflow-hidden hover-lift">
          <table className="table">
            <thead>
              <tr>
                <th className="th">Type</th>
                <th className="th">Competitor</th>
                <th className="th">Message</th>
                <th className="th">Date</th>
                <th className="th">Status</th>
              </tr>
            </thead>
            <tbody>
              {alerts.map((alert) => (
                <tr key={alert.id} className="row-hover">
                  <td className="td whitespace-nowrap">{alert.type}</td>
                  <td className="td whitespace-nowrap">{alert.competitor_name}</td>
                  <td className="td">{alert.message}</td>
                  <td className="td whitespace-nowrap">{new Date(alert.created_at).toLocaleDateString()}</td>
                  <td className="td whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      alert.status === 'read' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {alert.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {alerts.length === 0 && (
            <div className="text-center py-16 text-muted-foreground card-glass rounded-xl mt-6">
              <p className="text-sm">No alerts available.</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Alerts
