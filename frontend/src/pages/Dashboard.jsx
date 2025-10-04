import React, { useEffect, useState } from 'react'
import { supabase } from '../utils/supabaseClient'
import Chart from 'react-apexcharts'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { demoCompetitors, demoInsights, demoAlerts } from '../utils/demoData'
import { PlusIcon, DocumentChartBarIcon, EyeIcon } from '@heroicons/react/24/outline'

function Dashboard() {
  const navigate = useNavigate()
  const [competitors, setCompetitors] = useState([])
  const [insights, setInsights] = useState([])
  const [stats, setStats] = useState({ totalCompetitors: 0, activeAlerts: 0, recentInsights: 0 })
  const [chartSeries, setChartSeries] = useState([
    { name: 'Competitors', data: [] },
    { name: 'Insights', data: [] },
  ])
  const [chartOptions, setChartOptions] = useState({
    chart: { type: 'area', height: 280, toolbar: { show: false } },
    dataLabels: { enabled: false },
    stroke: { curve: 'smooth', width: 2 },
    fill: { type: 'gradient', gradient: { opacityFrom: 0.4, opacityTo: 0.1 } },
    colors: ['#3b82f6', '#f59e0b'],
    xaxis: { categories: [] },
    grid: { borderColor: 'hsl(var(--border))' },
    theme: { mode: 'light' },
    legend: { position: 'top' },
  })

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    // Fetch competitors
    const { data: competitorsData, error: compErr } = await supabase.from('competitors').select('*')
    let compRows = competitorsData || []
    const useDemoCompetitors = compErr || compRows.length === 0
    if (useDemoCompetitors) {
      // Synthesize created_at over the last 6 days for demo competitors
      compRows = demoCompetitors.map((c, idx) => ({
        ...c,
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * (5 - (idx % 6))).toISOString(),
      }))
    }
    setCompetitors(compRows)

    // Fetch insights
    const { data: insightsData, error: insErr } = await supabase.from('insights').select('*').limit(5)
    let insRows = insightsData || []
    const useDemoInsights = insErr || insRows.length === 0
    if (useDemoInsights) {
      insRows = demoInsights
    }
    setInsights(insRows)

    const usedAnyDemo = useDemoCompetitors || useDemoInsights

    // Calculate stats
    setStats({
      totalCompetitors: compRows.length,
      activeAlerts: usedAnyDemo ? demoAlerts.length : 0, // basic demo count
      recentInsights: insRows.length,
    })

    // Build a tiny 6-point trend from created_at (counts per recent 6 days)
    const buckets = (arr) => {
      const map = new Map()
      const now = new Date()
      for (let i = 5; i >= 0; i--) {
        const d = new Date(now)
        d.setDate(now.getDate() - i)
        const key = d.toISOString().substring(0, 10)
        map.set(key, 0)
      }
      arr?.forEach((row) => {
        const key = (row.created_at || '').substring(0, 10)
        if (map.has(key)) map.set(key, (map.get(key) || 0) + 1)
      })
      return { categories: Array.from(map.keys()), data: Array.from(map.values()) }
    }

    const compB = buckets(compRows)
    const insB = buckets(insRows)
    setChartOptions((o) => ({ ...o, xaxis: { categories: compB.categories } }))
    setChartSeries([
      { name: 'Competitors', data: compB.data },
      { name: 'Insights', data: insB.data },
    ])
  }

  // Removed loadDemoData function as demo seeding is no longer triggered from UI

  return (
    <div className="p-6 mx-auto max-w-7xl bold-typography">
      <h1 className="mb-8 font-heading bold-typography"><span className="gradient-text">Dashboard</span></h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card card-glass p-6 rounded-xl hover-lift">
          <h2 className="text-2xl font-bold mb-2">Total Competitors</h2>
          <p className="text-4xl font-black text-primary">{stats.totalCompetitors}</p>
        </div>
        <div className="card card-glass p-6 rounded-xl hover-lift">
          <h2 className="text-2xl font-bold mb-2">Active Alerts</h2>
          <p className="text-4xl font-black text-accent">{stats.activeAlerts}</p>
        </div>
        <div className="card card-glass p-6 rounded-xl hover-lift">
          <h2 className="text-2xl font-bold mb-2">Recent Insights</h2>
          <p className="text-4xl font-black text-primary">{stats.recentInsights}</p>
        </div>
      </div>

      {/* KPI Trend */}
      <div className="card card-glass p-6 mb-8 rounded-xl hover-lift">
        <h2 className="text-2xl font-bold mb-4">KPIs (last 6 days)</h2>
        <div className="w-full">
          <Chart options={chartOptions} series={chartSeries} type="area" height={280} />
        </div>
      </div>

      {/* Activity Feed */}
      <div className="card card-glass p-6 mb-8 rounded-xl hover-lift">
        <h2 className="text-2xl font-bold mb-4">Activity Feed</h2>
        <div className="space-y-4">
          {insights.map((insight) => (
            <div key={insight.id} className="border-l-4 border-accent pl-4 hover:bg-muted/40 p-2 rounded transition-colors duration-200 hover-lift">
              <p className="font-semibold">{insight.title}</p>
              <p className="text-muted-foreground">{insight.summary}</p>
              <p className="text-sm text-muted-foreground">{new Date(insight.created_at).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card card-glass p-6 rounded-xl hover-lift">
        <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <button className="btn btn-modern hover-lift flex items-center gap-2" onClick={() => navigate('/competitors?add=1')}>
            <PlusIcon className="w-5 h-5" />
            <span>Add Competitor</span>
          </button>
          <button className="btn btn-modern hover-lift flex items-center gap-2" onClick={() => toast('Report generation coming soon') }>
            <DocumentChartBarIcon className="w-5 h-5" />
            <span>Generate Report</span>
          </button>
          <button className="btn btn-modern hover-lift flex items-center gap-2" onClick={() => navigate('/insights')}>
            <EyeIcon className="w-5 h-5" />
            <span>View Insights</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
