import React, { useEffect, useState } from 'react'
import { supabase } from '../utils/supabaseClient'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { demoInsights, demoCompetitors } from '../utils/demoData'

function Insights() {
  const [insights, setInsights] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all') // all, competitor, type

  useEffect(() => {
    fetchInsights()
  }, [])

  const fetchInsights = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('insights')
      .select(`
        *,
        competitors (name)
      `)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching insights:', error)
      // Fallback to demo insights enriched with competitor names
      const compById = new Map(demoCompetitors.map(c => [c.id, c]))
      const enriched = demoInsights.map(i => ({
        ...i,
        competitors: { name: compById.get(i.competitor_id)?.name || 'Unknown' },
      }))
      setInsights(enriched)
      toast((t) => 'Showing demo insights')
    } else {
      const rows = data || []
      if (rows.length === 0) {
        const compById = new Map(demoCompetitors.map(c => [c.id, c]))
        const enriched = demoInsights.map(i => ({
          ...i,
          competitors: { name: compById.get(i.competitor_id)?.name || 'Unknown' },
        }))
        setInsights(enriched)
      } else {
        setInsights(rows)
      }
    }
    setLoading(false)
  }

  const filteredInsights = insights.filter(insight => {
    if (filter === 'all') return true
    // Add more filter logic as needed
    return true
  })

  const handleGenerate = async () => {
    try {
      const { data: { user }, error: uerr } = await supabase.auth.getUser()
      if (uerr || !user) throw new Error('You must be signed in')
      const payload = {
        title: 'Demo Competitive Update',
        summary: 'Automated demo insight for testing buttons.',
        type: 'general',
        user_id: user.id,
      }
      const { error } = await supabase.from('insights').insert(payload)
      if (error) throw error
      toast.success('Generated demo insight')
      await fetchInsights()
    } catch (e) {
      console.error(e)
      toast.error(e.message || 'Failed to generate')
    }
  }

  const handleDelete = async (id) => {
    if (!id) return
    try {
      const { error } = await supabase.from('insights').delete().eq('id', id)
      if (error) throw error
      toast.success('Deleted')
      setInsights((prev) => prev.filter((x) => x.id !== id))
    } catch (e) {
      console.error(e)
      toast.error(e.message || 'Failed to delete')
    }
  }

  const handleExport = (insight) => {
    try {
      const blob = new Blob([JSON.stringify(insight, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `insight-${insight.id}.json`
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
    } catch (e) {
      console.error(e)
      toast.error('Export failed')
    }
  }

  if (loading) {
    return (
      <div className="p-6 mx-auto max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-heading bold-typography"><span className="gradient-text">Insights</span></h1>
          <button className="btn btn-modern" disabled>Loading...</button>
        </div>
        <div className="card-glass p-6 rounded-xl">
          <div className="h-24 bg-muted/40 rounded animate-pulse" />
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 mx-auto max-w-7xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <h1 className="font-heading bold-typography"><span className="gradient-text">Insights</span></h1>
        <button className="btn btn-modern hover-lift" onClick={handleGenerate}>
          Generate New Report
        </button>
      </div>

      {/* Filters */}
      <div className="mb-6">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="input-modern max-w-xs"
        >
          <option value="all">All Insights</option>
          <option value="competitor">By Competitor</option>
          <option value="type">By Type</option>
        </select>
      </div>

      {/* Insights List */}
      <div className="space-y-4">
        {filteredInsights.map((insight) => (
          <div key={insight.id} className="card card-glass p-6 hover-lift">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-xl font-semibold mb-2">
                  <Link to={`/insights/${insight.id}`} className="text-primary hover:underline">
                    {insight.title}
                  </Link>
                </h2>
                <p className="text-muted-foreground mb-2">{insight.summary}</p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <span>Competitor: {insight.competitors?.name || 'Unknown'}</span>
                  <span>Type: {insight.type || 'General'}</span>
                  <span>{new Date(insight.created_at).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="btn btn-accent text-sm px-3 py-1 hover-lift" onClick={() => handleExport(insight)}>
                  Export
                </button>
                <button className="btn btn-destructive text-sm px-3 py-1 hover-lift" onClick={() => handleDelete(insight.id)}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredInsights.length === 0 && (
        <div className="text-center py-16 text-muted-foreground card-glass rounded-xl mt-6">
          <p className="text-sm">No insights available.</p>
        </div>
      )}
    </div>
  )
}

export default Insights
