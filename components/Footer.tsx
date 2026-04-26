import Image from 'next/image'

const companyLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Why Partner', href: '#why' },
  { label: 'Contact', href: '#contact' },
]

const serviceLinks = [
  { label: 'Consulting', href: '#services' },
  { label: 'Marketing', href: '#services' },
  { label: 'Management', href: '#services' },
  { label: 'Global Partnerships', href: '#contact' },
]

const connectLinks = [
  { label: 'Email Us', href: 'mailto:hello@richconnectionsglobal.com' },
  { label: 'Get Started', href: '#contact' },
  { label: 'Partnership Inquiry', href: '#contact' },
]

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <div className="font-playfair text-[0.92rem] font-semibold text-gold tracking-[0.06em] mb-[22px]">
        {title}
      </div>
      <ul className="flex flex-col gap-3 list-none m-0 p-0">
        {links.map(({ label, href }) => (
          <li key={label}>
            <a
              href={href}
              className="text-[0.85rem] text-white/[0.48] font-light no-underline hover:text-gold transition-colors duration-300"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="bg-navy-darker border-t border-gold/[0.15] pt-0 pb-9 px-[6%]">
      <div className="footer-gold-bar" aria-hidden="true" />

      <div className="max-w-[1200px] mx-auto">
        {/* Top grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12 border-b border-white/[0.07]">
          {/* Brand */}
          <div>
            <Image
              src="/logo.jpeg"
              alt="Rich Connections Global"
              width={52}
              height={52}
              className="object-contain rounded mb-[18px]"
            />
            <div className="font-playfair text-[1.05rem] font-bold text-gold mb-2">
              Rich Connections Global
            </div>
            <p className="text-[0.82rem] text-white/42 font-light leading-[1.7] max-w-[240px]">
              Forging powerful partnerships that unlock new growth and amplify shared success across
              global markets.
            </p>
          </div>

          <FooterCol title="Company" links={companyLinks} />
          <FooterCol title="Services" links={serviceLinks} />
          <FooterCol title="Connect" links={connectLinks} />
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-7">
          <p className="text-[0.78rem] text-white/30 tracking-[0.06em]">
            &copy; 2026{' '}
            <span className="text-gold/70">Rich Connections Global.</span> All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service'].map((label) => (
              <a
                key={label}
                href="#"
                className="text-[0.75rem] text-white/30 no-underline hover:text-gold transition-colors duration-300"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
