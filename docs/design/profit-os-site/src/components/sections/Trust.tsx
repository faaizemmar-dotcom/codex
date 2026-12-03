const promises = [
  { title: 'Nothing counts until you approve it.', body: 'The AI prepares. Only your tap posts.' },
  { title: 'Every number can be opened.', body: 'Down to its entries and the paper behind it.' },
  { title: 'Your businesses are yours alone.', body: 'One or many, kept separate, all visible to you together. No other owner can see them.' },
  { title: 'It says it is an AI.', body: 'And it says so when it is not sure.' },
]

export default function Trust() {
  return (
    <section id="trust" className="bg-night px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold">What you can rely on</p>
        <ul className="mt-10 divide-y divide-white/12 border-y border-white/12">
          {promises.map((p) => (
            <li key={p.title} className="grid gap-3 py-8 md:grid-cols-[1.4fr_1fr] md:items-baseline md:gap-12">
              <h3 className="font-display text-3xl leading-[1.05] tracking-[-0.01em] text-foreground sm:text-5xl">{p.title}</h3>
              <p className="leading-relaxed text-foreground-muted">{p.body}</p>
            </li>
          ))}
        </ul>

        <footer className="mt-16 flex flex-wrap items-baseline justify-between gap-4 text-sm text-foreground-muted">
          <p className="font-display text-2xl text-foreground">Profit OS</p>
          <p>By FA.ai Labs. In development: version one works in English.</p>
        </footer>
      </div>
    </section>
  )
}
