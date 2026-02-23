import React from 'react'
import './ProgressRing.css'

function ProgressRing({ 
  percentage = 0, 
  size = 80, 
  strokeWidth = 8,
  color = 'var(--primary)'
}) {
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const offset = circumference - (percentage / 100) * circumference

  return (
    <div className="progress-ring-container" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="progress-ring">
        {/* Background Circle */}
        <circle
          className="progress-ring-bg"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
        />
        {/* Progress Circle */}
        <circle
          className="progress-ring-circle"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          style={{
            strokeDasharray: circumference,
            strokeDashoffset: offset,
            stroke: color
          }}
        />
      </svg>
      <div className="progress-ring-text">
        <span>{percentage}%</span>
      </div>
    </div>
  )
}

export default ProgressRing