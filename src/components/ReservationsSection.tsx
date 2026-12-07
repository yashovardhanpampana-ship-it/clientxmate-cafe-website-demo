import { FormEvent, useMemo, useState } from 'react';
import { AlertCircle, Calendar, Clock, Users } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { RESERVATION_TIME_SLOTS, SEATING_AREAS } from '../data/cafeData';
import { EDITORIAL_EASE, MaskedLine, Reveal } from './Reveal';

interface ReservationFormState {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  seating: string;
  notes: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  date?: string;
  time?: string;
}

interface ConfirmedReservation extends ReservationFormState {
  reference: string;
}

type ReservationStep = 'edit' | 'review' | 'confirmed';

function getDefaultDateString(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const year = tomorrow.getFullYear();
  const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
  const day = String(tomorrow.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getTodayString(): string {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function ReservationsSection() {
  const minDate = useMemo(() => getTodayString(), []);
  const defaultDate = useMemo(() => getDefaultDateString(), []);
  const prefersReducedMotion = useReducedMotion();

  const [step, setStep] = useState<ReservationStep>('edit');
  const [form, setForm] = useState<ReservationFormState>({
    name: '',
    email: '',
    phone: '',
    date: defaultDate,
    time: '10:30',
    guests: 2,
    seating: SEATING_AREAS[0].id,
    notes: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmation, setConfirmation] = useState<ConfirmedReservation | null>(null);

  const validate = (state: ReservationFormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (state.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(state.email.trim())) {
      nextErrors.email = 'Please enter a valid email address for the demo preview.';
    }

    const digitsOnly = state.phone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number (at least 7 digits).';
    }

    if (!state.date || state.date < minDate) {
      nextErrors.date = 'Please select today or a future date.';
    }

    const chosenSlot = RESERVATION_TIME_SLOTS.find((s) => s.time === state.time);
    if (!chosenSlot || !chosenSlot.available) {
      nextErrors.time = 'Please choose an available illustrative time slot.';
    }

    return nextErrors;
  };

  const handleReviewSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStep('review');
  };

  const handleConfirmDemo = () => {
    const code = `DEMO-NB-${form.date.replace(/-/g, '').slice(2)}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    setConfirmation({
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      notes: form.notes.trim(),
      reference: code,
    });
    setStep('confirmed');
  };

  const handleModify = () => {
    setStep('edit');
  };

  const handleReset = () => {
    setConfirmation(null);
    setErrors({});
    setStep('edit');
    setForm({
      name: '',
      email: '',
      phone: '',
      date: defaultDate,
      time: '10:30',
      guests: 2,
      seating: SEATING_AREAS[0].id,
      notes: '',
    });
  };

  const selectedSeatingMeta = SEATING_AREAS.find((area) => area.id === form.seating);
  const selectedSlotMeta = RESERVATION_TIME_SLOTS.find((slot) => slot.time === form.time);

  return (
    <section
      id="reservations"
      className="border-t border-[#171411]/10 bg-[#F8F5EF] py-24 text-[#171411] lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#171411]/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal className="flex items-center gap-4">
              <span className="font-serif text-xl italic text-[#785430] tabular-nums">05</span>
              <span aria-hidden="true" className="h-px w-8 bg-[#A47B50]" />
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#785430]">
                Reservations · Interactive Demo
              </p>
            </Reveal>
            <h2 className="mt-4 font-display text-balance text-4xl font-normal leading-[1.08] text-[#171411] sm:text-5xl">
              <MaskedLine>Reserve Your Place at the</MaskedLine>
              <MaskedLine delay={0.1}>
                <em className="font-normal italic text-[#785430]">Salon</em>
              </MaskedLine>
            </h2>
          </div>
          <Reveal delay={0.14}>
            <p className="max-w-md text-sm leading-relaxed text-[#211C18]/78">
              Preview our reservation flow using illustrative table availability. Review your request
              before generating a demonstration booking summary.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          {/* Left Interactive Form / Review / Demo Confirmation */}
          <Reveal className="border border-[#171411]/14 bg-[#EDE3D3]/45 p-6 sm:p-10 lg:col-span-7">
            {/* Step Progress Indicator */}
            <div className="mb-8 flex flex-wrap items-center gap-3 border-b border-[#171411]/12 pb-4 text-xs">
              <span
                className={`transition-colors duration-200 ${
                  step === 'edit' ? 'font-semibold text-[#171411]' : 'text-[#211C18]/55'
                }`}
              >
                01. Select &amp; Enter Details
              </span>
              <span aria-hidden="true" className="text-[#A47B50]">
                /
              </span>
              <span
                className={`transition-colors duration-200 ${
                  step === 'review' ? 'font-semibold text-[#171411]' : 'text-[#211C18]/55'
                }`}
              >
                02. Review Request
              </span>
              <span aria-hidden="true" className="text-[#A47B50]">
                /
              </span>
              <span
                className={`transition-colors duration-200 ${
                  step === 'confirmed' ? 'font-semibold text-[#171411]' : 'text-[#211C18]/55'
                }`}
              >
                03. Demo Confirmation
              </span>
            </div>

            <AnimatePresence mode="wait">
              {step === 'confirmed' && confirmation ? (
                <motion.div
                  key="step-confirmed"
                  aria-live="polite"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  className="flex h-full flex-col justify-between border border-[#A47B50]/45 bg-[#F8F5EF] p-6 sm:p-8"
                >
                  <div>
                    <div className="flex items-center gap-3 text-[#2E5A36]">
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
                          transition={{ duration: 0.35, delay: 0.28, ease: EDITORIAL_EASE }}
                        />
                      </svg>
                      <span className="text-xs font-semibold tracking-[0.18em] uppercase">
                        Demo Reservation Preview Generated
                      </span>
                    </div>

                    <h3 className="mt-4 font-serif text-3xl font-normal text-[#171411] sm:text-4xl">
                      Preview prepared for {confirmation.name}.
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#211C18]/80">
                      <strong>Illustrative demonstration only:</strong> No actual table has been
                      booked. Reference{' '}
                      <strong className="font-semibold text-[#171411] tabular-nums">
                        {confirmation.reference}
                      </strong>{' '}
                      reflects your sample selection below.
                    </p>

                    {/* Itemized Confirmation Ledger */}
                    <dl className="mt-8 grid grid-cols-1 gap-5 border-y border-[#171411]/15 py-6 sm:grid-cols-2">
                      <div>
                        <dt className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#785430]">
                          Demo Reference
                        </dt>
                        <dd className="mt-1 text-sm font-semibold text-[#171411] tabular-nums">
                          {confirmation.reference}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#785430]">
                          Date &amp; Time
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-[#171411] tabular-nums">
                          {confirmation.date} · {confirmation.time}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#785430]">
                          Party Size
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-[#171411] tabular-nums">
                          {confirmation.guests}{' '}
                          {confirmation.guests === 1 ? 'Guest' : 'Guests'}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#785430]">
                          Seating Preference
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-[#171411]">
                          {confirmation.seating}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#785430]">
                          Guest Email
                        </dt>
                        <dd className="mt-1 text-sm text-[#171411]">{confirmation.email}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#785430]">
                          Contact Phone
                        </dt>
                        <dd className="mt-1 text-sm text-[#171411] tabular-nums">
                          {confirmation.phone}
                        </dd>
                      </div>
                      {confirmation.notes && (
                        <div className="sm:col-span-2">
                          <dt className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#785430]">
                            Special Requests
                          </dt>
                          <dd className="mt-1 text-sm text-[#211C18]/85">{confirmation.notes}</dd>
                        </div>
                      )}
                    </dl>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={handleModify}
                      className="btn-tactile inline-flex min-h-[46px] items-center justify-center bg-[#171411] px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#F8F5EF] hover:bg-[#A47B50] hover:text-[#171411]"
                    >
                      Modify Request
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="btn-tactile inline-flex min-h-[46px] items-center justify-center border border-[#171411]/25 px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#171411] hover:border-[#171411]"
                    >
                      Reset Demo Form
                    </button>
                  </div>
                </motion.div>
              ) : step === 'review' ? (
                <motion.div
                  key="step-review"
                  aria-live="polite"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  className="flex h-full flex-col justify-between border border-[#A47B50]/45 bg-[#F8F5EF] p-6 sm:p-8"
                >
                  <div>
                    <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#785430]">
                      Step 2 · Review Reservation Details
                    </p>
                    <h3 className="mt-3 font-serif text-3xl font-normal text-[#171411]">
                      Please Verify Your Selection
                    </h3>
                    <p className="mt-2 text-sm text-[#211C18]/78">
                      Review your party, illustrative seating slot, and contact details before
                      generating the demo confirmation.
                    </p>

                    <dl className="mt-7 grid grid-cols-1 gap-5 border-y border-[#171411]/15 py-6 sm:grid-cols-2">
                      <div>
                        <dt className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#785430]">
                          Guest Name
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-[#171411]">{form.name}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#785430]">
                          Date &amp; Time Slot
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-[#171411] tabular-nums">
                          {form.date} · {form.time}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#785430]">
                          Party Size
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-[#171411] tabular-nums">
                          {form.guests} {form.guests === 1 ? 'Guest' : 'Guests'}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#785430]">
                          Salon Area
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-[#171411]">{form.seating}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#785430]">
                          Email
                        </dt>
                        <dd className="mt-1 text-sm text-[#171411]">{form.email}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#785430]">
                          Phone
                        </dt>
                        <dd className="mt-1 text-sm text-[#171411] tabular-nums">{form.phone}</dd>
                      </div>
                      {form.notes.trim() && (
                        <div className="sm:col-span-2">
                          <dt className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#785430]">
                            Special Requests
                          </dt>
                          <dd className="mt-1 text-sm text-[#211C18]/85">{form.notes}</dd>
                        </div>
                      )}
                    </dl>

                    <p className="mt-5 text-xs text-[#211C18]/70">
                      Note: This is an illustrative client demonstration. Confirming will generate a
                      preview summary only and will not reserve an actual restaurant table.
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={handleConfirmDemo}
                      className="btn-tactile inline-flex min-h-[48px] items-center justify-center bg-[#171411] px-7 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#F8F5EF] hover:bg-[#A47B50] hover:text-[#171411]"
                    >
                      Generate Demo Confirmation
                    </button>
                    <button
                      type="button"
                      onClick={handleModify}
                      className="btn-tactile inline-flex min-h-[48px] items-center justify-center border border-[#171411]/25 px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#171411] hover:border-[#171411]"
                    >
                      Back to Edit
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="step-edit"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                  onSubmit={handleReviewSubmit}
                  noValidate
                  className="space-y-6"
                >
                  {/* Party Size & Date */}
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="res-date"
                        className="flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#785430]"
                      >
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Date</span>
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        min={minDate}
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={errors.date ? 'res-date-error' : undefined}
                        className="mt-2 h-12 w-full border border-[#171411]/20 bg-[#F8F5EF] px-4 text-sm text-[#171411] tabular-nums transition-colors focus:border-[#A47B50] focus:outline-none"
                      />
                      {errors.date && (
                        <p
                          id="res-date-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9B2C2C]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.date}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <span className="flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#785430]">
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Party Size</span>
                      </span>
                      <div
                        role="group"
                        aria-label="Party Size"
                        className="mt-2 grid grid-cols-6 gap-1.5"
                      >
                        {[1, 2, 3, 4, 5, 6].map((count) => {
                          const active = form.guests === count;
                          return (
                            <button
                              key={count}
                              type="button"
                              onClick={() => setForm({ ...form, guests: count })}
                              aria-pressed={active}
                              className={`relative h-12 border text-sm font-medium tabular-nums transition-colors duration-150 ${
                                active
                                  ? 'border-[#171411] text-[#F8F5EF]'
                                  : 'border-[#171411]/20 bg-[#F8F5EF] text-[#171411] hover:border-[#A47B50]'
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="res-guests-active"
                                  transition={
                                    prefersReducedMotion
                                      ? { duration: 0 }
                                      : { type: 'spring', stiffness: 420, damping: 32 }
                                  }
                                  aria-hidden="true"
                                  className="absolute inset-0 bg-[#171411]"
                                />
                              )}
                              <span className="relative z-10">{count}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Illustrative Time Slot Selector */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#785430]">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Illustrative Demo Time Slots</span>
                      </span>
                      {selectedSlotMeta && (
                        <span className="text-xs text-[#211C18]/75 tabular-nums">
                          {selectedSlotMeta.label} · {selectedSlotMeta.tablesRemaining} tables
                          available (demo)
                        </span>
                      )}
                    </div>
                    <div
                      role="group"
                      aria-label="Preferred Seating Time"
                      className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4"
                    >
                      {RESERVATION_TIME_SLOTS.map((slot) => {
                        const active = form.time === slot.time;
                        return (
                          <button
                            key={slot.time}
                            type="button"
                            disabled={!slot.available}
                            onClick={() => setForm({ ...form, time: slot.time })}
                            aria-pressed={active}
                            className={`relative flex min-h-[52px] flex-col items-center justify-center border px-3 py-2 text-xs transition-colors duration-150 ${
                              !slot.available
                                ? 'cursor-not-allowed border-[#171411]/10 bg-[#171411]/5 text-[#211C18]/40 line-through'
                                : active
                                ? 'border-[#171411] text-[#F8F5EF]'
                                : 'border-[#171411]/20 bg-[#F8F5EF] text-[#171411] hover:border-[#A47B50]'
                            }`}
                          >
                            {active && slot.available && (
                              <motion.span
                                layoutId="res-slot-active"
                                transition={
                                  prefersReducedMotion
                                    ? { duration: 0 }
                                    : { type: 'spring', stiffness: 420, damping: 32 }
                                }
                                aria-hidden="true"
                                className="absolute inset-0 bg-[#171411]"
                              />
                            )}
                            <span className="relative z-10 font-medium tabular-nums">
                              {slot.time}
                            </span>
                            <span
                              className={`relative z-10 mt-0.5 text-[10px] ${
                                !slot.available
                                  ? 'no-underline text-[#211C18]/45'
                                  : active
                                  ? 'text-[#C2A46D]'
                                  : 'text-[#785430]'
                              }`}
                            >
                              {slot.available
                                ? `${slot.tablesRemaining} open`
                                : 'Unavailable'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {errors.time && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9B2C2C]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.time}</span>
                      </p>
                    )}
                  </div>

                  {/* Seating Preference */}
                  <div>
                    <label
                      htmlFor="res-seating"
                      className="block text-xs font-medium tracking-[0.14em] uppercase text-[#785430]"
                    >
                      Salon Area
                    </label>
                    <select
                      id="res-seating"
                      value={form.seating}
                      onChange={(e) => setForm({ ...form, seating: e.target.value })}
                      className="mt-2 h-12 w-full border border-[#171411]/20 bg-[#F8F5EF] px-4 text-sm text-[#171411] transition-colors focus:border-[#A47B50] focus:outline-none"
                    >
                      {SEATING_AREAS.map((area) => (
                        <option key={area.id} value={area.id}>
                          {area.label}
                        </option>
                      ))}
                    </select>
                    {selectedSeatingMeta && (
                      <p className="mt-1.5 text-xs text-[#211C18]/70">{selectedSeatingMeta.note}</p>
                    )}
                  </div>

                  {/* Guest Details */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="res-name"
                        className="block text-xs font-medium tracking-[0.14em] uppercase text-[#785430]"
                      >
                        Full Name
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        autoComplete="name"
                        placeholder="Ananya Sharma"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'res-name-error' : undefined}
                        className="mt-2 h-12 w-full border border-[#171411]/20 bg-[#F8F5EF] px-4 text-sm text-[#171411] placeholder:text-[#211C18]/40 focus:border-[#A47B50] focus:outline-none"
                      />
                      {errors.name && (
                        <p
                          id="res-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9B2C2C]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-email"
                        className="block text-xs font-medium tracking-[0.14em] uppercase text-[#785430]"
                      >
                        Email Address
                      </label>
                      <input
                        id="res-email"
                        type="email"
                        autoComplete="email"
                        placeholder="guest@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'res-email-error' : undefined}
                        className="mt-2 h-12 w-full border border-[#171411]/20 bg-[#F8F5EF] px-4 text-sm text-[#171411] placeholder:text-[#211C18]/40 focus:border-[#A47B50] focus:outline-none"
                      />
                      {errors.email && (
                        <p
                          id="res-email-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9B2C2C]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-phone"
                        className="block text-xs font-medium tracking-[0.14em] uppercase text-[#785430]"
                      >
                        Phone Number
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+91 98000 00000"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'res-phone-error' : undefined}
                        className="mt-2 h-12 w-full border border-[#171411]/20 bg-[#F8F5EF] px-4 text-sm text-[#171411] tabular-nums placeholder:text-[#211C18]/40 focus:border-[#A47B50] focus:outline-none"
                      />
                      {errors.phone && (
                        <p
                          id="res-phone-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9B2C2C]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div>
                    <label
                      htmlFor="res-notes"
                      className="block text-xs font-medium tracking-[0.14em] uppercase text-[#785430]"
                    >
                      Dietary Notes or Occasion (Optional)
                    </label>
                    <textarea
                      id="res-notes"
                      rows={3}
                      placeholder="Allergies, window seating preference, or tasting flight request..."
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      className="mt-2 w-full border border-[#171411]/20 bg-[#F8F5EF] p-4 text-sm text-[#171411] placeholder:text-[#211C18]/40 focus:border-[#A47B50] focus:outline-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="btn-tactile inline-flex min-h-[50px] w-full items-center justify-center bg-[#171411] px-8 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#F8F5EF] hover:bg-[#A47B50] hover:text-[#171411]"
                    >
                      Review Reservation Details
                    </button>
                    <p className="mt-3 text-center text-xs text-[#211C18]/65">
                      Illustrative reservation demo · Availability shown is simulated and does not
                      book a real table
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>

          {/* Right Espresso Salon Notes Card */}
          <Reveal
            delay={0.12}
            className="flex flex-col justify-between border border-[#A47B50]/25 bg-[#171411] p-8 text-[#F8F5EF] sm:p-10 lg:col-span-5"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#D6B287]">
                Hospitality Notes
              </p>
              <h3 className="mt-4 font-serif text-3xl font-normal text-[#F8F5EF]">
                Preparing for Your Visit
              </h3>

              <div className="mt-8 space-y-6 divide-y divide-[#EDE3D3]/12">
                <div className="pt-1">
                  <h4 className="text-sm font-semibold text-[#EDE3D3]">
                    Walk-In Guests Welcome
                  </h4>
                  <p className="mt-1.5 text-sm leading-[1.75] text-[#EDE3D3]/75">
                    We preserve forty percent of our window banquettes and espresso bar stools each
                    morning for spontaneous neighborhood visits.
                  </p>
                </div>

                <div className="pt-6">
                  <h4 className="text-sm font-semibold text-[#EDE3D3]">
                    Counter Tasting Flights
                  </h4>
                  <p className="mt-1.5 text-sm leading-[1.75] text-[#EDE3D3]/75">
                    Select &ldquo;Espresso Counter&rdquo; to enjoy a three-course micro-lot pour-over
                    and ristretto tasting guided by our head barista.
                  </p>
                </div>

                <div className="pt-6">
                  <h4 className="text-sm font-semibold text-[#EDE3D3]">
                    Illustrative Availability Notice
                  </h4>
                  <p className="mt-1.5 text-sm leading-[1.75] text-[#EDE3D3]/75">
                    Slot counts displayed in this demonstration (including unavailable midday slots)
                    simulate live salon pacing for preview purposes only.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-[#A47B50]/30 pt-6">
              <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#D6B287]">
                Grace Period
              </p>
              <p className="mt-1.5 text-sm text-[#EDE3D3]/80">
                Tables are held for fifteen minutes past your reserved time.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
