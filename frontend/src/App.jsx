import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import ErrorBoundary from './components/ErrorBoundary'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import PageTransition from './components/PageTransition'
import Footer from './components/Footer'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Competitors from './pages/Competitors'
import CompetitorDetail from './pages/CompetitorDetail'
import Insights from './pages/Insights'
import InsightDetail from './pages/InsightDetail'
import Alerts from './pages/Alerts'
import Integrations from './pages/Integrations'
import Settings from './pages/Settings'
import Onboarding from './pages/Onboarding'
import Home from './pages/Home'
import Demo from './pages/Demo'
import { supabase } from './utils/supabaseClient'

function App() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [filterType, setFilterType] = useState('all') // Added filter state

  useEffect(() => {
    const init = async () => {
      const { data } = await supabase.auth.getSession()
      setSession(data.session)
      setLoading(false)
      const { data: authListener } = supabase.auth.onAuthStateChange((_event, s) => {
        setSession(s)
      })
      return () => {
        authListener.subscription.unsubscribe()
      }
    }
    init()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-gray-500">Loading...</div>
      </div>
    )
  }

  if (!session) {
    return (
      <ErrorBoundary>
        <Router>
          <Toaster position="top-right" />
          <div className="flex flex-col min-h-screen">
            <div className="flex-1">
              <AnimatedRoutes authed={false} />
            </div>
            <Footer />
          </div>
        </Router>
      </ErrorBoundary>
    )
  }

  return (
    <ErrorBoundary>
      <Router>
        <Toaster position="top-right" />
        <div className="flex flex-col h-screen">
          <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
          <div className="flex flex-1 overflow-hidden">
            <Sidebar
              sidebarOpen={sidebarOpen}
              setSidebarOpen={setSidebarOpen}
              filterType={filterType}
              setFilterType={setFilterType}
            />
            <main className="flex-1 overflow-auto p-4 bg-secondary">
              <AnimatedRoutes authed={true} />
            </main>
          </div>
          <Footer />
        </div>
      </Router>
    </ErrorBoundary>
  )
}

function AnimatedRoutes({ authed }) {
  const location = useLocation()
  const [displayLocation, setDisplayLocation] = React.useState(location)
  const [stage, setStage] = React.useState('enter') // enter | enter-active | exit | exit-active

  // When location changes, run exit then swap and run enter
  React.useEffect(() => {
    if (location.pathname !== displayLocation.pathname) {
      setStage('exit')
      const id1 = requestAnimationFrame(() => setStage('exit-active'))
      const timeout = setTimeout(() => {
        setDisplayLocation(location)
        setStage('enter')
        requestAnimationFrame(() => setStage('enter-active'))
      }, 200) // match CSS 200ms
      return () => {
        cancelAnimationFrame(id1)
        clearTimeout(timeout)
      }
    } else {
      // First mount
      setStage('enter')
      const id2 = requestAnimationFrame(() => setStage('enter-active'))
      return () => cancelAnimationFrame(id2)
    }
  }, [location])

  const cls =
    stage === 'enter' ? 'page-enter' :
    stage === 'enter-active' ? 'page-enter-active' :
    stage === 'exit' ? 'page-exit' :
    'page-exit-active'

  return (
    <PageTransition>
      <div className={cls}>
        <Routes location={displayLocation}>
          {authed ? (
            <>
              <Route path="/" element={<Dashboard />} />
              <Route path="/competitors" element={<Competitors />} />
              <Route path="/competitors/:id" element={<CompetitorDetail />} />
              <Route path="/insights" element={<Insights />} />
              <Route path="/insights/:id" element={<InsightDetail />} />
              <Route path="/alerts" element={<Alerts />} />
              <Route path="/integrations" element={<Integrations />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/onboarding" element={<Onboarding />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </>
          ) : (
            <>
              <Route path="/" element={<Home />} />
              <Route path="/demo" element={<Demo />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/onboarding" element={<Onboarding />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </>
          )}
        </Routes>
      </div>
    </PageTransition>
  )
}

export default App
