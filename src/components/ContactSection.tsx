import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Copy,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { SERVICE_OPTIONS, SITE_CONFIG } from '../data/siteConfig';
import {
  buildWhatsAppUrl,
  formatWhatsAppMessage,
  validateBookingForm,
  type BookingFormErrors,
  type BookingFormValues,
} from '../utils/booking';

interface ContactSectionProps {
  preselectedService: string;
}

const INITIAL_VALUES: BookingFormValues = {
  fullName: '',
  phone: '',
  email: '',
  businessName: '',
  serviceRequired: 'Cinematic Shoots',
  projectDescription: '',
  preferredDate: '',
};

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [values, setValues] = useState<BookingFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<{
    message: string;
    whatsappUrl: string;
    hasConfiguredNumber: boolean;
    clientName: string;
    service: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preselectedService) return;
    const matched =
      SERVICE_OPTIONS.find(
        (opt) => opt.toLowerCase() === preselectedService.toLowerCase()
      ) || preselectedService;
    setValues((prev) => ({ ...prev, serviceRequired: matched }));
    setSubmittedSummary(null);
  }, [preselectedService]);

  const handleFieldChange = (
    field: keyof BookingFormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateBookingForm(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const message = formatWhatsAppMessage(values);
    const { url, hasConfiguredNumber } = buildWhatsAppUrl(
      SITE_CONFIG.whatsappNumber,
      message
    );

    setErrors({});
    setSubmittedSummary({
      message,
      whatsappUrl: url,
      hasConfiguredNumber,
      clientName: values.fullName.trim(),
      service: values.serviceRequired,
    });
  };

  const handleCopyMessage = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedSummary(null);
    setValues(INITIAL_VALUES);
    setErrors({});
  };

  const inputBaseClass =
    'w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#C9A96E] transition-colors';

  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-[#080808] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Direct Info */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#C9A96E] mb-3">
                Book A Shoot
              </p>
              <h2 className="font-display text-5xl sm:text-6xl tracking-[0.04em] text-white leading-[0.95] text-balance">
                HAVE A PROJECT IN{' '}
                <span className="font-editorial italic font-medium text-[#C9A96E] tracking-normal">
                  MIND?
                </span>
              </h2>
              <p className="mt-5 text-base sm:text-lg text-[#A0A0A0] leading-relaxed max-w-md">
                Let&apos;s turn your idea into something unforgettable.
              </p>

              <div className="mt-10 pt-8 border-t border-white/10 space-y-5">
                <div>
                  <div className="text-xs uppercase tracking-[0.16em] text-[#A0A0A0]">
                    Phone &amp; WhatsApp
                  </div>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="mt-1.5 inline-flex items-center gap-2 text-base font-medium text-white hover:text-[#C9A96E] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#C9A96E] shrink-0" />
                    <span>{SITE_CONFIG.phoneDisplay}</span>
                  </a>
                </div>

                <div>
                  <div className="text-xs uppercase tracking-[0.16em] text-[#A0A0A0]">
                    Email
                  </div>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="mt-1.5 inline-flex items-center gap-2 text-base font-medium text-white hover:text-[#C9A96E] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#C9A96E] shrink-0" />
                    <span>{SITE_CONFIG.email}</span>
                  </a>
                </div>

                <div>
                  <div className="text-xs uppercase tracking-[0.16em] text-[#A0A0A0]">
                    Instagram Studio Desk
                  </div>
                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-2 text-base font-medium text-white hover:text-[#C9A96E] transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-[#C9A96E]" />
                    <span>{SITE_CONFIG.instagramHandle}</span>
                  </a>
                </div>

                <div>
                  <div className="text-xs uppercase tracking-[0.16em] text-[#A0A0A0]">
                    Booking Workflow
                  </div>
                  <p className="mt-1.5 text-sm text-[#A0A0A0] leading-relaxed">
                    Submit your project details here to generate a ready-to-send WhatsApp
                    brief with your preferred shoot date and service scope.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 hidden lg:flex items-center gap-4 p-5 bg-[#121212] border border-white/10">
              <img
                src={SITE_CONFIG.logoPath}
                alt="ELITE SHOOT emblem"
                className="w-14 h-14 object-cover bg-black border border-white/10 shrink-0"
              />
              <div>
                <div className="font-display text-xl tracking-[0.1em] text-white">
                  ELITE SHOOT
                </div>
                <div className="text-xs text-[#A0A0A0]">
                  Reels · Store Promotions · Cinematic Production
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Booking Form / Success State */}
          <div className="lg:col-span-7">
            <div className="bg-[#121212] border border-white/10 p-6 sm:p-10">
              {submittedSummary ? (
                <div
                  data-testid="booking-success"
                  role="status"
                  className="space-y-6"
                >
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-7 h-7 text-[#C9A96E] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display text-3xl sm:text-4xl tracking-[0.04em] text-white">
                        PROJECT REQUEST READY
                      </h3>
                      <p className="mt-2 text-sm sm:text-base text-[#A0A0A0] leading-relaxed">
                        Thank you,{' '}
                        <span className="text-white font-medium">
                          {submittedSummary.clientName}
                        </span>
                        . Your request for{' '}
                        <span className="text-[#C9A96E]">
                          {submittedSummary.service}
                        </span>{' '}
                        has been formatted and is ready to send via WhatsApp.
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#080808] border border-white/10 p-4">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] uppercase tracking-[0.16em] text-[#C9A96E]">
                        Prepared WhatsApp Brief
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex items-center gap-1.5 text-xs text-[#A0A0A0] hover:text-white transition-colors cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>{copied ? 'Copied' : 'Copy text'}</span>
                      </button>
                    </div>
                    <pre className="text-xs sm:text-sm text-white/85 whitespace-pre-wrap font-body leading-relaxed">
                      {submittedSummary.message}
                    </pre>
                  </div>

                  {!submittedSummary.hasConfiguredNumber && (
                    <p className="text-xs text-[#A0A0A0]">
                      Note: Studio WhatsApp number is currently using the configurable
                      placeholder in{' '}
                      <code className="text-[#C9A96E]">src/data/siteConfig.ts</code>.
                      Clicking below opens WhatsApp with your message pre-filled.
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <a
                      href={submittedSummary.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#C9A96E] text-[#080808] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#d8bc86] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>OPEN WHATSAPP MESSAGE</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-6 py-4 border border-white/20 text-xs font-semibold tracking-[0.14em] uppercase text-white hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors cursor-pointer"
                    >
                      Send Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="booking-full-name"
                        className="block text-xs uppercase tracking-[0.14em] text-[#A0A0A0] mb-2"
                      >
                        Full Name <span className="text-[#C9A96E]">*</span>
                      </label>
                      <input
                        id="booking-full-name"
                        name="fullName"
                        type="text"
                        required
                        value={values.fullName}
                        onChange={(e) =>
                          handleFieldChange('fullName', e.target.value)
                        }
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.fullName)}
                        className={inputBaseClass}
                      />
                      {errors.fullName && (
                        <p role="alert" className="mt-1.5 text-xs text-red-400">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs uppercase tracking-[0.14em] text-[#A0A0A0] mb-2"
                      >
                        Phone Number <span className="text-[#C9A96E]">*</span>
                      </label>
                      <input
                        id="booking-phone"
                        name="phone"
                        type="tel"
                        required
                        value={values.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        placeholder="+1 555 010 2030"
                        aria-invalid={Boolean(errors.phone)}
                        className={inputBaseClass}
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1.5 text-xs text-red-400">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-xs uppercase tracking-[0.14em] text-[#A0A0A0] mb-2"
                      >
                        Email Address <span className="text-[#C9A96E]">*</span>
                      </label>
                      <input
                        id="booking-email"
                        name="email"
                        type="email"
                        required
                        value={values.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        placeholder="you@brand.com"
                        aria-invalid={Boolean(errors.email)}
                        className={inputBaseClass}
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1.5 text-xs text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Business / Store Name */}
                    <div>
                      <label
                        htmlFor="booking-business"
                        className="block text-xs uppercase tracking-[0.14em] text-[#A0A0A0] mb-2"
                      >
                        Business / Store Name
                      </label>
                      <input
                        id="booking-business"
                        name="businessName"
                        type="text"
                        value={values.businessName}
                        onChange={(e) =>
                          handleFieldChange('businessName', e.target.value)
                        }
                        placeholder="Store, brand, or personal"
                        className={inputBaseClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Service Required */}
                    <div>
                      <label
                        htmlFor="booking-service"
                        className="block text-xs uppercase tracking-[0.14em] text-[#A0A0A0] mb-2"
                      >
                        Service Required <span className="text-[#C9A96E]">*</span>
                      </label>
                      <select
                        id="booking-service"
                        name="serviceRequired"
                        required
                        value={values.serviceRequired}
                        onChange={(e) =>
                          handleFieldChange('serviceRequired', e.target.value)
                        }
                        aria-invalid={Boolean(errors.serviceRequired)}
                        className={inputBaseClass}
                      >
                        {SERVICE_OPTIONS.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                      {errors.serviceRequired && (
                        <p role="alert" className="mt-1.5 text-xs text-red-400">
                          {errors.serviceRequired}
                        </p>
                      )}
                    </div>

                    {/* Preferred Shoot Date */}
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-xs uppercase tracking-[0.14em] text-[#A0A0A0] mb-2"
                      >
                        Preferred Shoot Date <span className="text-[#C9A96E]">*</span>
                      </label>
                      <input
                        id="booking-date"
                        name="preferredDate"
                        type="date"
                        required
                        value={values.preferredDate}
                        onChange={(e) =>
                          handleFieldChange('preferredDate', e.target.value)
                        }
                        aria-invalid={Boolean(errors.preferredDate)}
                        className={inputBaseClass}
                      />
                      {errors.preferredDate && (
                        <p role="alert" className="mt-1.5 text-xs text-red-400">
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Project Description */}
                  <div>
                    <label
                      htmlFor="booking-description"
                      className="block text-xs uppercase tracking-[0.14em] text-[#A0A0A0] mb-2"
                    >
                      Project Description <span className="text-[#C9A96E]">*</span>
                    </label>
                    <textarea
                      id="booking-description"
                      name="projectDescription"
                      rows={4}
                      required
                      value={values.projectDescription}
                      onChange={(e) =>
                        handleFieldChange('projectDescription', e.target.value)
                      }
                      placeholder="Tell us about your store, concept, deliverables, or target Reels style..."
                      aria-invalid={Boolean(errors.projectDescription)}
                      className={inputBaseClass}
                    />
                    {errors.projectDescription && (
                      <p role="alert" className="mt-1.5 text-xs text-red-400">
                        {errors.projectDescription}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#C9A96E] text-[#080808] text-xs sm:text-sm font-semibold tracking-[0.15em] uppercase hover:bg-[#d8bc86] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <Send className="w-4 h-4" />
                      <span>SEND PROJECT REQUEST</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
