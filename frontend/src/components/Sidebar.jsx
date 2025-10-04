import React from 'react'
import { useNavigate } from 'react-router-dom'

function Sidebar({ sidebarOpen, setSidebarOpen, filterType, setFilterType }) {
  const navigate = useNavigate()

  const handleFilterClick = (type) => {
    setFilterType(type)
    // Close sidebar on mobile after selection
    setSidebarOpen(false)
  }

  const handleNavigate = (path) => {
    navigate(path)
    setSidebarOpen(false)
  }

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 card-glass p-4 overflow-auto transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 md:z-auto shadow-lg md:shadow-none hover-lift ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-6">
          <h3 className="text-lg font-heading mb-3 text-muted-foreground">Quick Filters</h3>
          <div className="space-y-2">
            <button
              className={`block w-full text-left px-3 py-2 rounded-lg transition-colors duration-200 ${
                filterType === 'all' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted/60'
              }`}
              onClick={() => handleFilterClick('all')}
            >
              All
            </button>
            <button
              className={`block w-full text-left px-3 py-2 rounded-lg transition-colors duration-200 ${
                filterType === 'highImpact' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted/60'
              }`}
              onClick={() => handleFilterClick('highImpact')}
            >
              High Impact
            </button>
            <button
              className={`block w-full text-left px-3 py-2 rounded-lg transition-colors duration-200 ${
                filterType === 'recent' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted/60'
              }`}
              onClick={() => handleFilterClick('recent')}
            >
              Recent
            </button>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-lg font-heading mb-3 text-muted-foreground">Favorites</h3>
          <div className="space-y-2">
            <button
              className="block w-full text-left px-3 py-2 rounded-lg text-foreground/90 hover:bg-muted/60 transition-colors duration-200"
              onClick={() => handleNavigate('/competitors?favorite=CompetitorA')}
            >
              Competitor A
            </button>
            <button
              className="block w-full text-left px-3 py-2 rounded-lg text-foreground/90 hover:bg-muted/60 transition-colors duration-200"
              onClick={() => handleNavigate('/competitors?favorite=CompetitorB')}
            >
              Competitor B
            </button>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-lg font-heading mb-3 text-muted-foreground">Recent Items</h3>
          <div className="space-y-2">
            <button
              className="block w-full text-left px-3 py-2 rounded-lg text-foreground/90 hover:bg-muted/60 transition-colors duration-200"
              onClick={() => handleNavigate('/insights?item=Insight1')}
            >
              Insight 1
            </button>
            <button
              className="block w-full text-left px-3 py-2 rounded-lg text-foreground/90 hover:bg-muted/60 transition-colors duration-200"
              onClick={() => handleNavigate('/alerts?item=Alert2')}
            >
              Alert 2
            </button>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-heading mb-3 text-muted-foreground">Integration Shortcuts</h3>
          <div className="space-y-2">
            <button
              className="block w-full text-left px-3 py-2 rounded-lg text-foreground/90 hover:bg-muted/60 transition-colors duration-200"
              onClick={() => handleNavigate('/integrations#slack')}
            >
              Slack
            </button>
            <button
              className="block w-full text-left px-3 py-2 rounded-lg text-foreground/90 hover:bg-muted/60 transition-colors duration-200"
              onClick={() => handleNavigate('/integrations#notion')}
            >
              Notion
            </button>
            <button
              className="block w-full text-left px-3 py-2 rounded-lg text-foreground/90 hover:bg-muted/60 transition-colors duration-200"
              onClick={() => handleNavigate('/integrations#email')}
            >
              Email
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
