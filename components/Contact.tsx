'use client'
import { useState } from 'react'

const EmailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
)

const LocationIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.42 2 2 0 0 1 3.6 1.25h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.85a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z" />
  </svg>
)

const contactDetails = [
  { icon: <EmailIcon />, text: 'hello@richconnectionsglobal.com' },
  { icon: <LocationIcon />, text: 'Global Headquarters — Available Worldwide' },
  { icon: <PhoneIcon />, text: '+1 (800) RCG—GLOBAL' },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Set<string>>(new Set())

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const newErrors = new Set<string>()

    form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[required]').forEach((field) => {
      if (!field.value.trim()) newErrors.add(field.name)
    })

    setErrors(newErrors)
    if (newErrors.size > 0) return

    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1200)
  }

  function clearError(name: string) {
    setErrors((prev) => {
      const next = new Set(prev)
      next.delete(name)
      return next
    })
  }

  const inputClass = (name: string) =>
    `form-input${errors.has(name) ? ' error' : ''}`

  return (
    <section id="contact" className="relative overflow-hidden">
      <div className="contact-section-bg" aria-hidden="true" />

      <div className="relative z-[3] max-w-[1200px] mx-auto px-[6%] py-28 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
        {/* Left */}
        <div>
          <div className="reveal text-[0.7rem] font-semibold tracking-[0.22em] uppercase text-gold mb-4">
            Start the Conversation
          </div>
          <h2 className="reveal font-playfair text-[clamp(1.8rem,3vw,2.8rem)] font-bold text-white">
            Let&rsquo;s Build Something <span className="text-gold">Extraordinary</span>
          </h2>
          <p className="reveal text-[0.95rem] text-white/60 font-light leading-[1.8] mt-6 mb-10">
            Ready to forge a powerful partnership? Reach out and our team will connect with you to
            explore how Rich Connections Global can accelerate your ambitions.
          </p>

          <div className="flex flex-col gap-5">
            {contactDetails.map(({ icon, text }) => (
              <div key={text} className="reveal flex items-center gap-4">
                <div className="w-[42px] h-[42px] flex-shrink-0 flex items-center justify-center border border-gold/30 bg-gold/[0.12]">
                  {icon}
                </div>
                <span className="text-[0.9rem] text-white/70">{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — form */}
        <div className="reveal">
          <div
            className="contact-form-card border border-gold/20 p-10 md:p-12"
            style={{ background: 'rgba(26,39,68,0.6)', backdropFilter: 'blur(10px)' }}
          >
            {submitted ? (
              <div className="text-center py-10 px-4">
                <h3 className="font-playfair text-[1.5rem] text-gold mb-3">Message Received</h3>
                <p className="text-white/60 text-[0.95rem]">
                  Thank you for reaching out. A member of our team will be in touch within one
                  business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-[18px] mb-6">
                  <div>
                    <label className="block text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-white/55 mb-2.5">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      placeholder="John"
                      required
                      className={inputClass('firstName')}
                      onChange={() => clearError('firstName')}
                    />
                  </div>
                  <div>
                    <label className="block text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-white/55 mb-2.5">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Smith"
                      required
                      className={inputClass('lastName')}
                      onChange={() => clearError('lastName')}
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-white/55 mb-2.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="john@company.com"
                    required
                    className={inputClass('email')}
                    onChange={() => clearError('email')}
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-white/55 mb-2.5">
                    Company / Organisation
                  </label>
                  <input
                    type="text"
                    name="company"
                    placeholder="Your Company"
                    className="form-input"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-white/55 mb-2.5">
                    Service of Interest
                  </label>
                  <select name="service" className="form-input">
                    <option value="" disabled>Select a service</option>
                    <option value="consulting">Consulting</option>
                    <option value="marketing">Marketing</option>
                    <option value="management">Management</option>
                    <option value="partnership">Global Partnership</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="mb-8">
                  <label className="block text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-white/55 mb-2.5">
                    Message
                  </label>
                  <textarea
                    name="message"
                    placeholder="Tell us about your goals and how we can help…"
                    required
                    rows={4}
                    className={inputClass('message') + ' resize-y'}
                    onChange={() => clearError('message')}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-[17px] bg-gold text-navy-darker font-inter text-[0.85rem] font-bold tracking-[0.14em] uppercase border-none cursor-pointer transition-all duration-300 hover:bg-gold-light hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(201,168,76,0.35)] disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? 'Sending…' : 'Send Message →'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
