import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../utils/supabaseClient'
import Modal from '../components/Modal'
import toast from 'react-hot-toast'
import { demoCompetitors, demoInsights } from '../utils/demoData'

function CompetitorDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [competitor, setCompetitor] = useState(null)
  const [insights, setInsights] = useState([])
  const [loading, setLoading] = useState(true)
  const [editOpen, setEditOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({ name: '', website: '', industry: '', founded_year: '', headquarters: '', description: '' })

  useEffect(() => {
    fetchCompetitorDetail()
  }, [id])

  const fetchCompetitorDetail = async () => {
    setLoading(true)
    // Fetch competitor details
    const { data: competitorData, error: competitorError } = await supabase
      .from('competitors')
      .select('*')
      .eq('id', id)
      .single()

    if (competitorError) {
      console.error('Error fetching competitor:', competitorError)
      const demo = demoCompetitors.find((c) => String(c.id) === String(id))
      if (demo) {
        setCompetitor(demo)
        setForm({
          name: demo.name || '',
          website: demo.website || '',
          industry: demo.industry || '',
          founded_year: demo.founded_year || '',
          headquarters: demo.headquarters || '',
          description: demo.description || '',
        })
        toast((t) => 'Showing demo competitor')
      }
    } else {
      if (competitorData) {
        setCompetitor(competitorData)
        setForm({
          name: competitorData?.name || '',
          website: competitorData?.website || '',
          industry: competitorData?.industry || '',
          founded_year: competitorData?.founded_year || '',
          headquarters: competitorData?.headquarters || '',
          description: competitorData?.description || '',
        })
      } else {
        const demo = demoCompetitors.find((c) => String(c.id) === String(id))
        if (demo) {
          setCompetitor(demo)
          setForm({
            name: demo.name || '',
            website: demo.website || '',
            industry: demo.industry || '',
            founded_year: demo.founded_year || '',
            headquarters: demo.headquarters || '',
            description: demo.description || '',
          })
        }
      }
    }

    // Fetch insights for this competitor
    const { data: insightsData, error: insightsError } = await supabase
      .from('insights')
      .select('*')
      .eq('competitor_id', id)
      .order('created_at', { ascending: false })

    if (insightsError) {
      console.error('Error fetching insights:', insightsError)
      setInsights(demoInsights.filter((i) => String(i.competitor_id) === String(id)))
    } else {
      const rows = insightsData || []
      setInsights(rows.length > 0 ? rows : demoInsights.filter((i) => String(i.competitor_id) === String(id)))
    }

    setLoading(false)
  }

  if (loading) {
    return <div className="p-6">Loading competitor details...</div>
  }

  if (!competitor) {
    return <div className="p-6">Competitor not found.</div>
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-heading">{competitor.name}</h1>
        <div className="flex gap-4">
          <button className="btn btn-primary" onClick={() => setEditOpen(true)}>Edit</button>
          <button className="btn bg-red-600 text-white hover:bg-red-700" onClick={() => setDeleteOpen(true)}>Delete</button>
        </div>
      </div>

      {/* Competitor Info */}
      <div className="card p-6 mb-8">
        <h2 className="text-2xl font-heading mb-4">Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="label">Website</label>
            <a href={competitor.website} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
              {competitor.website}
            </a>
          </div>
          <div>
            <label className="label">Industry</label>
            <p>{competitor.industry}</p>
          </div>
          <div>
            <label className="label">Founded</label>
            <p>{competitor.founded_year || 'N/A'}</p>
          </div>
          <div>
            <label className="label">Headquarters</label>
            <p>{competitor.headquarters || 'N/A'}</p>
          </div>
        </div>
        <div className="mt-4">
          <label className="label">Description</label>
          <p>{competitor.description || 'No description available.'}</p>
        </div>
      </div>

      {/* Insights Timeline */}
      <div className="card p-6">
        <h2 className="text-2xl font-heading mb-4">Insights Timeline</h2>
        {insights.length > 0 ? (
          <div className="space-y-4">
            {insights.map((insight) => (
              <div key={insight.id} className="border-l-4 border-accent pl-4">
                <h3 className="font-semibold">{insight.title}</h3>
                <p className="text-gray-600">{insight.summary}</p>
                <p className="text-sm text-gray-500">{new Date(insight.created_at).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No insights available for this competitor.</p>
        )}
      </div>

      {/* Edit Modal */}
      <Modal
        open={editOpen}
        title="Edit Competitor"
        onClose={() => !saving && setEditOpen(false)}
        footer={[
          <button key="cancel" className="btn btn-secondary" onClick={() => setEditOpen(false)} disabled={saving}>Cancel</button>,
          <button key="save" className="btn btn-primary" onClick={async () => {
            setSaving(true)
            try {
              const { error } = await supabase.from('competitors').update({
                name: form.name,
                website: form.website,
                industry: form.industry,
                founded_year: form.founded_year ? Number(form.founded_year) : null,
                headquarters: form.headquarters,
                description: form.description,
              }).eq('id', id)
              if (error) throw error
              toast.success('Competitor updated')
              setEditOpen(false)
              await fetchCompetitorDetail()
            } catch (e) {
              console.error(e)
              toast.error(e.message || 'Failed to update')
            } finally {
              setSaving(false)
            }
          }} disabled={saving}>
            {saving ? 'Saving...' : 'Save'}
          </button>
        ]}
      >
        <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="label" htmlFor="name">Name</label>
            <input id="name" className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div>
            <label className="label" htmlFor="website">Website</label>
            <input id="website" type="url" className="input" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} required />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="label" htmlFor="industry">Industry</label>
              <input id="industry" className="input" value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} />
            </div>
            <div>
              <label className="label" htmlFor="founded">Founded Year</label>
              <input id="founded" type="number" className="input" value={form.founded_year} onChange={(e) => setForm({ ...form, founded_year: e.target.value })} />
            </div>
            <div>
              <label className="label" htmlFor="hq">Headquarters</label>
              <input id="hq" className="input" value={form.headquarters} onChange={(e) => setForm({ ...form, headquarters: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="label" htmlFor="desc">Description</label>
            <textarea id="desc" className="input" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
        </form>
      </Modal>

      {/* Delete Modal */}
      <Modal
        open={deleteOpen}
        title="Delete Competitor"
        onClose={() => !saving && setDeleteOpen(false)}
        footer={[
          <button key="cancel" className="btn btn-secondary" onClick={() => setDeleteOpen(false)} disabled={saving}>Cancel</button>,
          <button key="delete" className="btn btn-accent" onClick={async () => {
            setSaving(true)
            try {
              const { error } = await supabase.from('competitors').delete().eq('id', id)
              if (error) throw error
              toast.success('Competitor deleted')
              navigate('/competitors')
            } catch (e) {
              console.error(e)
              toast.error(e.message || 'Failed to delete')
            } finally {
              setSaving(false)
              setDeleteOpen(false)
            }
          }} disabled={saving}>
            {saving ? 'Deleting...' : 'Delete'}
          </button>
        ]}
      >
        <p>Are you sure you want to delete this competitor? This action cannot be undone.</p>
      </Modal>
    </div>
  )
}

export default CompetitorDetail
