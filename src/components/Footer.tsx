import { DEMO_CONTACT_CONFIG, NAV_LINKS } from '../data/cafeData';

export function Footer() {
  return (
    <footer className="border-t border-[#EDE3D3]/14 bg-[#171411] text-[#EDE3D3]">
      <div className="mx-auto max-w-[1280px] px-6 pb-20 pt-16 sm:py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-10 pb-14 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="font-serif text-2xl font-medium tracking-[0.16em] text-[#F8F5EF] transition-opacity duration-150 hover:opacity-85 sm:text-[1.75rem]"
            >
              {DEMO_CONTACT_CONFIG.brand}
            </a>
            <p className="mt-3 font-serif text-xl italic text-[#D6B287]">
              {DEMO_CONTACT_CONFIG.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-[1.75] text-[#EDE3D3]/70">
              A sanctuary for single-origin espresso, seventy-two-hour laminated viennoiserie, and
              unhurried hospitality.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#D6B287]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#home"
                  className="text-[#EDE3D3]/80 transition-colors duration-150 hover:text-[#F8F5EF]"
                >
                  Home
                </a>
              </li>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#EDE3D3]/80 transition-colors duration-150 hover:text-[#F8F5EF]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#reservations"
                  className="text-[#EDE3D3]/80 transition-colors duration-150 hover:text-[#F8F5EF]"
                >
                  Reservations
                </a>
              </li>
            </ul>
          </div>

          {/* Salon Info Column */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#D6B287]">
              Salon Demo Information
            </p>
            <p className="mt-4 text-sm text-[#F8F5EF]">{DEMO_CONTACT_CONFIG.addressLine1}</p>
            <p className="mt-1 text-sm text-[#EDE3D3]/70">{DEMO_CONTACT_CONFIG.addressLine2}</p>
            <div className="mt-4 space-y-1 text-sm text-[#EDE3D3]/75 tabular-nums">
              <p>Mon – Fri · 07:30 – 20:00</p>
              <p>Sat – Sun · 08:00 – 21:00</p>
            </div>
            <p className="mt-4 text-sm">
              <a
                href={DEMO_CONTACT_CONFIG.emailHref}
                className="text-[#D6B287] underline-offset-4 transition-colors hover:text-[#F8F5EF] hover:underline"
              >
                {DEMO_CONTACT_CONFIG.emailDisplay}
              </a>
            </p>
          </div>
        </div>

        {/* Fine Champagne-Gold Divider */}
        <div aria-hidden="true" className="hairline-gold" />

        {/* Quiet Copyright & Understated ClientXMate Studio Signature */}
        <div className="flex flex-col items-start justify-between gap-4 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-[#EDE3D3]/60">
            &copy; {new Date().getFullYear()} NOIR &amp; BEAN. Demonstration experience.
          </p>

          <p className="inline-flex items-baseline gap-2.5 text-[#EDE3D3]/65">
            <span className="font-sans text-[10px] font-medium tracking-[0.2em] uppercase text-[#EDE3D3]/60">
              A demo by
            </span>
            <span className="font-serif text-[19px] font-medium tracking-[0.08em] text-[#C2A46D] sm:text-[21px]">
              ClientXMate
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
