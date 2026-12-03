import { Button } from '@/components/ui/button'

const VIDEO_SRC =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4'

const serif = { fontFamily: "'Instrument Serif', serif" }
const links = ['Home', 'Studio', 'About', 'Journal', 'Reach Us']

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden bg-background">
      <video
        aria-hidden="true"
        className="absolute inset-0 z-0 h-full w-full object-cover"
        src={VIDEO_SRC}
        autoPlay
        loop
        muted
        playsInline
      />

      <nav className="relative z-10 mx-auto flex max-w-7xl flex-row items-center justify-between px-8 py-6">
        <a href="#" className="text-3xl tracking-tight text-foreground" style={serif}>
          Velorah<sup className="text-xs">®</sup>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((label, i) => (
            <li key={label}>
              <a
                href="#"
                aria-current={i === 0 ? 'page' : undefined}
                className={
                  i === 0
                    ? 'text-sm text-foreground transition-colors'
                    : 'text-sm text-muted-foreground transition-colors hover:text-foreground'
                }
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <Button variant="glass" size="none" className="px-6 py-2.5 text-sm">
          Begin Journey
        </Button>
      </nav>

      <div className="relative z-10 flex flex-col items-center px-6 py-[90px] pb-40 pt-32 text-center">
        <h1
          className="animate-fade-rise max-w-7xl text-5xl font-normal leading-[0.95] tracking-[-2.46px] text-foreground sm:text-7xl md:text-8xl"
          style={serif}
        >
          Where <em className="not-italic text-muted-foreground">dreams</em> rise{' '}
          <em className="not-italic text-muted-foreground">through the silence.</em>
        </h1>

        <p className="animate-fade-rise-delay mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          We're designing tools for deep thinkers, bold creators, and quiet rebels. Amid the chaos, we build
          digital spaces for sharp focus and inspired work.
        </p>

        <Button variant="glass" size="none" className="animate-fade-rise-delay-2 mt-12 cursor-pointer px-14 py-5 text-base">
          Begin Journey
        </Button>
      </div>
    </section>
  )
}
