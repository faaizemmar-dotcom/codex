import { ArrowRight } from 'lucide-react'
import AzimuthGrid from './components/backgrounds/AzimuthGrid'

export default function App() {
  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden bg-azimuth-night">
      <AzimuthGrid className="absolute inset-0" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'linear-gradient(to bottom, #06080C 0%, transparent 28%)' }}
      />

      <div className="relative z-10 flex min-h-[100dvh] flex-col items-center justify-start px-6 pt-[16dvh] text-center">
        <h1
          className="azimuth-in azimuth-in--1 font-display font-semibold text-azimuth-text"
          style={{
            fontSize: 'clamp(40px, 5.6vw, 80px)',
            lineHeight: 1.04,
            letterSpacing: '-0.01em',
            maxWidth: '18ch',
          }}
        >
          Plot the route, then fly it.
        </h1>

        <div className="azimuth-in azimuth-in--2 mt-9">
          <button
            type="button"
            className="inline-flex items-center gap-3 border border-azimuth-amber bg-azimuth-night/70 px-6 py-3 font-mono-ui text-[13px] font-medium uppercase tracking-[0.14em] text-azimuth-amber backdrop-blur-sm transition-colors duration-300 hover:bg-azimuth-amber hover:text-azimuth-night focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azimuth-amber"
          >
            Plot a route
            <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
