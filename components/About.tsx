const pillars = [
  {
    title: 'Strategic Excellence',
    desc: 'Tailored frameworks built on decades of cross-industry intelligence and global market insight.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
  {
    title: 'Global Reach',
    desc: 'An extensive network spanning continents, enabling access to markets and partnerships worldwide.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    title: 'Powerful Connections',
    desc: 'Forging lasting relationships between organizations to create compounding, long-term value.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
  },
]

export default function About() {
  return (
    <section id="about" className="bg-navy-dark relative overflow-hidden">
      <div className="about-top-diag" aria-hidden="true" />

      <div className="max-w-[1200px] mx-auto px-[6%] pt-28 pb-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-[1]">
        {/* Left */}
        <div>
          <span className="reveal block text-[0.7rem] font-semibold tracking-[0.22em] uppercase text-gold mb-5">
            Our Mission
          </span>
          <h2 className="reveal font-playfair text-[clamp(1.8rem,3vw,2.8rem)] font-bold leading-[1.25] text-white mb-7">
            Building Bridges Between Vision &amp;{' '}
            <span className="text-gold">Achievement</span>
          </h2>
          <div className="reveal w-[60px] h-[3px] bg-gradient-to-r from-gold to-gold-light mb-7" />
          <p className="reveal text-[0.97rem] text-white/[0.68] font-light leading-[1.85] mb-4">
            Rich Connections Global exists at the intersection of strategy and execution. We partner
            with ambitious organizations to design and deploy transformative consulting frameworks,
            high-impact marketing campaigns, and disciplined management systems — equipping our
            clients to compete with confidence in a rapidly evolving global landscape.
          </p>
          <p className="reveal text-[0.97rem] text-white/[0.68] font-light leading-[1.85]">
            Our team brings together deep domain expertise and a relentless commitment to measurable
            outcomes. Whether you are entering a new market, scaling an existing operation, or
            seeking a competitive edge, we bring the intelligence, network, and operational rigor to
            make it happen.
          </p>
        </div>

        {/* Right — pillar list */}
        <div className="flex flex-col divide-y divide-white/[0.07]">
          {pillars.map(({ title, desc, icon }) => (
            <div key={title} className="reveal flex items-start gap-5 py-6">
              <div className="icon-shape flex-shrink-0 w-[46px] h-[46px] bg-gold/10 border border-gold/30 flex items-center justify-center">
                {icon}
              </div>
              <div>
                <h4 className="font-playfair text-[1.05rem] font-semibold text-gold-light mb-1.5">
                  {title}
                </h4>
                <p className="text-[0.87rem] text-white/55 font-light leading-[1.6]">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
