import {
  ShieldCheck,
  CloudRain,
  Clock,
  Home,
  Wrench,
  Layers,
  Hammer,
  Paintbrush,
  Sparkles,
  CalendarCheck,
  FileText,
  CheckCircle2,
  Zap,
} from 'lucide-react';

export const siteConfig = {
  // =========================================================================
  // 1. SEO & METADATA
  // =========================================================================
  seo: {
    title: 'Roofing Australia | Your Roof. Your Home. Perfected.',
    description:
      'Reliable roofing, flat roofs, tiled roofs, building work, and interior refits across Australia. Honest quotes and lasting craftsmanship—every time.',
  },

  // =========================================================================
  // 2. THEME COLORS & FONTS
  // =========================================================================
  theme: {
    colors: {
      dark: '#0B1F3A',
      heroVia: '#173d7a',
      heroTo: '#2F6FED',
      accent: '#F5A524',
      accentHover: '#e09316',
      light: '#F4F6EE',
    },
    fonts: {
      display: "'Anton', Impact, sans-serif",
      body: "'Inter', system-ui, -apple-system, sans-serif",
    },
  },

  // =========================================================================
  // 3. BRAND & CONTACT DETAILS
  // =========================================================================
  brand: {
    name: 'Roofing Australia',
    shortName: 'Roofing Australia',
    tagline: 'Roofing Australia',
    logoPath: '/assets/logo.png',
    phoneDisplay: '+61 000 000 000',
    phoneHref: 'tel:+61000000000',
    email: 'hello@mozzieroofing-placeholder.com.au',
    address: 'Australia',
    serviceArea: 'Australia',
    hours: 'Mon–Sat 8am–6pm',
  },

  // =========================================================================
  // 4. NAVIGATION
  // =========================================================================
  nav: {
    links: [
      { label: 'Home', href: '#top' },
      { label: 'Why Us', href: '#why-us' },
      { label: 'Services', href: '#services' },
      { label: 'Our Process', href: '#process' },
      { label: 'Reviews', href: '#reviews' },
      { label: 'FAQs', href: '#faq' },
    ],
    ctaLabel: 'Get a free quote',
    mobileCallLabel: 'Call Now',
    mobileQuoteLabel: 'Free Quote',
  },

  // =========================================================================
  // 5. HERO SECTION
  // =========================================================================
  hero: {
    headline: 'Your Roof. Your Home. Perfected.',
    subheadline:
      'Reliable roofing, flat roofs, tiled roofs, building work, and interior refits across Australia. Honest quotes and lasting craftsmanship—every time.',
    ctaLabel: 'Get a free quote',
    imagePath:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    imageAlt: 'Residential pitched roof',
  },

  // =========================================================================
  // 6. STATS STRIP
  // =========================================================================
  stats: [
    { value: 'XX+', label: 'YEARS EXPERIENCE' },
    { value: 'XXX+', label: 'ROOFS COMPLETED' },
    { value: 'X.X/5', label: 'CLIENT RATING' },
    { value: '100%', label: 'SATISFACTION FOCUS' },
  ],

  // =========================================================================
  // 7. WHY CHOOSE US
  // =========================================================================
  whyChooseUs: {
    eyebrow: 'The Roofing Australia Difference',
    heading: 'Roofing Expertise, Without The Runaround.',
    subheadline:
      'A straightforward, dependable approach to every roof and building project we take on.',
    ctaLabel: 'Get a free quote',
    cards: [
      {
        title: 'Qualified & insured',
        desc: 'Every project is carried out by experienced Australian roofing and building specialists.',
        icon: ShieldCheck,
        badgeBg: 'bg-amber-500',
        image:
          'https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=700&q=80',
        stagger: 'md:mt-0',
      },
      {
        title: 'Built for Australian weather',
        desc: 'Durable materials and proven systems engineered to withstand heavy rain, wind, and harsh sun.',
        icon: CloudRain,
        badgeBg: 'bg-sky-500',
        image:
          'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=700&q=80',
        stagger: 'md:mt-14',
      },
      {
        title: 'Respect for your time',
        desc: 'Clear schedules, punctual crews, and a tidy site from start to finish.',
        icon: Clock,
        badgeBg: 'bg-violet-500',
        image:
          'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=700&q=80',
        stagger: 'md:mt-0',
      },
      {
        title: 'Your home, protected',
        desc: 'We treat every property with care, backed by clear workmanship guarantees.',
        icon: Home,
        badgeBg: 'bg-emerald-500',
        image:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80',
        stagger: 'md:mt-14',
      },
    ],
  },

  // =========================================================================
  // 8. SERVICES
  // =========================================================================
  services: {
    eyebrow: 'What We Do',
    heading: 'Every Property Deserves A Solid Roof.',
    subheadline: 'Complete roofing, building, and interior solutions for homeowners across Australia.',
    featuredCtaLabel: 'Book Now',
    items: [
      {
        title: 'Roof repair & replacement',
        desc: 'Resolve leaks, slipped tiles, flashing issues, and full roof replacements with lasting craft.',
        icon: Wrench,
        badgeBg: 'bg-emerald-500',
        image:
          'https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=700&q=80',
        featured: false,
        colClass: 'md:mt-16',
      },
      {
        title: 'Flat roofing',
        desc: 'High-performance EPDM, GRP fibreglass, and felt flat roofing built for extensions and garages.',
        icon: Layers,
        badgeBg: 'bg-sky-500',
        image:
          'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=700&q=80',
        featured: true,
        colClass: 'md:mt-0',
      },
      {
        title: 'Tiled roofs',
        desc: 'Traditional clay, concrete, and slate pitched roofs installed and restored to perfection.',
        icon: Home,
        badgeBg: 'bg-amber-500',
        image:
          'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=700&q=80',
        featured: false,
        colClass: 'md:mt-6',
      },
      {
        title: 'Building work',
        desc: 'Reliable structural repairs, brickwork, extensions, and general residential building services.',
        icon: Hammer,
        badgeBg: 'bg-sky-500',
        image:
          'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=700&q=80',
        featured: false,
        colClass: 'md:mt-0',
      },
      {
        title: 'Painting & decorating',
        desc: 'Clean interior and exterior finishes that refresh, protect, and elevate your property.',
        icon: Paintbrush,
        badgeBg: 'bg-violet-500',
        image:
          'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=700&q=80',
        featured: false,
        colClass: 'md:mt-12',
      },
      {
        title: 'Interior refits',
        desc: 'Thoughtful plastering, carpentry, and full room refits tailored to modern living.',
        icon: Sparkles,
        badgeBg: 'bg-emerald-500',
        image:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80',
        featured: false,
        colClass: 'md:mt-20',
      },
    ],
  },

  // =========================================================================
  // 9. PROCESS
  // =========================================================================
  process: {
    eyebrow: 'A Simpler Process',
    heading: 'Getting A New Roof Has Never Been Easier.',
    subheadline: 'No pressure. No confusing jargon. Just a clear path to a protected home.',
    steps: [
      {
        num: '01',
        title: 'Book your free quote',
        desc: 'Get in touch online or by phone. We arrange a convenient time to visit your property.',
        icon: CalendarCheck,
        tint: 'bg-sky-50',
        accent: 'text-sky-500',
        badgeBg: 'bg-sky-500',
        image:
          'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=700&q=80',
        timeline: 'Week 1',
      },
      {
        num: '02',
        title: 'Receive a clear estimate',
        desc: 'We inspect your roof or build project and provide an itemised, no-obligation quote.',
        icon: FileText,
        tint: 'bg-violet-50',
        accent: 'text-violet-500',
        badgeBg: 'bg-violet-500',
        image:
          'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=700&q=80',
        timeline: 'Week 2',
      },
      {
        num: '03',
        title: 'Enjoy expert completion',
        desc: 'Our team completes the work safely, cleanly, and to the highest standard.',
        icon: CheckCircle2,
        tint: 'bg-amber-50',
        accent: 'text-amber-500',
        badgeBg: 'bg-amber-500',
        image:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80',
        timeline: 'Ready Roof',
      },
    ],
  },

  // =========================================================================
  // 10. REVIEWS (PLACEHOLDERS)
  // =========================================================================
  reviews: {
    eyebrow: 'From Your Neighbours',
    heading: 'Trust Is Earned One Roof At A Time.',
    subheadline:
      'Placeholder review cards below — replace with verified customer feedback before launch.',
    ratingBadge: 'X.X / 5 Placeholder Rating',
    items: [
      {
        initials: 'JM',
        name: 'Placeholder Review — J.M.',
        area: 'Australian Homeowner',
        text: 'Placeholder testimonial: Replace with a real customer review describing punctuality, tidy workmanship, and roof quality.',
        rating: '5.0',
      },
      {
        initials: 'SC',
        name: 'Placeholder Review — S.C.',
        area: 'Australian Homeowner',
        text: 'Placeholder testimonial: Replace with a real customer review highlighting flat roofing or tiled roof replacement.',
        rating: '5.0',
      },
      {
        initials: 'DK',
        name: 'Placeholder Review — D.K.',
        area: 'Australian Homeowner',
        text: 'Placeholder testimonial: Replace with a real customer review covering building work, decorating, or interior refits.',
        rating: '5.0',
      },
    ],
  },

  // =========================================================================
  // 11. FAQ
  // =========================================================================
  faq: {
    eyebrow: 'Clarity First',
    heading: 'Questions, Answered.',
    subheadline:
      'Planning a roofing or building project can feel overwhelming. Here are the questions homeowners ask us most.',
    imagePath:
      'https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Roofer inspecting tiles',
    items: [
      {
        q: 'How much does a roof repair or replacement cost?',
        a: 'Costs depend on roof size, access, materials, and any underlying timber or felt repairs. After a site visit, we provide a clear, itemised written quote with no hidden fees.',
      },
      {
        q: 'How long does a typical roofing project take?',
        a: 'Minor repairs are often completed in a single day. Full roof replacements or flat roof installations typically take 2 to 5 days depending on weather and scope.',
      },
      {
        q: 'Do you handle both pitched tiled roofs and flat roofs?',
        a: 'Yes. We work on clay, concrete, and slate pitched roofs as well as modern flat roofing systems including EPDM, GRP fibreglass, and felt.',
      },
      {
        q: 'Can you also take care of building work and interior refits?',
        a: 'Yes. Alongside roofing, Roofing Australia carries out general building work, painting and decorating, and full interior refits.',
      },
      {
        q: 'Are your quotes free and without obligation?',
        a: 'Yes. All site visits and written estimates are completely free with no pressure to proceed.',
      },
    ],
  },

  // =========================================================================
  // 12. FINAL CTA
  // =========================================================================
  finalCta: {
    eyebrow: 'Your Roof. Our Craft.',
    heading: 'Ready To Protect Your Home?',
    subheadline:
      'Request your free, no-obligation quote today from experienced Australian roofing and building specialists.',
    ctaLabel: 'Get a free quote',
    trustPoints: [
      { label: 'Qualified & insured', icon: ShieldCheck, badgeBg: 'bg-emerald-500' },
      { label: 'Free, no-pressure quote', icon: FileText, badgeBg: 'bg-violet-500' },
      { label: 'Fast response times', icon: Zap, badgeBg: 'bg-sky-500' },
    ],
  },

  // =========================================================================
  // 13. FOOTER
  // =========================================================================
  footer: {
    imagePath:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80',
    imageAlt: 'Tiled roof',
    description:
      'Roofing Australia — trusted Australian roofing, building, and interior refit specialists.',
    links: [
      { label: 'Home', href: '#top' },
      { label: 'Services', href: '#services' },
      { label: 'Why Us', href: '#why-us' },
      { label: 'Reviews', href: '#reviews' },
      { label: 'FAQs', href: '#faq' },
    ],
  },

  // =========================================================================
  // 14. QUOTE MODAL FORM
  // =========================================================================
  form: {
    heading: 'Get A Free Quote',
    subheadline: 'Tell us about your roofing or building project.',
    successHeading: 'Quote Request Ready',
    successMessage: 'This is a frontend-only preview—no data was transmitted.',
    closeLabel: 'Close',
    submitLabel: 'Request Free Quote',
    fields: {
      nameLabel: 'Full Name *',
      namePlaceholder: 'Your name',
      nameError: 'Please enter your name.',
      phoneLabel: 'Phone Number *',
      phoneError: 'Please enter a phone number.',
      addressLabel: 'Postcode / Address *',
      addressPlaceholder: 'e.g. 2000',
      addressError: 'Please enter your postcode or address.',
      serviceLabel: 'Service Needed',
      messageLabel: 'Message',
      messagePlaceholder: 'Briefly describe the work...',
    },
  },
};
