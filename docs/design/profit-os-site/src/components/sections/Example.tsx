import { useState } from 'react'
import { Check, CircleDashed, Mic } from 'lucide-react'
import { Button } from '@/components/vision-ui/button'
import { Surface } from '@/components/vision-ui/surface'

const entries = [
  { what: 'Sale', who: 'Ravi · 2 loads × ₹6,000', amount: '₹12,000' },
  { what: 'Received', who: 'Ravi · UPI today', amount: '₹5,000' },
  { what: 'Due', who: 'Ravi · balance kadathil (on account)', amount: '₹7,000' },
  { what: 'Received', who: 'Suresh · against his old balance', amount: '₹3,000' },
]

export default function Example() {
  const [posted, setPosted] = useState(false)

  return (
    <section id="example" className="relative overflow-hidden bg-night px-6 py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(60% 50% at 70% 40%, rgba(15,61,44,0.55), transparent 70%)' }}
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold">An example from a quarry</p>
          <h2 className="mt-5 font-display text-4xl leading-[1.02] tracking-[-0.02em] text-foreground sm:text-6xl">
            One voice note in. <span className="text-foreground-muted">The day's accounts back.</span>
          </h2>
          <figure className="mt-10 max-w-xl">
            <figcaption className="flex items-center gap-2 text-sm text-foreground-muted">
              <Mic className="size-4 text-gold" aria-hidden="true" /> The owner says
            </figcaption>
            <blockquote className="mt-3 border-l border-gold/60 pl-5 text-lg leading-relaxed text-foreground">
              “Ravi took two loads at ₹6,000 each. ₹5,000 UPI today, balance kadathil. Suresh also paid ₹3,000 from
              his old balance.”
            </blockquote>
          </figure>
          <p className="mt-8 max-w-xl leading-relaxed text-foreground-muted">
            The accountant separates the new sale from the old collection and works out what is still due. The sums
            are done by tested code, not by the AI. Glass means prepared. Solid means it is in the books.
          </p>
        </div>

        <Surface thickness="thick" className="p-5 sm:p-7 [--view-diameter:72px] [--view-radius:36px]">
          <div className="flex items-center justify-between gap-3">
            <p className="font-display text-2xl text-foreground">Accountant</p>
            <p
              aria-live="polite"
              className={
                posted
                  ? 'flex items-center gap-1.5 rounded-full bg-cream px-3 py-1 text-xs font-semibold text-ink'
                  : 'flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-foreground'
              }
            >
              {posted ? <Check className="size-3.5" aria-hidden="true" /> : <CircleDashed className="size-3.5" aria-hidden="true" />}
              {posted ? 'In the books' : 'Prepared, not in the books yet'}
            </p>
          </div>

          <ul className="mt-5 space-y-2">
            {entries.map((e, i) => (
              <li
                key={i}
                data-posted={posted}
                style={{ ['--i' as string]: i }}
                className="entry flex items-center justify-between gap-4 rounded-2xl px-4 py-3"
              >
                <span className="min-w-0">
                  <span className="block text-[15px] font-semibold">{e.what}</span>
                  <span className="entry-sub block text-sm">{e.who}</span>
                </span>
                <span className="figures shrink-0 text-lg font-semibold">{e.amount}</span>
              </li>
            ))}
          </ul>

          <dl className="figures mt-5 grid grid-cols-3 gap-3 border-t border-white/15 pt-5 text-sm">
            <div>
              <dt className="text-foreground-muted">New sales</dt>
              <dd className="mt-1 text-lg font-semibold text-foreground">₹12,000</dd>
            </div>
            <div>
              <dt className="text-foreground-muted">Money received</dt>
              <dd className="mt-1 text-lg font-semibold text-foreground">₹8,000</dd>
            </div>
            <div>
              <dt className="text-foreground-muted">Suresh now owes</dt>
              <dd className="mt-1 text-lg font-semibold text-foreground">₹4,500</dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              variant="primary"
              isSoundDisabled
              disabled={posted}
              onClick={() => setPosted(true)}
              className="h-12 flex-1 px-6 [--radius:9999px] disabled:opacity-50 [&_span]:text-[15px] [&_span]:text-primary-foreground"
            >
              <Check className="relative z-[1] mr-2" aria-hidden="true" />
              <span className="relative z-[1] font-semibold">All correct</span>
            </Button>
            <Button isSoundDisabled onClick={() => setPosted(false)} className="h-12 px-6 [--radius:9999px] [&_span]:text-[15px]">
              {posted ? 'Show it prepared again' : 'Change'}
            </Button>
          </div>
        </Surface>
      </div>
    </section>
  )
}
