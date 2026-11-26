import React, { useEffect, useState } from 'react';
import { ArrowRight, Phone, Plus, Minus, Star, CheckCircle2, X } from 'lucide-react';
import { siteConfig } from './siteConfig';

function PillButton({ children, onClick, href, variant = 'amber', className = '' }) {
  const base =
    'inline-flex items-center gap-3 rounded-full font-semibold text-sm transition-all duration-200 cursor-pointer';
  const styles =
    variant === 'amber'
      ? 'bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-dark)] pl-5 pr-1.5 py-1.5 shadow-lg shadow-amber-500/20'
      : 'bg-[var(--color-dark)] hover:opacity-90 text-white px-5 py-3 border border-white/15';

  const content = (
    <>
      <span>{children}</span>
      {variant === 'amber' && (
        <span className="w-8 h-8 rounded-full bg-[var(--color-dark)] text-white flex items-center justify-center shrink-0">
          <ArrowRight className="w-4 h-4" />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={`${base} ${styles} ${className}`}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={`${base} ${styles} ${className}`}>
      {content}
    </button>
  );
}

export default function App() {
  const {
    seo,
    theme,
    brand,
    nav,
    hero,
    stats,
    whyChooseUs,
    services,
    process,
    reviews,
    faq,
    finalCta,
    footer,
    form: formConfig,
  } = siteConfig;

  const [openFaq, setOpenFaq] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    service: services.items[0]?.title || '',
    message: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--color-dark', theme.colors.dark);
    root.style.setProperty('--color-hero-via', theme.colors.heroVia);
    root.style.setProperty('--color-hero-to', theme.colors.heroTo);
    root.style.setProperty('--color-accent', theme.colors.accent);
    root.style.setProperty('--color-accent-hover', theme.colors.accentHover);
    root.style.setProperty('--color-light', theme.colors.light);
    root.style.setProperty('--font-display', theme.fonts.display);
    root.style.setProperty('--font-body', theme.fonts.body);

    document.title = seo.title;
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', seo.description);
  }, [theme, seo]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const openQuoteModal = (serviceName) => {
    if (serviceName) {
      setForm((prev) => ({ ...prev, service: serviceName }));
    }
    setSubmitted(false);
    setErrors({});
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = formConfig.fields.nameError;
    if (!form.phone.trim()) nextErrors.phone = formConfig.fields.phoneError;
    if (!form.address.trim()) nextErrors.address = formConfig.fields.addressError;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-dark)] text-[var(--color-dark)] pb-20 md:pb-0">
      {/* 1. TRANSPARENT NAV + HERO */}
      <header
        className="relative overflow-hidden text-white"
        style={{
          background: `linear-gradient(to bottom, var(--color-dark), var(--color-hero-via), var(--color-hero-to))`,
        }}
      >
        <nav className="relative z-20 max-w-7xl mx-auto px-5 sm:px-8 py-5 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <img
              src={brand.logoPath}
              alt={brand.name}
              className="h-11 w-11 rounded-full object-cover"
            />
          </a>

          <div className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/90">
            {nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[var(--color-accent)] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <PillButton href={brand.phoneHref} variant="dark">
              <span className="inline-flex items-center gap-2">
                <Phone className="w-4 h-4 text-[var(--color-accent)]" />
                {brand.phoneDisplay}
              </span>
            </PillButton>
            <PillButton onClick={() => openQuoteModal()}>{nav.ctaLabel}</PillButton>
          </div>
        </nav>

        <div id="top" className="relative z-10 max-w-5xl mx-auto px-5 pt-10 pb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300 mb-4">
            {brand.tagline}
          </p>
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-tight uppercase">
            {hero.headline}
          </h1>
          <p className="mt-5 max-w-xl mx-auto text-base sm:text-lg text-white/85 leading-relaxed">
            {hero.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <PillButton onClick={() => openQuoteModal()}>{hero.ctaLabel}</PillButton>
            <PillButton href={brand.phoneHref} variant="dark">
              <span className="inline-flex items-center gap-2">
                <Phone className="w-4 h-4 text-[var(--color-accent)]" />
                {brand.phoneDisplay}
              </span>
            </PillButton>
          </div>
        </div>

        {/* Roof photo rising from bottom edge */}
        <div className="relative max-w-6xl mx-auto px-4 sm:px-8 mt-4">
          <div className="relative rounded-t-[36px] overflow-hidden shadow-2xl border-t border-x border-white/15">
            <img
              src={hero.imagePath}
              alt={hero.imageAlt}
              className="w-full h-[260px] sm:h-[360px] md:h-[420px] object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to top, var(--color-dark), transparent 60%)`,
              }}
            />
          </div>
        </div>
      </header>

      {/* 2. STATS STRIP + WHY CHOOSE US */}
      <section className="bg-[var(--color-dark)] text-white py-10 px-5">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((stat) => (
            <div key={stat.label} className="reveal">
              <div className="font-display text-4xl sm:text-5xl text-white">{stat.value}</div>
              <div className="mt-1 text-[11px] font-semibold tracking-widest text-white/70 uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="why-us"
        className="bg-white rounded-[40px] mx-2 sm:mx-4 px-5 sm:px-10 py-16 sm:py-24"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto reveal">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-hero-to)]">
              {whyChooseUs.eyebrow}
            </p>
            <h2 className="font-display text-4xl sm:text-6xl mt-3 uppercase">
              {whyChooseUs.heading}
            </h2>
            <p className="mt-4 text-slate-600 text-sm sm:text-base">{whyChooseUs.subheadline}</p>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
            {whyChooseUs.cards.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`reveal card-lift bg-[var(--color-light)] rounded-3xl p-4 flex flex-col ${item.stagger}`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl ${item.badgeBg} text-white flex items-center justify-center mb-4`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-lg text-[var(--color-dark)]">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed mb-4">{item.desc}</p>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-56 object-cover rounded-2xl mt-auto"
                  />
                </div>
              );
            })}
          </div>

          <div className="mt-14 text-center reveal">
            <PillButton onClick={() => openQuoteModal()}>{whyChooseUs.ctaLabel}</PillButton>
          </div>
        </div>
      </section>

      {/* 3. SERVICES (6 CARDS IN STAGGERED MOSAIC) */}
      <section
        id="services"
        className="bg-[var(--color-light)] rounded-[40px] mx-2 sm:mx-4 mt-4 px-5 sm:px-10 py-16 sm:py-24"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto reveal">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-hero-to)]">
              {services.eyebrow}
            </p>
            <h2 className="font-display text-4xl sm:text-6xl mt-3 uppercase">{services.heading}</h2>
            <p className="mt-4 text-slate-600 text-sm sm:text-base">{services.subheadline}</p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {services.items.map((svc) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.title}
                  className={`reveal card-lift rounded-3xl overflow-hidden ${svc.colClass} ${
                    svc.featured
                      ? 'bg-[var(--color-accent)] text-[var(--color-dark)] shadow-xl shadow-amber-500/20'
                      : 'bg-white text-[var(--color-dark)]'
                  }`}
                >
                  <div className="relative p-3 pb-0">
                    <img
                      src={svc.image}
                      alt={svc.title}
                      className="w-full h-56 object-cover rounded-2xl"
                    />
                    <div
                      className={`absolute top-6 right-6 w-10 h-10 rounded-xl ${svc.badgeBg} text-white flex items-center justify-center shadow-md`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    {svc.featured && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <PillButton
                          onClick={() => openQuoteModal(svc.title)}
                          variant="dark"
                          className="shadow-xl"
                        >
                          <span className="inline-flex items-center gap-2">
                            {services.featuredCtaLabel}{' '}
                            <ArrowRight className="w-4 h-4 text-[var(--color-accent)]" />
                          </span>
                        </PillButton>
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-xl">{svc.title}</h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        svc.featured ? 'opacity-85' : 'text-slate-600'
                      }`}
                    >
                      {svc.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. PROCESS (3 TINTED CARDS + TIMELINE RULER) */}
      <section
        id="process"
        className="bg-white rounded-[40px] mx-2 sm:mx-4 mt-4 px-5 sm:px-10 py-16 sm:py-24"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto reveal">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-hero-to)]">
              {process.eyebrow}
            </p>
            <h2 className="font-display text-4xl sm:text-6xl mt-3 uppercase">{process.heading}</h2>
            <p className="mt-4 text-slate-600 text-sm sm:text-base">{process.subheadline}</p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {process.steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="reveal flex flex-col">
                  <div className={`card-lift ${step.tint} rounded-3xl p-5 flex-1 flex flex-col`}>
                    <div className="flex items-start justify-between mb-2">
                      <span
                        className={`font-display text-6xl leading-none outlined-num ${step.accent}`}
                      >
                        {step.num}
                      </span>
                      <div
                        className={`w-10 h-10 rounded-xl ${step.badgeBg} text-white flex items-center justify-center`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <img
                      src={step.image}
                      alt={step.title}
                      className="w-full h-48 object-cover rounded-2xl mb-5"
                    />
                    <h3 className="font-bold text-lg text-[var(--color-dark)]">{step.title}</h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                  </div>

                  {/* Timeline ruler */}
                  <div className="mt-5 px-2">
                    <div className="text-xs font-semibold text-[var(--color-dark)] mb-2">
                      {step.timeline}
                    </div>
                    <div className="flex items-center justify-between">
                      {Array.from({ length: 10 }).map((_, idx) => (
                        <span
                          key={idx}
                          className={`w-0.5 rounded-full ${
                            idx === 0 ? 'h-4 bg-[var(--color-hero-to)]' : 'h-2 bg-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. REVIEWS (PLACEHOLDER REVIEWS WITH INITIALS AVATARS) */}
      <section
        id="reviews"
        className="bg-[var(--color-light)] rounded-[40px] mx-2 sm:mx-4 mt-4 px-5 sm:px-10 py-16 sm:py-24"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 reveal">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-hero-to)]">
                {reviews.eyebrow}
              </p>
              <h2 className="font-display text-4xl sm:text-6xl mt-3 uppercase">
                {reviews.heading}
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-base max-w-md">
                {reviews.subheadline}
              </p>
            </div>
            <div className="inline-flex items-center gap-3 bg-[var(--color-dark)] text-white px-4 py-2.5 rounded-full self-start">
              <Star className="w-4 h-4 text-[var(--color-accent)] fill-[var(--color-accent)]" />
              <span className="text-sm font-semibold">{reviews.ratingBadge}</span>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.items.map((rev) => (
              <div
                key={rev.initials}
                className="reveal card-lift bg-white rounded-3xl p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="font-display text-5xl text-slate-300 leading-none">“</span>
                  <p className="mt-2 text-slate-700 text-sm sm:text-base leading-relaxed">
                    {rev.text}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[var(--color-dark)] text-white font-bold text-sm flex items-center justify-center">
                      {rev.initials}
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-[var(--color-dark)]">
                        {rev.name}
                      </div>
                      <div className="text-xs text-slate-500">{rev.area}</div>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1 bg-[var(--color-light)] px-2.5 py-1 rounded-full text-xs font-semibold">
                    <Star className="w-3.5 h-3.5 text-[var(--color-accent)] fill-[var(--color-accent)]" />
                    {rev.rating}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ (TWO COLUMNS, 5 QUESTIONS, ACCORDION) */}
      <section
        id="faq"
        className="bg-white rounded-[40px] mx-2 sm:mx-4 mt-4 px-5 sm:px-10 py-16 sm:py-24"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 reveal">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-hero-to)]">
              {faq.eyebrow}
            </p>
            <h2 className="font-display text-4xl sm:text-6xl mt-3 uppercase">{faq.heading}</h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">{faq.subheadline}</p>
            <img
              src={faq.imagePath}
              alt={faq.imageAlt}
              className="mt-8 w-full h-64 object-cover rounded-3xl"
            />
          </div>

          <div className="lg:col-span-7 space-y-3 reveal">
            {faq.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="bg-[var(--color-light)] rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left font-semibold text-[var(--color-dark)] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <span className="w-8 h-8 rounded-lg bg-[var(--color-accent)] text-[var(--color-dark)] flex items-center justify-center shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">{item.a}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section
        className="relative text-white pt-20 pb-12 px-5 text-center"
        style={{
          background: `linear-gradient(to bottom, var(--color-dark), var(--color-hero-via), var(--color-hero-to))`,
        }}
      >
        <div className="max-w-3xl mx-auto reveal">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
            {finalCta.eyebrow}
          </p>
          <h2 className="font-display text-5xl sm:text-7xl mt-3 uppercase leading-[0.95]">
            {finalCta.heading}
          </h2>
          <p className="mt-4 text-white/85 text-sm sm:text-base max-w-xl mx-auto">
            {finalCta.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <PillButton onClick={() => openQuoteModal()}>{finalCta.ctaLabel}</PillButton>
            <PillButton href={brand.phoneHref} variant="dark">
              <span className="inline-flex items-center gap-2">
                <Phone className="w-4 h-4 text-[var(--color-accent)]" />
                {brand.phoneDisplay}
              </span>
            </PillButton>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
            {finalCta.trustPoints.map((pt) => {
              const Icon = pt.icon;
              return (
                <div key={pt.label} className="flex flex-col items-center gap-2">
                  <div
                    className={`w-10 h-10 rounded-xl ${pt.badgeBg} text-white flex items-center justify-center`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-medium text-white/90">{pt.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. FOOTER WITH ROOF PHOTO FADING INTO NAVY */}
      <footer className="bg-[var(--color-dark)] text-white">
        <div className="relative h-56 sm:h-72 overflow-hidden">
          <img
            src={footer.imagePath}
            alt={footer.imageAlt}
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to bottom, transparent, var(--color-dark) 95%)`,
            }}
          />
        </div>

        <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-10">
          <div className="flex flex-col md:flex-row justify-between gap-8 pb-8 border-b border-white/10">
            <div className="max-w-xs">
              <img
                src={brand.logoPath}
                alt={brand.name}
                className="h-11 w-11 rounded-full object-cover"
              />
              <p className="mt-3 text-sm text-white/70 leading-relaxed">{footer.description}</p>
            </div>

            <div className="flex flex-wrap gap-6 text-sm text-white/80 items-start">
              {footer.links.map((link) => (
                <a key={link.href} href={link.href} className="hover:text-[var(--color-accent)]">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
            <span>
              © {new Date().getFullYear()} {brand.name}. All rights reserved.
            </span>
            <span>
              {brand.hours} • {brand.phoneDisplay} • {brand.email}
            </span>
          </div>
        </div>
      </footer>

      {/* STICKY MOBILE CALL / FREE QUOTE BAR */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[var(--color-dark)]/95 backdrop-blur border-t border-white/15 px-4 py-3 flex items-center gap-3">
        <a
          href={brand.phoneHref}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-white/10 text-white py-3 text-sm font-semibold"
        >
          <Phone className="w-4 h-4 text-[var(--color-accent)]" />
          {nav.mobileCallLabel}
        </a>
        <button
          type="button"
          onClick={() => openQuoteModal()}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] text-[var(--color-dark)] py-3 text-sm font-semibold"
        >
          {nav.mobileQuoteLabel}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* QUOTE MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-[var(--color-dark)]/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[var(--color-light)] flex items-center justify-center text-[var(--color-dark)] hover:bg-slate-200 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {submitted ? (
              <div className="text-center py-6">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display text-3xl uppercase text-[var(--color-dark)]">
                  {formConfig.successHeading}
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Thank you, {form.name}. {formConfig.successMessage}
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="mt-6 rounded-full bg-[var(--color-dark)] text-white px-6 py-2.5 text-sm font-semibold cursor-pointer"
                >
                  {formConfig.closeLabel}
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-display text-3xl uppercase text-[var(--color-dark)]">
                  {formConfig.heading}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{formConfig.subheadline}</p>

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                      {formConfig.fields.nameLabel}
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-hero-to)]"
                      placeholder={formConfig.fields.namePlaceholder}
                    />
                    {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                        {formConfig.fields.phoneLabel}
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-hero-to)]"
                        placeholder={brand.phoneDisplay}
                      />
                      {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                        {formConfig.fields.addressLabel}
                      </label>
                      <input
                        type="text"
                        value={form.address}
                        onChange={(e) => setForm({ ...form, address: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-hero-to)]"
                        placeholder={formConfig.fields.addressPlaceholder}
                      />
                      {errors.address && (
                        <p className="text-xs text-red-600 mt-1">{errors.address}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                      {formConfig.fields.serviceLabel}
                    </label>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-hero-to)]"
                    >
                      {services.items.map((s) => (
                        <option key={s.title} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                      {formConfig.fields.messageLabel}
                    </label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-hero-to)]"
                      placeholder={formConfig.fields.messagePlaceholder}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-dark)] font-semibold py-3 text-sm transition-colors cursor-pointer"
                  >
                    {formConfig.submitLabel}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
