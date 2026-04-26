const questions = [
  {
    label: 'Growth Through Alliance',
    text: (
      <>
        Imagine your business achieving{' '}
        <em className="italic text-gold-light">exponential growth</em> by partnering with the right
        organizations across continents. What&rsquo;s one common goal you&rsquo;d love to achieve
        with a global partner?
      </>
    ),
    side: 'reveal-left' as const,
    delay: '0s',
  },
  {
    label: 'The Connected Future',
    text: (
      <>
        The future of business is <em className="italic text-gold-light">connected.</em> How are you
        expanding your network beyond local boundaries to strengthen your position?
      </>
    ),
    side: 'reveal-right' as const,
    delay: '0.15s',
  },
]

const stats = [
  { num: '150+', lbl: 'Global Partnerships' },
  { num: '30+', lbl: 'Markets Served' },
  { num: '98%', lbl: 'Client Retention' },
  { num: '10+', lbl: 'Years of Excellence' },
]

export default function WhyPartner() {
  return (
    <section id="why" className="relative overflow-hidden bg-navy-dark">
      <div className="why-diag-bg" aria-hidden="true" />

      <div className="max-w-[1200px] mx-auto px-[6%] py-28 relative z-[1]">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="reveal inline-block text-[0.7rem] font-semibold tracking-[0.22em] uppercase text-gold mb-4">
            The Case for Partnership
          </div>
          <h2 className="reveal font-playfair text-[clamp(1.8rem,3vw,2.8rem)] font-bold text-white">
            Why Partner <span className="text-gold">With Us</span>
          </h2>
        </div>

        {/* Question cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-9">
          {questions.map(({ label, text, side, delay }) => (
            <div
              key={label}
              className={`why-card ${side} bg-navy-darker/65 border border-gold/[0.15] px-10 py-12 md:px-14`}
              style={{ transitionDelay: delay }}
            >
              <div
                className="absolute top-2.5 right-6 font-playfair text-[6rem] font-black leading-none select-none"
                style={{ color: 'rgba(201,168,76,0.08)' }}
                aria-hidden="true"
              >
                &ldquo;
              </div>
              <div className="text-[0.68rem] font-semibold tracking-[0.2em] uppercase text-gold mb-5">
                {label}
              </div>
              <p className="font-playfair text-[clamp(1.15rem,2vw,1.5rem)] font-semibold leading-[1.45] text-white">
                {text}
              </p>
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div className="why-stats-grid grid-cols-2 md:grid-cols-4 mt-[70px]">
          {stats.map(({ num, lbl }, i) => (
            <div
              key={lbl}
              className="reveal bg-navy-darker/70 px-7 py-10 text-center hover:bg-navy/90 transition-colors duration-300"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <span className="block font-playfair text-[2.8rem] font-bold text-gold leading-none">
                {num}
              </span>
              <span className="block text-[0.75rem] font-normal text-white/50 tracking-[0.1em] uppercase mt-2.5">
                {lbl}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
