import AzimuthGrid from '@/components/backgrounds/AzimuthGrid'
import { Surface } from '@/components/vision-ui/surface'

const steps = [
  { n: '01', title: 'Send', body: 'Hold to talk, tap to type, or attach a bill, PDF, statement or payment screenshot. One message can hold a sale, a collection and an expense.' },
  { n: '02', title: 'It understands', body: 'It learns your customers, items, units and rates once, and reads money words like kadathil, udhaar, 40k and 1.5 lakh.' },
  { n: '03', title: 'It prepares', body: 'Proposed entries with the paper attached: what came in, what went out, who owes what. It asks only when an unclear detail changes the result.' },
  { n: '04', title: 'You approve', body: 'Tap “All correct” and the entries go into the books, or say what to change. Every number opens to its entries and its paper.' },
]

export default function HowItWorks() {
  return (
    <section id="how" className="relative min-h-[100dvh] w-full overflow-hidden bg-night">
      <AzimuthGrid className="absolute inset-0" horizon={46} intensity={0.8} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'linear-gradient(to bottom, #050806 0%, transparent 30%)' }}
      />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 pb-24 pt-[12dvh] text-center">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold">How it works</p>
        <h2 className="mt-5 max-w-3xl font-display text-4xl leading-[1.02] tracking-[-0.02em] text-foreground sm:text-6xl">
          Say it the way you would tell your own accountant.
        </h2>

        <ol className="mt-16 grid w-full gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <Surface key={s.n} thickness="thin" render={<li />} className="p-6 [--view-diameter:56px] [--view-radius:28px]">
              <p className="font-mono text-xs text-gold">{s.n}</p>
              <h3 className="mt-4 font-display text-3xl text-foreground">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground-muted">{s.body}</p>
            </Surface>
          ))}
        </ol>
      </div>
    </section>
  )
}
