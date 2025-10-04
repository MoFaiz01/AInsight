import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { supabase } from '../utils/supabaseClient'
import { demoInsights, demoCompetitors } from '../utils/demoData'

function InsightDetail() {
  const { id } = useParams()
  const [insight, setInsight] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchInsightDetail()
  }, [id])

  const fetchInsightDetail = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('insights')
      .select(`
        *,
        competitors (name, website)
      `)
      .eq('id', id)
      .single()

    if (error) {
      console.error('Error fetching insight:', error)
      // Fallback to demo insight
      const demo = demoInsights.find((i) => String(i.id) === String(id))
      if (demo) {
        const comp = demoCompetitors.find((c) => String(c.id) === String(demo.competitor_id))
        setInsight({ ...demo, competitors: { name: comp?.name, website: comp?.website } })
      }
    } else {
      if (data) {
        setInsight(data)
      } else {
        const demo = demoInsights.find((i) => String(i.id) === String(id))
        if (demo) {
          const comp = demoCompetitors.find((c) => String(c.id) === String(demo.competitor_id))
          setInsight({ ...demo, competitors: { name: comp?.name, website: comp?.website } })
        }
      }
    }
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="p-6 mx-auto max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-heading bold-typography"><span className="gradient-text">Insight</span></h1>
          <button className="btn btn-modern" disabled>Loading...</button>
        </div>
        <div className="card-glass p-6 rounded-xl">
          <div className="h-24 bg-muted/40 rounded animate-pulse" />
        </div>
      </div>
    )
  }

  if (!insight) {
    return (
      <div className="p-6 mx-auto max-w-7xl">
        <div className="text-center py-16 text-muted-foreground card-glass rounded-xl mt-6">
          <p className="text-sm">Insight not found.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 mx-auto max-w-7xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <h1 className="font-heading bold-typography"><span className="gradient-text">{insight.title}</span></h1>
        <div className="flex gap-2">
          <button className="btn btn-accent hover-lift">Export PDF</button>
          <button className="btn btn-modern hover-lift">Share</button>
        </div>
      </div>

      {/* Insight Metadata */}
      <div className="card card-glass p-6 rounded-xl mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="label">Competitor</label>
            <p className="text-primary font-semibold">{insight.competitors?.name || 'Unknown'}</p>
            <a href={insight.competitors?.website} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline">
              {insight.competitors?.website}
            </a>
          </div>
          <div>
            <label className="label">Type</label>
            <p>{insight.type || 'General'}</p>
          </div>
          <div>
            <label className="label">Generated</label>
            <p>{new Date(insight.created_at).toLocaleDateString()}</p>
          </div>
        </div>
        <div>
          <label className="label mb-2">Summary</label>
          <p className="text-muted-foreground">{insight.summary}</p>
        </div>
      </div>

      {/* Full Report */}
      <div className="card card-glass p-6 rounded-xl">
        <h2 className="text-2xl font-heading mb-4 gradient-text">Full Report</h2>
        <div className="prose max-w-none">
          {insight.full_report ? (
            <div dangerouslySetInnerHTML={{ __html: insight.full_report }} />
          ) : (
            <p className="text-muted-foreground">Full report content not available.</p>
          )}
        </div>
      </div>

      {/* Recommendations */}
      {insight.recommendations && (
        <div className="card card-glass p-6 rounded-xl mt-8">
          <h2 className="text-2xl font-heading mb-4 gradient-text">Recommendations</h2>
          <div className="prose max-w-none">
            <div dangerouslySetInnerHTML={{ __html: insight.recommendations }} />
          </div>
        </div>
      )}
    </div>
  )
}

export default InsightDetail
