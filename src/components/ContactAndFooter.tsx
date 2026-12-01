import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import type { CopyBundle } from '../i18n/content';
import type { ContactFormErrors, ContactFormValues, HelperRole, Lang } from '../types';
import { buildMailtoHref, validateContactForm } from '../utils/campaignLogic';

interface ContactAndFooterProps {
  lang: Lang;
  contact: CopyBundle['contact'];
  footer: CopyBundle['footer'];
  header: CopyBundle['header'];
  preselectedRole: HelperRole;
  preselectedTopic: string;
  onSwitchLang: (next: Lang) => void;
}

export function ContactAndFooter({
  lang,
  contact,
  footer,
  header,
  preselectedRole,
  preselectedTopic,
  onSwitchLang,
}: ContactAndFooterProps) {
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    role: preselectedRole,
    topic: preselectedTopic,
    message: '',
    consent: false,
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      role: preselectedRole,
      topic: preselectedTopic,
    }));
  }, [preselectedRole, preselectedTopic]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values, lang);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const mailtoUrl = buildMailtoHref(values, lang);

  return (
    <>
      {/* 9. Contact Section */}
      <section id="contact" className="scroll-mt-20 bg-[#DCE9F7] py-14 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left column: Prominent direct contact cards + Kyiv location card */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs sm:text-sm font-bold tracking-[0.08em] uppercase text-[#C9503A]">
                  {contact.kicker}
                </p>
                <h2 className="font-display mt-2 text-[clamp(1.9rem,3.5vw,2.75rem)] font-bold leading-tight text-[#0F2A4A]">
                  {contact.heading}
                </h2>
                <p className="prose-measure mt-3 text-base sm:text-lg text-[#1B1B1F] leading-relaxed">
                  {contact.intro}
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href="tel:+380977164797"
                  className="hc-border flex min-h-[64px] items-center gap-4 rounded-2xl bg-white px-5 py-4 text-[#0F2A4A] shadow-sm hover:bg-[#FFF8EC] transition-colors"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F4B400] text-[#0F2A4A]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#0F2A4A]/70">
                      {contact.phoneLabel}
                    </span>
                    <span className="text-lg font-bold tabular-nums">{contact.phoneDisplay}</span>
                  </span>
                </a>

                <a
                  href="mailto:active@marketing.ua"
                  className="hc-border flex min-h-[64px] items-center gap-4 rounded-2xl bg-white px-5 py-4 text-[#0F2A4A] shadow-sm hover:bg-[#FFF8EC] transition-colors"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C9503A] text-white">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#0F2A4A]/70">
                      {contact.emailLabel}
                    </span>
                    <span className="text-lg font-bold">{contact.emailDisplay}</span>
                  </span>
                </a>

                <div className="hc-border flex min-h-[64px] items-center gap-4 rounded-2xl bg-white px-5 py-4 text-[#0F2A4A] shadow-sm">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0F2A4A] text-[#F4B400]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#0F2A4A]/70">
                      {contact.addressLabel}
                    </span>
                    <span className="text-lg font-bold">{contact.addressDisplay}</span>
                  </span>
                </div>
              </div>

              {/* Kyiv Location Card */}
              <div className="hc-border overflow-hidden rounded-3xl bg-[#0F2A4A] text-[#FFF8EC] shadow-md">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-[#0F2A4A] to-[#1D4472]">
                  <img
                    src="/src/assets/images/kyiv_hub_view_1796092515326.jpg"
                    alt={contact.kyivCardTitle}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2A4A] via-[#0F2A4A]/35 to-transparent" />
                </div>
                <div className="px-6 pb-6 -mt-6 relative z-10">
                  <h3 className="font-display text-2xl font-bold text-[#F4B400]">
                    {contact.kyivCardTitle}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#DCE9F7]">
                    {contact.kyivCardSubtitle}
                  </p>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#FFF8EC]/90">
                    {contact.kyivCardNote}
                  </p>
                </div>
              </div>
            </div>

            {/* Right column: Validated Contact Form */}
            <div className="lg:col-span-7">
              <div className="hc-border rounded-[2rem] bg-white p-6 sm:p-10 shadow-sm">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2A4A]">
                  {contact.formTitle}
                </h3>

                {values.topic && (
                  <p className="mt-2 text-sm font-semibold text-[#C9503A]">
                    {values.topic}
                  </p>
                )}

                <div aria-live="polite" className="mt-4">
                  {submitted ? (
                    <div className="rounded-2xl border border-[#6B8F71] bg-[#E3EFE5]/60 p-6 text-[#0F2A4A]">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#264631]" aria-hidden="true" />
                        <div>
                          <h4 className="font-display text-xl font-bold">{contact.successTitle}</h4>
                          <p className="mt-2 text-base leading-relaxed text-[#1B1B1F]">
                            {contact.successBody}
                          </p>
                          <div className="mt-5 flex flex-wrap gap-3">
                            <a
                              href={mailtoUrl}
                              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#0F2A4A] px-6 py-2.5 text-sm font-bold text-[#FFF8EC] hover:bg-[#193d68]"
                            >
                              {contact.mailtoFallbackLabel}
                            </a>
                            <button
                              type="button"
                              onClick={() => setSubmitted(false)}
                              className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#0F2A4A]/25 px-5 py-2.5 text-sm font-bold text-[#0F2A4A] hover:bg-[#DCE9F7]/50 cursor-pointer"
                            >
                              {contact.sendAnother}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-sm font-bold text-[#0F2A4A]"
                          >
                            {contact.nameLabel}
                          </label>
                          <input
                            id="contact-name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            value={values.name}
                            onChange={(e) => {
                              setValues({ ...values, name: e.target.value });
                              if (errors.name) setErrors({ ...errors, name: undefined });
                            }}
                            placeholder={contact.namePlaceholder}
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? 'contact-name-error' : undefined}
                            className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#0F2A4A]/25 bg-[#FFF8EC]/40 px-4 py-2.5 text-base text-[#1B1B1F] placeholder:text-[#1B1B1F]/45"
                          />
                          {errors.name && (
                            <p id="contact-name-error" className="mt-1.5 text-sm font-semibold text-[#B52B19]">
                              {errors.name}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-sm font-bold text-[#0F2A4A]"
                          >
                            {contact.emailFieldLabel}
                          </label>
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={values.email}
                            onChange={(e) => {
                              setValues({ ...values, email: e.target.value });
                              if (errors.email) setErrors({ ...errors, email: undefined });
                            }}
                            placeholder={contact.emailPlaceholder}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'contact-email-error' : undefined}
                            className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#0F2A4A]/25 bg-[#FFF8EC]/40 px-4 py-2.5 text-base text-[#1B1B1F] placeholder:text-[#1B1B1F]/45"
                          />
                          {errors.email && (
                            <p id="contact-email-error" className="mt-1.5 text-sm font-semibold text-[#B52B19]">
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-role"
                          className="block text-sm font-bold text-[#0F2A4A]"
                        >
                          {contact.roleLabel}
                        </label>
                        <select
                          id="contact-role"
                          name="role"
                          value={values.role}
                          onChange={(e) =>
                            setValues({ ...values, role: e.target.value as HelperRole })
                          }
                          className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#0F2A4A]/25 bg-[#FFF8EC]/40 px-4 py-2.5 text-base text-[#1B1B1F]"
                        >
                          <option value="individual">{contact.roleOptions.individual}</option>
                          <option value="company">{contact.roleOptions.company}</option>
                          <option value="volunteer">{contact.roleOptions.volunteer}</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-sm font-bold text-[#0F2A4A]"
                        >
                          {contact.messageLabel}
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={4}
                          value={values.message}
                          onChange={(e) => {
                            setValues({ ...values, message: e.target.value });
                            if (errors.message) setErrors({ ...errors, message: undefined });
                          }}
                          placeholder={contact.messagePlaceholder}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={errors.message ? 'contact-message-error' : undefined}
                          className="mt-1.5 w-full rounded-xl border border-[#0F2A4A]/25 bg-[#FFF8EC]/40 px-4 py-3 text-base text-[#1B1B1F] placeholder:text-[#1B1B1F]/45"
                        />
                        {errors.message && (
                          <p id="contact-message-error" className="mt-1.5 text-sm font-semibold text-[#B52B19]">
                            {errors.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="flex min-h-[44px] cursor-pointer items-start gap-3">
                          <input
                            type="checkbox"
                            checked={values.consent}
                            onChange={(e) => {
                              setValues({ ...values, consent: e.target.checked });
                              if (errors.consent) setErrors({ ...errors, consent: undefined });
                            }}
                            aria-invalid={Boolean(errors.consent)}
                            aria-describedby={errors.consent ? 'contact-consent-error' : undefined}
                            className="mt-1 h-5 w-5 shrink-0 rounded border-[#0F2A4A]/40 accent-[#0F2A4A]"
                          />
                          <span className="text-sm sm:text-base text-[#1B1B1F]">
                            {contact.consentLabel}
                          </span>
                        </label>
                        {errors.consent && (
                          <p id="contact-consent-error" className="mt-1 text-sm font-semibold text-[#B52B19]">
                            {errors.consent}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-4 pt-2">
                        <button
                          type="submit"
                          className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#F4B400] px-8 py-3 text-base font-bold text-[#0F2A4A] shadow-sm hover:bg-[#ffc629] transition-colors cursor-pointer"
                        >
                          {contact.submitLabel}
                        </button>

                        <a
                          href={mailtoUrl}
                          className="inline-flex min-h-[44px] items-center text-sm font-bold text-[#0F2A4A] underline decoration-[#C9503A] decoration-2 underline-offset-4 hover:text-[#C9503A]"
                        >
                          {contact.mailtoFallbackLabel}
                        </a>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Footer */}
      <footer className="bg-[#0F2A4A] pt-12 pb-24 md:pb-12 text-[#FFF8EC]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-display text-2xl font-bold text-[#FFF8EC]">
                {footer.wordmark}
              </p>
              <p className="mt-2 text-sm text-[#DCE9F7]">{footer.tagline}</p>
              <div className="mt-5 inline-flex items-center rounded-lg border border-white/20 bg-white/5 p-0.5">
                <button
                  type="button"
                  onClick={() => onSwitchLang('en')}
                  aria-pressed={lang === 'en'}
                  className={`min-h-[36px] rounded-md px-3 py-1 text-xs font-bold cursor-pointer ${
                    lang === 'en' ? 'bg-[#F4B400] text-[#0F2A4A]' : 'text-[#FFF8EC]'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => onSwitchLang('uk')}
                  aria-pressed={lang === 'uk'}
                  className={`min-h-[36px] rounded-md px-3 py-1 text-xs font-bold cursor-pointer ${
                    lang === 'uk' ? 'bg-[#F4B400] text-[#0F2A4A]' : 'text-[#FFF8EC]'
                  }`}
                >
                  UA
                </button>
              </div>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#F4B400]">
                {footer.navHeading}
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#DCE9F7]">
                <li><a href="#about" className="hover:text-[#FFF8EC] hover:underline">{header.navAbout}</a></li>
                <li><a href="#who-we-help" className="hover:text-[#FFF8EC] hover:underline">{header.navHelp}</a></li>
                <li><a href="#festive-moment" className="hover:text-[#FFF8EC] hover:underline">{header.navStory}</a></li>
                <li><a href="#ways-to-help" className="hover:text-[#FFF8EC] hover:underline">{header.navWays}</a></li>
                <li><a href="#feed" className="hover:text-[#FFF8EC] hover:underline">{header.navFeed}</a></li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#F4B400]">
                {footer.contactHeading}
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#DCE9F7]">
                <li>
                  <a href="tel:+380977164797" className="hover:text-[#FFF8EC] hover:underline tabular-nums">
                    {contact.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href="mailto:active@marketing.ua" className="hover:text-[#FFF8EC] hover:underline">
                    {contact.emailDisplay}
                  </a>
                </li>
                <li>{contact.addressDisplay}</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-white/15 pt-6 text-xs text-[#DCE9F7]/85">
            <p>{footer.credit}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
