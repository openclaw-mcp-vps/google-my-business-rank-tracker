export default function Home() {
  const features = [
    'Track rankings across unlimited zip codes',
    'Monitor multiple keywords per location',
    'Email & webhook alerts on rank changes',
    'Daily automated rank snapshots',
    'Competitor comparison view',
    'CSV export for client reports',
  ]

  const faqs = [
    {
      q: 'How does local rank tracking work?',
      a: 'We simulate searches from each target zip code and record where your Google My Business listing appears in the local pack and organic results.',
    },
    {
      q: 'How often are rankings updated?',
      a: 'Rankings are checked daily. You can also trigger a manual refresh at any time from your dashboard.',
    },
    {
      q: 'Can I track rankings for multiple businesses?',
      a: 'Yes. The $12/mo plan covers up to 3 business locations, 10 keywords each, and 20 zip codes per keyword.',
    },
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium tracking-wide uppercase">
          Local SEO · Google My Business
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Track Local Search Rankings<br />
          <span className="text-[#58a6ff]">Across Every Zip Code</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Monitor your Google My Business position for any keyword from any location.
          Get instant alerts when rankings change and stay ahead of competitors.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Tracking — $12/mo
        </a>
        <p className="mt-3 text-sm text-[#8b949e]">No contracts. Cancel anytime.</p>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-xl border border-[#30363d] bg-[#161b22] p-8">
          <div className="flex items-baseline gap-1 mb-1">
            <span className="text-4xl font-bold text-white">$12</span>
            <span className="text-[#8b949e]">/mo</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to dominate local search.</p>
          <ul className="space-y-3 mb-8">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors text-sm"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-lg p-6 bg-[#161b22]">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} GMB Rank Tracker. All rights reserved.
      </footer>
    </main>
  )
}
