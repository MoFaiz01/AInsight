import React from 'react'

function Footer() {
  return (
    <footer className="relative border-t border-border backdrop-blur supports-[backdrop-filter]:bg-background/60 bg-background/70">
      {/* Subtle gradient divider at top */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 text-sm text-muted-foreground flex flex-col sm:flex-row items-center justify-between gap-2">
        <span>
          © {new Date().getFullYear()} AInsight. All rights reserved.
        </span>
        <div className="flex items-center gap-4">
          <a href="#privacy" className="hover:underline">Privacy</a>
          <a href="#terms" className="hover:underline">Terms</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
