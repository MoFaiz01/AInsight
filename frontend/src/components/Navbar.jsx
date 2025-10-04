import React, { useState, useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { supabase } from '../utils/supabaseClient'

function Navbar({ sidebarOpen, setSidebarOpen }) {
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('darkMode')
    if (saved) {
      setDarkMode(JSON.parse(saved))
      document.documentElement.classList.toggle('dark', JSON.parse(saved))
    }
  }, [])

  const toggleDarkMode = () => {
    const newMode = !darkMode
    setDarkMode(newMode)
    document.documentElement.classList.toggle('dark', newMode)
    localStorage.setItem('darkMode', JSON.stringify(newMode))
  }

  const navItems = [
    { name: 'Dashboard', path: '/' },
    { name: 'Competitors', path: '/competitors' },
    { name: 'Insights', path: '/insights' },
    { name: 'Alerts', path: '/alerts' },
  ]

  return (
    <nav className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-background/60 bg-background/70 border-b border-border relative">
      {/* Subtle gradient divider */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Hamburger menu for mobile */}
          <button
            className="md:hidden focus:outline-none rounded-md p-2 hover:bg-muted/60"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle sidebar"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {sidebarOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
          {/* Brand */}
          <BrandLogo />
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `text-foreground/90 hover:text-foreground transition-colors ${isActive ? 'font-semibold' : ''}`
              }
            >
              {item.name}
            </NavLink>
          ))}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full hover:bg-muted/60 transition-colors"
            aria-label="Toggle dark mode"
          >
            {darkMode ? (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            )}
          </button>
          <div className="relative">
            <button
              className="px-3 py-2 rounded-md hover:bg-muted/60 transition-colors"
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              aria-haspopup="true"
              aria-expanded={userMenuOpen}
            >
              User Menu ▼
            </button>
            {userMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 card-glass p-1 z-50">
                <NavLink
                  to="/settings"
                  className="block px-3 py-2 rounded-md text-foreground/80 hover:bg-muted/60"
                  onClick={() => setUserMenuOpen(false)}
                >
                  Settings
                </NavLink>
                <button
                  className="block w-full text-left px-3 py-2 rounded-md text-foreground/80 hover:bg-muted/60"
                  onClick={async () => {
                    setUserMenuOpen(false)
                    await supabase.auth.signOut()
                    window.location.href = '/login'
                  }}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

function BrandLogo() {
  const [error, setError] = useState(false)
  // Prefer env override if provided; else look in public/brand-logo.png
  const logoSrc = import.meta.env.VITE_BRAND_LOGO || '/brand-logo.png'
  return (
    <img
      src="brand-logo.png"
      alt="AInsight"
      className="h-10 md:h-12 w-auto select-none"
    />
  )
}
