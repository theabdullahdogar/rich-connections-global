const ArrowIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-3.5 h-3.5"
  >
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
)

const services = [
  {
    num: '01',
    title: 'Consulting',
    body: 'We work hand-in-hand with leadership teams to diagnose challenges, identify opportunities, and design actionable roadmaps that deliver sustained competitive advantage. From market entry to operational transformation, our consulting engagements are built around your specific goals.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Marketing',
    body: 'Precision-crafted campaigns that capture attention, build brand authority, and convert audiences into loyal advocates. Our marketing strategies blend data-driven intelligence with creative vision, spanning digital ecosystems, direct field engagement, and public-facing activations.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Management',
    body: 'Robust management solutions that bring structure, clarity, and efficiency to complex operations. We deploy proven systems and experienced managers to align people, processes, and performance — so organizations can scale with confidence and cohesion across every level.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
      </svg>
    ),
  },
]

export default function Services() {
  return (
    <section id="services" className="bg-navy-darker relative overflow-hidden">
      <div className="services-top-diag" aria-hidden="true" />
      <div
        className="absolute bottom-0 right-[-200px] w-[600px] h-[600px] rounded-full z-0"
        style={{ background: 'rgba(201,168,76,0.03)' }}
        aria-hidden="true"
      />

      <div className="max-w-[1200px] mx-auto px-[6%] pt-28 pb-24 relative z-[1]">
        {/* Header */}
        <div className="text-center mb-5">
          <div className="reveal inline-block text-[0.7rem] font-semibold tracking-[0.22em] uppercase text-gold mb-4">
            What We Do
          </div>
          <h2 className="reveal font-playfair text-[clamp(1.8rem,3vw,2.8rem)] font-bold text-white">
            Our Core <span className="text-gold">Services</span>
          </h2>
        </div>

        <p className="reveal max-w-[720px] mx-auto text-center text-[0.95rem] text-white/[0.58] font-light leading-[1.8] mt-6 mb-16">
          Our dedicated field agents provide the essential manpower to directly engage wider markets
          through targeted canvassing and impactful public advertisements, ensuring your business
          reaches every corner.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {services.map(({ num, title, body, icon }, i) => (
            <div
              key={title}
              className="service-card reveal bg-navy/70 border border-gold/[0.15] p-11"
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              <span
                className="absolute top-7 right-7 font-playfair text-[3.5rem] font-bold leading-none select-none"
                style={{ color: 'rgba(201,168,76,0.1)' }}
                aria-hidden="true"
              >
                {num}
              </span>

              <div className="icon-shape-lg w-[54px] h-[54px] bg-gold/10 border border-gold/25 flex items-center justify-center mb-7 transition-[background] duration-300 hover:bg-gold/20">
                {icon}
              </div>

              <h3 className="font-playfair text-[1.45rem] font-bold text-white mb-4">{title}</h3>
              <p className="text-[0.9rem] text-white/[0.58] font-light leading-[1.8] mb-8">{body}</p>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-[0.78rem] font-semibold tracking-[0.12em] uppercase text-gold no-underline transition-[gap] duration-300 hover:gap-3.5"
              >
                Explore {title}
                <ArrowIcon />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
