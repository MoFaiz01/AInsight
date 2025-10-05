import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRightIcon, PlayCircleIcon, ArrowLeftOnRectangleIcon, BoltIcon, ChartBarIcon, BellAlertIcon, SunIcon, MoonIcon } from '@heroicons/react/24/outline'
import acmeLogo from '../assets/logos/acme.svg'
import globexLogo from '../assets/logos/globex.svg'
import initechLogo from '../assets/logos/initech.svg'

function Home() {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('darkMode')
    const initial = saved ? JSON.parse(saved) : document.documentElement.classList.contains('dark')
    setDarkMode(!!initial)
    document.documentElement.classList.toggle('dark', !!initial)
  }, [])

  const toggleDarkMode = () => {
    const next = !darkMode
    setDarkMode(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('darkMode', JSON.stringify(next))
  }

  return (
    <div className="min-h-screen bg-background px-4 py-12 bold-typography">
      {/* Hero */}
      <section className="max-w-6xl mx-auto text-center">
        <div className="glass p-10 md:p-14 rounded-3xl hover-lift relative">
          <button
            onClick={toggleDarkMode}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-muted/60 transition-colors"
            aria-label="Toggle theme"
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
          </button>
          <div className="flex justify-center mb-6">
            <BrandLogoHome />
          </div>
          <h1 className="sr-only">AInsight</h1>
          <p className="text-lg md:text-xl mb-8 text-muted-foreground max-w-3xl mx-auto">
            Stay ahead with automated competitor monitoring, real-time alerts, and AI-powered insights that turn noise into strategy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup" className="btn btn-modern hover-lift px-8 py-3 flex items-center gap-2">
              <span>Get Started</span>
              <ArrowRightIcon className="w-5 h-5" />
            </Link>
            <Link to="/demo" className="btn btn-modern hover-lift px-8 py-3 flex items-center gap-2">
              <PlayCircleIcon className="w-5 h-5" />
              <span>Product Tour</span>
            </Link>
            <Link to="/login" className="btn btn-modern hover-lift px-8 py-3 flex items-center gap-2">
              <ArrowLeftOnRectangleIcon className="w-5 h-5" />
              <span>Log In</span>
            </Link>
          </div>
          <div className="mt-8 text-xs text-muted-foreground">No credit card required</div>
        </div>
      </section>

      {/* Benefits */}
      <section className="max-w-6xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card card-glass p-6 rounded-2xl hover-lift">
          <div className="flex items-center gap-2 mb-2">
            <BoltIcon className="w-6 h-6 text-primary" />
            <h3 className="text-xl font-bold">Monitor at Scale</h3>
          </div>
          <p className="text-muted-foreground">Track websites, social feeds, release notes, and press with zero manual effort.</p>
        </div>
        <div className="card card-glass p-6 rounded-2xl hover-lift">
          <div className="flex items-center gap-2 mb-2">
            <ChartBarIcon className="w-6 h-6 text-accent" />
            <h3 className="text-xl font-bold">Insight, not Noise</h3>
          </div>
          <p className="text-muted-foreground">AI summarizes changes and highlights what matters for your roadmap and GTM.</p>
        </div>
        <div className="card card-glass p-6 rounded-2xl hover-lift">
          <div className="flex items-center gap-2 mb-2">
            <BellAlertIcon className="w-6 h-6 text-primary" />
            <h3 className="text-xl font-bold">Act in Real-time</h3>
          </div>
          <p className="text-muted-foreground">Get alerted via email, Slack, or dashboards when a competitor makes a move.</p>
        </div>
      </section>

      {/* How it Works */}
      <section className="max-w-6xl mx-auto mt-12">
        <div className="card card-glass p-6 md:p-8 rounded-2xl">
          <h2 className="text-3xl font-heading mb-6 gradient-text">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 rounded-xl bg-muted/30">
              <div className="text-sm font-semibold mb-1">1. Add Competitors</div>
              <p className="text-muted-foreground">Drop in a URL and we auto-discover sources to watch.</p>
            </div>
            <div className="p-4 rounded-xl bg-muted/30">
              <div className="text-sm font-semibold mb-1">2. We Monitor</div>
              <p className="text-muted-foreground">We crawl signals and detect meaningful changes.</p>
            </div>
            <div className="p-4 rounded-xl bg-muted/30">
              <div className="text-sm font-semibold mb-1">3. You Decide</div>
              <p className="text-muted-foreground">Receive insights, prioritize actions, and share updates.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Integrations Preview */}
      <section className="max-w-6xl mx-auto mt-12">
        <div className="card card-glass p-6 md:p-8 rounded-2xl">
          <h2 className="text-3xl font-heading mb-6 gradient-text">Integrations</h2>
          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
            <span className="badge">Slack</span>
            <span className="badge">Email</span>
            <span className="badge">Notion</span>
            <span className="badge">GitHub Releases</span>
            <span className="badge">RSS</span>
            <span className="badge">Twitter/X</span>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="max-w-6xl mx-auto mt-12">
        <div className="card card-glass p-6 rounded-2xl">
          <h2 className="text-2xl font-heading mb-4 text-center">Trusted by teams</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 items-center">
            <div className="glass rounded-xl px-4 py-4 flex items-center justify-center hover-lift">
              <img src={acmeLogo} alt="ACME" className="h-8" />
            </div>
            <div className="glass rounded-xl px-4 py-4 flex items-center justify-center hover-lift">
              <img src={globexLogo} alt="Globex" className="h-8" />
            </div>
            <div className="glass rounded-xl px-4 py-4 flex items-center justify-center hover-lift">
              <img src={initechLogo} alt="Initech" className="h-8" />
            </div>
            <div className="glass rounded-xl px-4 py-4 flex items-center justify-center hover-lift">
              <img src="/brand-logo.png" alt="AInsight" className="h-8" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-6xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        {[ 
          { q: 'We spotted a pricing change before our QBR and closed the deal.', a: 'Head of Sales, B2B SaaS' },
          { q: 'The weekly summary gives PMs and execs the same clear picture.', a: 'Director of Product' },
        ].map((t, i) => (
          <div key={i} className="card card-glass p-6 rounded-2xl hover-lift">
            <p className="italic mb-3">“{t.q}”</p>
            <p className="text-sm text-muted-foreground">— {t.a}</p>
          </div>
        ))}
      </section>

      {/* CTA Banner */}
      <section className="max-w-6xl mx-auto mt-12">
        <div className="glass p-8 rounded-2xl text-center hover-lift">
          <h3 className="text-2xl font-bold mb-2">Start tracking your market today</h3>
          <p className="text-muted-foreground mb-6">Create an account in minutes and invite your team.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup" className="btn btn-modern hover-lift px-8 py-3">Create Free Account</Link>
            <Link to="/login" className="btn btn-modern hover-lift px-8 py-3">
              I already have an account
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

function BrandLogoHome() {
  const [error, setError] = useState(false)
  const logoSrc = '/brand-logo.png'
  if (!error) {
    return (
      <img
        src={logoSrc}
        alt="AInsight"
        className="h-12 w-auto select-none"
        onError={() => setError(true)}
      />
    )
  }
  return <div className="text-5xl md:text-6xl font-black text-primary glow">AInsight</div>
}
