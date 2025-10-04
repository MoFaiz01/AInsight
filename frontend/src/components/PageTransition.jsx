import React, { useEffect, useRef } from 'react'

function PageTransition({ children }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    // Start enter state
    el.classList.add('page-enter')
    // Next frame, activate transition
    const id = requestAnimationFrame(() => {
      el.classList.add('page-enter-active')
    })
    // Cleanup: remove classes if remounting
    return () => {
      cancelAnimationFrame(id)
    }
  }, [])

  return (
    <div ref={ref}>
      {children}
    </div>
  )
}

export default PageTransition
