import React from 'react'

function Loader({ className = "" }) {
  return (
  <svg
      role="status"
      aria-label="Loading"
      viewBox="0 0 24 24"
      fill="none"
      className={`size-24 shrink-0 animate-spin text-brand-blue ${className}`}
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="42 14.5"
      />
    </svg>
  )
}

export default Loader