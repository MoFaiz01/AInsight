import React, { useEffect, useState } from 'react'
import { supabase } from '../utils/supabaseClient'
import { Link, useLocation } from 'react-router-dom'
import toast from 'react-hot-toast'
import Modal from '../components/Modal'
import SkeletonTable from '../components/SkeletonTable'
import { demoCompetitors } from '../utils/demoData'

function Competitors() {
  const [competitors, setCompetitors] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [adding, setAdding] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formUrl, setFormUrl] = useState('')
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [deleteId, setDeleteId] = useState(null)

  const location = useLocation()
  useEffect(() => {
    fetchCompetitors()
  }, [])

  // Open add modal via query param ?add=1
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    if (params.get('add') === '1') {
      setIsModalOpen(true)
    }
  }, [location.search])

  const fetchCompetitors = async () => {
    setLoading(true)
    const { data, error } = await supabase.from('competitors').select('*')
    if (error) {
      console.error('Error fetching competitors:', error)
      // Fallback to demo data
      setCompetitors(demoCompetitors)
      toast((t) => 'Showing demo competitors')
    } else {
      const rows = data || []
      setCompetitors(rows.length > 0 ? rows : demoCompetitors)
    }
    setLoading(false)
  }

  const handleAddCompetitor = async (e) => {
    e?.preventDefault?.()
    if (!formUrl) return
    setAdding(true)
    try {
      const { data, error } = await supabase.functions.invoke('scrape-competitor', {
        body: { url: formUrl },
      })
      if (error) throw error
      if (!data?.success) {
        throw new Error(data?.error || 'Failed to add competitor')
      }
      toast.success('Competitor added')
      setIsModalOpen(false)
      setFormUrl('')
      await fetchCompetitors()
    } catch (e) {
      console.error(e)
      toast.error(e.message || 'Something went wrong')
    } finally {
      setAdding(false)
    }
  }

  const filteredCompetitors = competitors.filter(competitor =>
    competitor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    competitor.website.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleDelete = (id) => {
    setDeleteId(id)
    setIsDeleteOpen(true)
  }

  const confirmDelete = async () => {
    if (!deleteId) return
    const id = deleteId
    setAdding(true)
    try {
      const { error } = await supabase.from('competitors').delete().eq('id', id)
      if (error) throw error
      setCompetitors((prev) => prev.filter((c) => c.id !== id))
      toast.success('Deleted')
    } catch (e) {
      console.error(e)
      toast.error(e.message || 'Failed to delete')
    } finally {
      setAdding(false)
      setIsDeleteOpen(false)
      setDeleteId(null)
    }
  }

  if (loading) {
    return (
      <div className="p-6 mx-auto max-w-7xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <h1 className="font-heading bold-typography"><span className="gradient-text">Competitors</span></h1>
          <button className="btn btn-modern hover-lift" disabled>
            Loading...
          </button>
        </div>
        <SkeletonTable columns={4} rows={6} />
      </div>
    )
  }

  return (
    <div className="p-6 mx-auto max-w-7xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <h1 className="font-heading bold-typography"><span className="gradient-text">Competitors</span></h1>
        <button
          onClick={() => setIsModalOpen(true)}
          disabled={adding}
          className={`btn btn-modern hover-lift ${adding ? 'opacity-80' : ''}`}
        >
          {adding ? 'Adding...' : 'Add Competitor'}
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search competitors..."
          className="input-modern"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Competitors Table */}
      <div className="card card-hover card-glass overflow-hidden hover-lift">
        <table className="table">
          <thead>
            <tr>
              <th className="th">Name</th>
              <th className="th">Website</th>
              <th className="th">Industry</th>
              <th className="th">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCompetitors.map((competitor) => (
              <tr key={competitor.id} className="row-hover">
                <td className="td whitespace-nowrap">
                  <Link to={`/competitors/${competitor.id}`} className="text-primary hover:underline">
                    {competitor.name}
                  </Link>
                </td>
                <td className="td whitespace-nowrap">
                  <a href={competitor.website} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    {competitor.website}
                  </a>
                </td>
                <td className="td whitespace-nowrap">{competitor.industry}</td>
                <td className="td whitespace-nowrap">
                  <button
                    onClick={() => handleDelete(competitor.id)}
                    className="btn btn-destructive hover-lift"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredCompetitors.length === 0 && (
        <div className="text-center py-16 text-muted-foreground card-glass rounded-xl mt-6">
          <p className="text-sm">No competitors found.</p>
        </div>
      )}

      <Modal
        open={isModalOpen}
        title="Add Competitor"
        onClose={() => !adding && setIsModalOpen(false)}
        footer={[
          <button key="cancel" className="btn btn-ghost" onClick={() => setIsModalOpen(false)} disabled={adding}>Cancel</button>,
          <button key="save" className="btn btn-modern hover-lift" onClick={handleAddCompetitor} disabled={adding || !formUrl}>{adding ? 'Adding...' : 'Add'}</button>
        ]}
      >
        <form onSubmit={handleAddCompetitor} className="space-y-3">
          <label className="label" htmlFor="url">Website URL</label>
          <input
            id="url"
            type="url"
            className="input-modern"
            placeholder="https://example.com"
            value={formUrl}
            onChange={(e) => setFormUrl(e.target.value)}
            required
          />
        </form>
      </Modal>

      <Modal
        open={isDeleteOpen}
        title="Delete Competitor"
        onClose={() => !adding && setIsDeleteOpen(false)}
        footer={[
          <button key="cancel" className="btn btn-ghost" onClick={() => setIsDeleteOpen(false)} disabled={adding}>Cancel</button>,
          <button key="delete" className="btn btn-destructive hover-lift" onClick={confirmDelete} disabled={adding}>{adding ? 'Deleting...' : 'Delete'}</button>
        ]}
      >
        <p>Are you sure you want to delete this competitor? This action cannot be undone.</p>
      </Modal>
    </div>
  )
}

export default Competitors
