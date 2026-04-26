export default function Hero() {
  const stats = [
    { num: '150+', lbl: 'Partnerships' },
    { num: '30+', lbl: 'Markets Served' },
    { num: '98%', lbl: 'Client Retention' },
  ]

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Layered background */}
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-texture" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      {/* Main content */}
      <div className="relative z-[2] max-w-[1200px] mx-auto px-[6%] pt-36 pb-24 w-full">
        <div className="hero-animate hero-animate-1 inline-block text-[0.72rem] font-semibold tracking-[0.22em] uppercase text-gold border-l-2 border-gold pl-3.5 mb-8">
          Consulting &bull; Marketing &bull; Management
        </div>

        <h1 className="hero-animate hero-animate-2 font-playfair text-[clamp(2rem,4.5vw,3.6rem)] font-bold leading-[1.22] text-white max-w-[720px] mb-9">
          We forge{' '}
          <em className="italic text-gold-light">powerful partnerships,</em>{' '}
          merging innovative ideas with proven business foundations to unlock new growth and amplify shared success.
        </h1>

        <p className="hero-animate hero-animate-3 text-base text-white/65 max-w-[480px] mb-14 font-light">
          A premier global consulting firm committed to connecting vision with execution —
          across borders, industries, and markets.
        </p>

        <div className="hero-animate hero-animate-4 flex flex-wrap gap-5 items-center">
          <a href="#contact" className="btn-primary">Get Started</a>
          <a href="#services" className="btn-ghost">Our Services</a>
        </div>
      </div>

      {/* Floating stat strip — hidden on mobile */}
      <div className="absolute bottom-[60px] right-[6%] hidden lg:flex z-[2]">
        {stats.map(({ num, lbl }) => (
          <div key={lbl} className="hero-stat-item">
            <span className="block font-playfair text-[2rem] font-bold text-gold leading-none">
              {num}
            </span>
            <span className="block text-[0.68rem] tracking-[0.14em] uppercase text-white/50 mt-1.5">
              {lbl}
            </span>
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-9 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-[2] opacity-55"
        aria-hidden="true"
      >
        <span className="text-[0.62rem] tracking-[0.18em] uppercase text-gold">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-gold to-transparent scroll-line-anim" />
      </div>
    </section>
  )
}
