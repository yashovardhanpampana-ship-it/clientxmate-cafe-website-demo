import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { DEMO_CONTACT_CONFIG, getWhatsAppHref } from '../data/cafeData';
import { EDITORIAL_EASE, MaskedLine, Reveal } from './Reveal';

interface InquiryState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface InquiryErrors {
  name?: string;
  email?: string;
  message?: string;
}

type CopyStatus = 'idle' | 'copied' | 'error';

export function ContactSection() {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle');
  const [inquiry, setInquiry] = useState<InquiryState>({
    name: '',
    email: '',
    subject: 'Private Salon & Events',
    message: '',
  });
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [sent, setSent] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const whatsappHref = getWhatsAppHref(DEMO_CONTACT_CONFIG);

  const handleCopyAddress = async () => {
    const fullAddress = `${DEMO_CONTACT_CONFIG.addressLine1}, ${DEMO_CONTACT_CONFIG.addressLine2}`;
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(fullAddress);
      setCopyStatus('copied');
      window.setTimeout(() => setCopyStatus('idle'), 2600);
    } catch {
      setCopyStatus('error');
      window.setTimeout(() => setCopyStatus('idle'), 3200);
    }
  };

  const handleInquirySubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: InquiryErrors = {};

    if (inquiry.name.trim().length < 2) {
      nextErrors.name = 'Please provide your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (inquiry.message.trim().length < 10) {
      nextErrors.message = 'Please enter a brief message (at least 10 characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSent(true);
  };

  return (
    <section
      id="contact"
      className="border-t border-[#EDE3D3]/10 bg-[#211C18] py-24 text-[#F8F5EF] lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Business Information (Centralized Demo Config) */}
          <div className="lg:col-span-5">
            <Reveal className="flex items-center gap-4">
              <span className="font-serif text-xl italic text-[#D6B287] tabular-nums">06</span>
              <span aria-hidden="true" className="h-px w-8 bg-[#A47B50]" />
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#D6B287]">
                Visit &amp; Contact
              </p>
            </Reveal>
            <h2 className="mt-4 font-display text-balance text-4xl font-normal leading-[1.08] text-[#F8F5EF] sm:text-5xl">
              <MaskedLine>Find Us in the</MaskedLine>
              <MaskedLine delay={0.1}>
                <em className="font-normal italic text-[#EDE3D3]">Salon Quarter</em>
              </MaskedLine>
            </h2>

            <Reveal delay={0.14} className="mt-10 space-y-8 border-t border-[#EDE3D3]/14 pt-8">
              {/* Address with Real Clipboard Feedback */}
              <div>
                <p className="flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#D6B287]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Salon Address (Demo Placeholder)</span>
                </p>
                <p className="mt-2.5 font-serif text-2xl text-[#F8F5EF]">
                  {DEMO_CONTACT_CONFIG.addressLine1}
                </p>
                <p className="mt-0.5 text-sm text-[#EDE3D3]/75">
                  {DEMO_CONTACT_CONFIG.addressLine2}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="btn-tactile inline-flex min-h-[42px] items-center gap-2 border border-[#EDE3D3]/20 px-4 py-2 text-xs font-medium text-[#EDE3D3] hover:border-[#C2A46D] hover:text-[#F8F5EF]"
                  >
                    {copyStatus === 'copied' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#C2A46D]" aria-hidden="true" />
                        <span>Address Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#A47B50]" aria-hidden="true" />
                        <span>Copy Salon Address</span>
                      </>
                    )}
                  </button>

                  <span aria-live="polite" className="text-xs">
                    {copyStatus === 'error' && (
                      <span className="inline-flex items-center gap-1.5 text-[#F2B8B5]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Clipboard unavailable — copy address manually.</span>
                      </span>
                    )}
                  </span>
                </div>
              </div>

              {/* Hours */}
              <div>
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D6B287]">
                  Salon Hours
                </p>
                <dl className="mt-3 space-y-2.5 text-sm">
                  {DEMO_CONTACT_CONFIG.hours.map((row) => (
                    <div
                      key={row.days}
                      className="flex items-center justify-between border-b border-[#EDE3D3]/10 pb-2.5"
                    >
                      <dt className="text-[#EDE3D3]/80">{row.days}</dt>
                      <dd className="font-medium text-[#F8F5EF] tabular-nums">{row.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Direct & Configurable Demo Channels */}
              <div>
                <p className="mb-3 text-[11px] text-[#EDE3D3]/65">
                  Centralized demo placeholders — configure in{' '}
                  <code className="text-[#D6B287]">DEMO_CONTACT_CONFIG</code> before launch
                </p>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <motion.a
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    href={DEMO_CONTACT_CONFIG.phoneHref}
                    className="group flex flex-col border border-[#EDE3D3]/14 bg-[#171411] p-4 transition-colors duration-200 hover:border-[#C2A46D]"
                  >
                    <span className="flex items-center gap-2 text-[11px] font-medium tracking-[0.16em] uppercase text-[#D6B287]">
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Telephone (Demo)</span>
                    </span>
                    <span className="mt-2 text-sm text-[#F8F5EF] tabular-nums transition-colors group-hover:text-[#C2A46D]">
                      {DEMO_CONTACT_CONFIG.phoneDisplay}
                    </span>
                  </motion.a>

                  <motion.a
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    href={DEMO_CONTACT_CONFIG.emailHref}
                    className="group flex flex-col border border-[#EDE3D3]/14 bg-[#171411] p-4 transition-colors duration-200 hover:border-[#C2A46D]"
                  >
                    <span className="flex items-center gap-2 text-[11px] font-medium tracking-[0.16em] uppercase text-[#D6B287]">
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Email (Demo)</span>
                    </span>
                    <span className="mt-2 truncate text-sm text-[#F8F5EF] transition-colors group-hover:text-[#C2A46D]">
                      {DEMO_CONTACT_CONFIG.emailDisplay}
                    </span>
                  </motion.a>

                  <motion.a
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col border border-[#EDE3D3]/14 bg-[#171411] p-4 transition-colors duration-200 hover:border-[#C2A46D]"
                  >
                    <span className="flex items-center justify-between text-[11px] font-medium tracking-[0.16em] uppercase text-[#D6B287]">
                      <span className="inline-flex items-center gap-2">
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>WhatsApp (Demo)</span>
                      </span>
                      <ExternalLink className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </span>
                    <span className="mt-2 text-sm text-[#F8F5EF] transition-colors group-hover:text-[#C2A46D]">
                      Configurable Concierge Link
                    </span>
                  </motion.a>

                  <motion.a
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    href={DEMO_CONTACT_CONFIG.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col border border-[#EDE3D3]/14 bg-[#171411] p-4 transition-colors duration-200 hover:border-[#C2A46D]"
                  >
                    <span className="flex items-center justify-between text-[11px] font-medium tracking-[0.16em] uppercase text-[#D6B287]">
                      <span className="inline-flex items-center gap-2">
                        <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Instagram (Demo)</span>
                      </span>
                      <ExternalLink className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </span>
                    <span className="mt-2 text-sm text-[#F8F5EF] transition-colors group-hover:text-[#C2A46D]">
                      {DEMO_CONTACT_CONFIG.instagramHandle}
                    </span>
                  </motion.a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Concierge Inquiry Form */}
          <Reveal
            delay={0.12}
            className="border border-[#A47B50]/25 bg-[#171411] p-6 sm:p-10 lg:col-span-7"
          >
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#D6B287]">
              Direct Concierge · Interactive Demo
            </p>
            <h3 className="mt-2 font-serif text-3xl font-normal text-[#F8F5EF]">
              Private Gatherings, Wholesale &amp; Press
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#EDE3D3]/75">
              Preview our concierge inquiry experience for evening salon buyouts, bespoke pastry
              boxes, or single-origin wholesale partnerships.
            </p>

            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="inquiry-sent"
                  aria-live="polite"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                  className="mt-8 border border-[#C2A46D]/45 bg-[#211C18] p-8"
                >
                  <div className="flex items-center gap-2.5 text-[#C2A46D]">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 shrink-0"
                      fill="none"
                      aria-hidden="true"
                    >
                      <motion.circle
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        initial={prefersReducedMotion ? false : { pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                      />
                      <motion.path
                        d="M8.5 12.5 L11 15 L15.5 9.5"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={prefersReducedMotion ? false : { pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.35, delay: 0.25, ease: EDITORIAL_EASE }}
                      />
                    </svg>
                    <span className="text-xs font-semibold tracking-[0.16em] uppercase">
                      Demo Inquiry Preview Recorded
                    </span>
                  </div>
                  <p className="mt-4 font-serif text-2xl text-[#F8F5EF]">
                    Thank you, {inquiry.name}.
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#EDE3D3]/80">
                    This demonstration preview recorded your sample note regarding{' '}
                    <span className="text-[#F8F5EF]">{inquiry.subject}</span>. No external email or
                    message was transmitted.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setInquiry({
                        name: '',
                        email: '',
                        subject: 'Private Salon & Events',
                        message: '',
                      });
                    }}
                    className="btn-tactile mt-6 inline-flex min-h-[44px] items-center justify-center border border-[#A47B50] px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#F8F5EF] hover:bg-[#A47B50] hover:text-[#171411]"
                  >
                    Send Another Demo Inquiry
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="inquiry-form"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
                  onSubmit={handleInquirySubmit}
                  noValidate
                  className="mt-8 space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium tracking-[0.14em] uppercase text-[#EDE3D3]/80"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="Rohan Verma"
                        value={inquiry.name}
                        onChange={(e) => setInquiry({ ...inquiry, name: e.target.value })}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className="mt-2 h-12 w-full border border-[#EDE3D3]/18 bg-[#211C18] px-4 text-sm text-[#F8F5EF] placeholder:text-[#EDE3D3]/35 focus:border-[#A47B50] focus:outline-none"
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F2B8B5]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium tracking-[0.14em] uppercase text-[#EDE3D3]/80"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="rohan@example.com"
                        value={inquiry.email}
                        onChange={(e) => setInquiry({ ...inquiry, email: e.target.value })}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className="mt-2 h-12 w-full border border-[#EDE3D3]/18 bg-[#211C18] px-4 text-sm text-[#F8F5EF] placeholder:text-[#EDE3D3]/35 focus:border-[#A47B50] focus:outline-none"
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F2B8B5]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium tracking-[0.14em] uppercase text-[#EDE3D3]/80"
                    >
                      Inquiry Topic
                    </label>
                    <select
                      id="contact-subject"
                      value={inquiry.subject}
                      onChange={(e) => setInquiry({ ...inquiry, subject: e.target.value })}
                      className="mt-2 h-12 w-full border border-[#EDE3D3]/18 bg-[#211C18] px-4 text-sm text-[#F8F5EF] focus:border-[#A47B50] focus:outline-none"
                    >
                      <option value="Private Salon & Events">Private Salon &amp; Events</option>
                      <option value="Bespoke Pastry Catering">Bespoke Pastry Catering</option>
                      <option value="Single-Origin Wholesale">Single-Origin Wholesale</option>
                      <option value="Press & Editorial">Press &amp; Editorial</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium tracking-[0.14em] uppercase text-[#EDE3D3]/80"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder="Share your preferred dates, guest count, or inquiry details..."
                      value={inquiry.message}
                      onChange={(e) => setInquiry({ ...inquiry, message: e.target.value })}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className="mt-2 w-full border border-[#EDE3D3]/18 bg-[#211C18] p-4 text-sm text-[#F8F5EF] placeholder:text-[#EDE3D3]/35 focus:border-[#A47B50] focus:outline-none"
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F2B8B5]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn-tactile inline-flex min-h-[48px] w-full items-center justify-center bg-[#A47B50] px-7 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#171411] hover:bg-[#EDE3D3] sm:w-auto"
                  >
                    Preview Concierge Inquiry
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
