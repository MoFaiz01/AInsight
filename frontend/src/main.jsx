import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Initialize theme before React mounts to avoid FOUC
try {
  const saved = localStorage.getItem('darkMode')
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
  const enableDark = saved !== null ? JSON.parse(saved) : prefersDark
  document.documentElement.classList.toggle('dark', !!enableDark)
} catch (_) {
  // no-op
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
