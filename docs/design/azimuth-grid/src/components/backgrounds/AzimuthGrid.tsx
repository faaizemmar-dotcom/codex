import type { CSSProperties } from 'react'

export interface AzimuthGridProps {
  /** Grid, horizon and scan colour. */
  color?: string
  /** Grid pitch in px on the plane. Whole pixels only, so rows never gap. */
  cell?: number
  /** Milliseconds for one cell of forward travel. */
  speed?: number
  /** Vanishing line, as a percentage of height from the top. */
  horizon?: number
  /** Grid and glow opacity, 0–1. */
  intensity?: number
  className?: string
}

/**
 * A flying perspective floor: pure CSS 3D transforms and keyframes.
 * No canvas, no JavaScript loop, no timers, nothing to clean up.
 */
export default function AzimuthGrid({
  color = '#FFB020',
  cell = 56,
  speed = 2400,
  horizon = 58,
  intensity = 0.85,
  className = '',
}: AzimuthGridProps) {
  const vars = {
    '--az-color': color,
    '--az-cell': `${Math.round(cell)}px`,
    '--az-speed': `${speed}ms`,
    '--az-horizon': `${horizon}%`,
    '--az-k': Math.min(1, Math.max(0, intensity)),
  } as CSSProperties

  return (
    <div aria-hidden="true" className={`azimuth-stage ${className}`} style={vars}>
      <div className="azimuth-glow">
        <div className="azimuth-glow__fill" />
      </div>
      <div className="azimuth-horizon" />
      <div className="azimuth-plane">
        <div className="azimuth-scan" />
      </div>
      <div className="azimuth-vignette" />
    </div>
  )
}
