import { ArrowRight, Keyboard, Mic, Paperclip } from 'lucide-react'
import { Button } from '@/components/vision-ui/button'
import { Surface } from '@/components/vision-ui/surface'
import heroBackground from '@/assets/hero-threads.jpg'

const links = [
  { label: 'How it works', href: '#how' },
  { label: 'Example', href: '#example' },
  { label: 'What you can rely on', href: '#trust' },
]

export default function Hero() {
  return (
    <section className="relative flex min-h-[100dvh] w-full flex-col overflow-hidden bg-night">
      <img aria-hidden="true" alt="" src={heroBackground} className="absolute inset-0 z-0 h-full w-full object-cover" />
      {/* Scrim: copy is unreadable over the gold threads without it. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{ background: 'linear-gradient(to bottom, rgba(3,7,5,0.74) 0%, rgba(3,7,5,0.64) 55%, rgba(3,7,5,0.3) 100%)' }}
      />

      <header className="relative z-10 px-4 pt-4 sm:px-8 sm:pt-6">
        <Surface
          thickness="thin"
          render={<nav aria-label="Main" />}
          className="mx-auto flex max-w-5xl items-center justify-between gap-4 py-2 pl-6 pr-2 [--view-diameter:60px] [--view-radius:30px]"
        >
          <a href="#top" className="font-display text-2xl tracking-tight text-foreground">
            Profit OS
          </a>
          <ul className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-foreground-muted transition-colors hover:text-foreground">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <Button render={<a href="#example" />} isSoundDisabled className="[--radius:9999px]">
            See it work
          </Button>
        </Surface>
      </header>

      <div id="top" className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-44 pt-16 text-center">
        <p className="animate-fade-rise font-mono text-xs uppercase tracking-[0.18em] text-gold">Your personal accountant</p>
        <h1
          className="animate-fade-rise mt-6 max-w-5xl font-display font-normal text-foreground"
          style={{ fontSize: 'clamp(44px, 7.4vw, 108px)', lineHeight: 0.95, letterSpacing: '-0.025em' }}
        >
          Tell it what happened. <em className="not-italic text-foreground-muted">It keeps the books.</em>
        </h1>
        <p className="animate-fade-rise-delay mt-8 max-w-2xl text-base leading-relaxed text-foreground-muted sm:text-lg">
          Send your bills. Say what sold, what came in and what is still due, in your own words. Profit OS prepares
          the accounts for one business or many, and nothing counts until you approve it.
        </p>
        <div className="animate-fade-rise-delay-2 mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button
            variant="primary"
            render={<a href="#example" />}
            isSoundDisabled
            className="h-14 px-8 [--radius:9999px] [&_span]:text-base [&_span]:text-primary-foreground"
          >
            <span className="relative z-[1] font-medium">See it work</span>
            <ArrowRight className="relative z-[1] ml-2" />
          </Button>
          <Button render={<a href="#how" />} isSoundDisabled className="h-14 px-8 [--radius:9999px] [&_span]:text-base">
            How it works
          </Button>
        </div>
      </div>

      {/* The talk bar: on every screen of the product. Shown here as a picture of it. */}
      <div className="animate-fade-rise-delay-3 absolute inset-x-0 bottom-8 z-10 flex justify-center px-4">
        <Surface
          thickness="normal"
          role="img"
          aria-label="The talk bar that sits on every screen: attach a paper, hold to talk, or tap to type."
          className="flex w-full max-w-md items-center gap-3 p-2 [--view-diameter:64px] [--view-radius:32px]"
        >
          <span className="grid size-12 place-items-center rounded-full bg-white/10 text-foreground">
            <Paperclip className="size-5" aria-hidden="true" />
          </span>
          <span className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-gold font-medium text-primary-foreground">
            <Mic className="size-5" aria-hidden="true" />
            Hold to talk
          </span>
          <span className="flex h-12 items-center gap-2 rounded-full bg-white/10 px-4 text-sm text-foreground">
            <Keyboard className="size-5" aria-hidden="true" />
            Tap to type
          </span>
        </Surface>
      </div>
    </section>
  )
}
