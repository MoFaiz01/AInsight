import React from 'react'
import toast from 'react-hot-toast'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    // Log to console; could integrate with a logging service
    // eslint-disable-next-line no-console
    console.error('ErrorBoundary caught:', error, errorInfo)
    toast.error('Something went wrong. Please try again.')
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-6">
          <h1 className="text-2xl font-heading mb-2">Unexpected error</h1>
          <p className="text-muted-foreground">Please refresh the page or navigate to a different section.</p>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
