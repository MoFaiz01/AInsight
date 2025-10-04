import React from 'react'
import { Link } from 'react-router-dom'
import { CheckCircleIcon, CursorArrowRaysIcon, EyeIcon, SparklesIcon } from '@heroicons/react/24/outline'

function Demo() {
  return (
    <div className="min-h-screen bg-background px-4 py-12 bold-typography">
      <section className="max-w-5xl mx-auto">
        <div className="glass p-8 md:p-10 rounded-3xl mb-8">
          <h1 className="text-4xl md:text-5xl font-black mb-4 text-primary glow">Live Demo</h1>
          <p className="text-muted-foreground text-lg">Explore how AInsight tracks competitors and turns signals into strategy.</p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card card-glass p-6 rounded-2xl">
            <div className="flex items-center gap-2 mb-2">
              <CursorArrowRaysIcon className="w-6 h-6 text-primary" />
              <h3 className="text-xl font-bold">Step 1</h3>
            </div>
            <p className="text-muted-foreground">Add a competitor URL and we auto-discover sources to watch.</p>
          </div>
          <div className="card card-glass p-6 rounded-2xl">
            <div className="flex items-center gap-2 mb-2">
              <EyeIcon className="w-6 h-6 text-accent" />
              <h3 className="text-xl font-bold">Step 2</h3>
            </div>
            <p className="text-muted-foreground">We monitor product updates, news, social, and more in the background.</p>
          </div>
          <div className="card card-glass p-6 rounded-2xl">
            <div className="flex items-center gap-2 mb-2">
              <SparklesIcon className="w-6 h-6 text-primary" />
              <h3 className="text-xl font-bold">Step 3</h3>
            </div>
            <p className="text-muted-foreground">AI summarizes changes, highlights risks/opportunities, and suggests actions.</p>
          </div>
        </div>

        {/* CTA */}
        <div className="glass p-6 rounded-2xl mt-10 text-center">
          <div className="flex flex-col items-center gap-3">
            <CheckCircleIcon className="w-8 h-8 text-primary" />
            <p className="text-muted-foreground">Ready to try it yourself?</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-2">
              <Link to="/signup" className="btn btn-modern hover-lift px-8 py-3">Create Free Account</Link>
              <Link to="/login" className="btn btn-secondary hover-lift px-8 py-3">Log In</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Demo
