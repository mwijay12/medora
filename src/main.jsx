import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  HeartHandshake,
  Leaf,
  Menu,
  Microscope,
  ShieldCheck,
  X,
} from 'lucide-react';
import '@fontsource-variable/manrope';
import '@fontsource/dm-serif-display/400.css';
import '@fontsource/dm-serif-display/400-italic.css';
import './styles.css';

const copy = {
  en: {
    navApproach: 'Our approach',
    navPortfolio: 'Portfolio',
    navPrinciples: 'Quality & care',
    navContact: 'Contact',
    navCta: 'Let’s talk',
    location: 'Tanzania · Dar es Salaam',
    heroEyebrow: 'A fresh point of view on healthcare',
    heroPrefix: 'Good health should feel',
    heroAccent: 'closer.',
    heroBody:
      'Medora is a Tanzania-rooted pharmaceutical brand, shaped around everyday wellbeing, clear information, and a more human experience of care.',
    heroPrimary: 'Explore our portfolio',
    heroSecondary: 'How we think',
    heroImageAlt: 'A woman scientist in a white lab coat beside a microscope in a sunlit workspace',
    imageKicker: 'PEOPLE FIRST',
    imageNote: 'Science with people in mind.',
    imageLocation: 'ROOTED IN TANZANIA',
    scrollLabel: 'Scroll to explore',
    ribbonOne: 'People before products',
    ribbonTwo: 'Care, considered',
    ribbonThree: 'Rooted in Tanzania',
    ribbonFour: 'Made for everyday life',
    portfolioIndex: '01 / OUR PORTFOLIO',
    portfolioTitle: 'A thoughtful place for everyday health.',
    portfolioIntro:
      'A considered portfolio starts with listening. We’re building around the moments, needs, and people that make up everyday life.',
    filterAll: 'All areas',
    filterCare: 'Everyday care',
    filterWellbeing: 'Wellbeing',
    filterFamily: 'Family health',
    cardOneLabel: 'EVERYDAY CARE',
    cardOneTitle: 'Everyday essentials',
    cardOneBody: 'A thoughtful foundation for life’s everyday moments.',
    cardTwoLabel: 'WELLBEING',
    cardTwoTitle: 'Wellbeing, made simple',
    cardTwoBody: 'Clear choices that fit naturally into daily routines.',
    cardThreeLabel: 'FAMILY HEALTH',
    cardThreeTitle: 'Care for every chapter',
    cardThreeBody: 'A people-first point of view, for the whole family.',
    packLabelOne: 'EVERYDAY',
    packLabelTwo: 'WELLBEING',
    packLabelThree: 'FAMILY CARE',
    discussArea: 'Ask about this area',
    portfolioFootnote:
      'Portfolio visuals are conceptual. Product names, indications, and approved details should be confirmed before launch.',
    approachIndex: '02 / HOW WE THINK',
    approachTitle: 'Care is a science. And a feeling.',
    approachBody:
      'Healthcare is personal. The choices, information, and experiences around it should feel thoughtful too. That belief is the starting point for Medora.',
    principleOneTitle: 'Clear by design',
    principleOneBody: 'Information should help people feel informed, never overwhelmed.',
    principleTwoTitle: 'People, always',
    principleTwoBody: 'Real lives and everyday needs belong at the centre of the conversation.',
    principleThreeTitle: 'Rooted here',
    principleThreeBody: 'A local point of view, with an open mind to the wider world.',
    approachPhotoAlt: 'A laboratory scientist in protective eyewear examining a sample in a research lab',
    photoTag: 'A MORE HUMAN POINT OF VIEW',
    photoCaption: 'Good care starts with good questions.',
    lensIndex: '03 / OUR POINT OF VIEW',
    lensTitle: 'For the everyday. And everything around it.',
    lensBody:
      'Wellbeing is more than a moment. It lives in routines, conversations, and the little choices people make for themselves and the people they love.',
    lensQuote: 'Health feels closer when people feel seen.',
    lensImageAlt: 'A close-up of hands holding a selection of colourful capsules and tablets',
    lensImageCaption: 'A people-first perspective',
    contactEyebrow: 'LET’S MAKE SOMETHING MEANINGFUL',
    contactTitle: 'A better kind of care starts with a conversation.',
    contactBody:
      'For partnerships, distribution conversations, or to learn more about the Medora direction, we’d love to hear from you.',
    contactCta: 'Start a conversation',
    contactHint: 'Opens your email app',
    footerLine: 'Thoughtful healthcare, closer to home.',
    footerLocation: 'Dar es Salaam, Tanzania',
    footerCopy: '© 2026 Medora. All rights reserved.',
    backToTop: 'Back to top',
    menuOpen: 'Open navigation menu',
    menuClose: 'Close navigation menu',
    languageToggle: 'Switch language to Swahili',
    languageLabel: 'Language',
  },
  sw: {
    navApproach: 'Mtazamo wetu',
    navPortfolio: 'Jalada la bidhaa',
    navPrinciples: 'Ubora na uangalifu',
    navContact: 'Mawasiliano',
    navCta: 'Tuzungumze',
    location: 'Tanzania · Dar es Salaam',
    heroEyebrow: 'Mtazamo mpya kuhusu huduma za afya',
    heroPrefix: 'Afya njema inapaswa kuwa',
    heroAccent: 'karibu zaidi.',
    heroBody:
      'Medora ni chapa ya dawa yenye mizizi Tanzania, inayojengwa kwa kuzingatia ustawi wa kila siku, taarifa zilizo wazi na huduma yenye utu zaidi.',
    heroPrimary: 'Gundua jalada letu',
    heroSecondary: 'Mtazamo wetu',
    heroImageAlt: 'Mwanasayansi akiwa na koti jeupe karibu na darubini katika sehemu yenye mwanga wa jua',
    imageKicker: 'WATU KWANZA',
    imageNote: 'Sayansi inayowajali watu.',
    imageLocation: 'YENYE MIZIZI TANZANIA',
    scrollLabel: 'Endelea kutazama',
    ribbonOne: 'Watu kabla ya bidhaa',
    ribbonTwo: 'Uangalifu wenye kufikiriwa',
    ribbonThree: 'Yenye mizizi Tanzania',
    ribbonFour: 'Kwa maisha ya kila siku',
    portfolioIndex: '01 / JALADA LETU',
    portfolioTitle: 'Afya ya kila siku, kwa mtazamo makini.',
    portfolioIntro:
      'Jalada linalozingatia mahitaji huanza kwa kusikiliza. Tunajenga kwa kuzingatia nyakati, mahitaji na watu wanaounda maisha ya kila siku.',
    filterAll: 'Maeneo yote',
    filterCare: 'Huduma za kila siku',
    filterWellbeing: 'Ustawi',
    filterFamily: 'Afya ya familia',
    cardOneLabel: 'HUDUMA ZA KILA SIKU',
    cardOneTitle: 'Mahitaji ya kila siku',
    cardOneBody: 'Msingi makini kwa nyakati za kawaida za maisha.',
    cardTwoLabel: 'USTAWI',
    cardTwoTitle: 'Ustawi ulio rahisi',
    cardTwoBody: 'Chaguo zilizo wazi zinazoendana na ratiba za kila siku.',
    cardThreeLabel: 'AFYA YA FAMILIA',
    cardThreeTitle: 'Uangalifu kwa kila hatua',
    cardThreeBody: 'Mtazamo unaoweka watu kwanza, kwa familia nzima.',
    packLabelOne: 'KILA SIKU',
    packLabelTwo: 'USTAWI',
    packLabelThree: 'HUDUMA YA FAMILIA',
    discussArea: 'Uliza kuhusu eneo hili',
    portfolioFootnote:
      'Vielelezo vya jalada ni vya dhana. Majina ya bidhaa, matumizi na taarifa zilizoidhinishwa zithibitishwe kabla ya uzinduzi.',
    approachIndex: '02 / MTINDO WETU',
    approachTitle: 'Huduma ni sayansi. Pia ni hisia.',
    approachBody:
      'Huduma za afya ni za binafsi. Chaguo, taarifa na uzoefu unaozizunguka vinapaswa pia kufikiriwa kwa makini. Huo ndio mwanzo wa Medora.',
    principleOneTitle: 'Uwazi tangu mwanzo',
    principleOneBody: 'Taarifa ziwasaidie watu kuelewa, bila kuwazidia.',
    principleTwoTitle: 'Watu, daima',
    principleTwoBody: 'Maisha halisi na mahitaji ya kila siku yawe katikati ya mazungumzo.',
    principleThreeTitle: 'Yenye mizizi hapa',
    principleThreeBody: 'Mtazamo wa hapa nyumbani, ukiwa wazi kwa ulimwengu mpana.',
    approachPhotoAlt: 'Mwanasayansi maabara akiwa na miwani ya kinga na kuchunguza sampuli',
    photoTag: 'MTAZAMO WENYE UTU ZAIDI',
    photoCaption: 'Huduma nzuri huanza na maswali mazuri.',
    lensIndex: '03 / MTAZAMO WETU',
    lensTitle: 'Kwa maisha ya kila siku. Na kila kilicho ndani yake.',
    lensBody:
      'Ustawi ni zaidi ya wakati mmoja. Unaishi kwenye mazoea, mazungumzo na chaguo ndogo ambazo watu hufanya kwa ajili yao na wapendwa wao.',
    lensQuote: 'Afya huwa karibu zaidi watu wanapohisi kuonekana.',
    lensImageAlt: 'Mikono ikiwa imeshika vidonge na kapsuli za rangi mbalimbali',
    lensImageCaption: 'Mtazamo unaoweka watu kwanza',
    contactEyebrow: 'TUJENGE KITU CHENYE MAANA',
    contactTitle: 'Huduma bora huanza kwa mazungumzo.',
    contactBody:
      'Kwa ushirikiano, mazungumzo kuhusu usambazaji au kujua zaidi kuhusu mwelekeo wa Medora, tungependa kusikia kutoka kwako.',
    contactCta: 'Anzisha mazungumzo',
    contactHint: 'Programu yako ya barua pepe itafunguka',
    footerLine: 'Huduma za afya zenye umakini, karibu zaidi.',
    footerLocation: 'Dar es Salaam, Tanzania',
    footerCopy: '© 2026 Medora. Haki zote zimehifadhiwa.',
    backToTop: 'Rudi juu',
    menuOpen: 'Fungua menyu ya urambazaji',
    menuClose: 'Funga menyu ya urambazaji',
    languageToggle: 'Badili lugha kwenda Kiingereza',
    languageLabel: 'Lugha',
  },
};

const focusAreas = [
  {
    id: 'everyday',
    theme: 'blue',
    label: 'cardOneLabel',
    title: 'cardOneTitle',
    body: 'cardOneBody',
    packLabel: 'packLabelOne',
  },
  {
    id: 'wellbeing',
    theme: 'lime',
    label: 'cardTwoLabel',
    title: 'cardTwoTitle',
    body: 'cardTwoBody',
    packLabel: 'packLabelTwo',
  },
  {
    id: 'family',
    theme: 'peach',
    label: 'cardThreeLabel',
    title: 'cardThreeTitle',
    body: 'cardThreeBody',
    packLabel: 'packLabelThree',
  },
];

const filters = [
  { id: 'all', label: 'filterAll' },
  { id: 'everyday', label: 'filterCare' },
  { id: 'wellbeing', label: 'filterWellbeing' },
  { id: 'family', label: 'filterFamily' },
];

function BrandMark({ small = false }) {
  return (
    <svg
      className={`brand-mark${small ? ' brand-mark--small' : ''}`}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="16" fill="currentColor" />
      <path
        d="M13.5 31V17.4c0-.9 1.1-1.1 1.7-.4l7.1 8.3c.8.9 2.2.9 3 0l7.1-8.3c.6-.7 1.7-.5 1.7.4V31"
        stroke="white"
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="12.8" r="2.2" fill="#DDF37B" />
    </svg>
  );
}

function Wordmark({ inverse = false }) {
  return (
    <a className={`wordmark${inverse ? ' wordmark--inverse' : ''}`} href="#top" aria-label="Medora home">
      <BrandMark />
      <span className="wordmark__text">medora</span>
    </a>
  );
}

function PackArtwork({ theme, label, index }) {
  return (
    <div className={`pack-art pack-art--${theme}`} aria-hidden="true">
      <div className="pack-art__halo" />
      <div className={`pack-art__box pack-art__box--${index}`}>
        <div className="pack-art__topline">
          <span className="pack-art__brand"><BrandMark small /> medora</span>
          <span className="pack-art__number">0{index}</span>
        </div>
        <div className="pack-art__symbol">
          {index === 1 && (
            <span className="pack-art__capsule-set">
              <i /><i /><i /><i /><i /><i />
            </span>
          )}
          {index === 2 && (
            <span className="pack-art__leaf-symbol"><Leaf size={40} strokeWidth={1.4} /></span>
          )}
          {index === 3 && (
            <span className="pack-art__family-symbol"><i /><i /><i /></span>
          )}
        </div>
        <span className="pack-art__label">{label}</span>
        <span className="pack-art__bottomline">THOUGHTFULLY CONSIDERED</span>
      </div>
      <span className="pack-art__floating-pill pack-art__floating-pill--one" />
      <span className="pack-art__floating-pill pack-art__floating-pill--two" />
      <span className="pack-art__orbit pack-art__orbit--one" />
      <span className="pack-art__orbit pack-art__orbit--two" />
    </div>
  );
}

function App() {
  const [language, setLanguage] = useState('en');
  const [activeFilter, setActiveFilter] = useState('all');
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[language];

  const visibleAreas = useMemo(
    () => focusAreas.filter((area) => activeFilter === 'all' || area.id === activeFilter),
    [activeFilter],
  );

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.classList.add('js');
  }, [language]);

  useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -28px 0px' },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [activeFilter]);

  const closeMenu = () => setMenuOpen(false);
  const toggleLanguage = () => setLanguage((current) => (current === 'en' ? 'sw' : 'en'));
  const navItems = [
    { href: '#approach', label: t.navApproach },
    { href: '#portfolio', label: t.navPortfolio },
    { href: '#principles', label: t.navPrinciples },
    { href: '#contact', label: t.navContact },
  ];

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" id="top">
        <div className="header-shell">
          <Wordmark />
          <div className="header-location"><span className="location-dot" />{t.location}</div>
          <nav className={`primary-nav${menuOpen ? ' primary-nav--open' : ''}`} aria-label="Main navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
            ))}
            <a className="nav-mobile-cta" href="#contact" onClick={closeMenu}>
              {t.navCta}<ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </nav>
          <div className="header-actions">
            <button
              className="language-switch"
              type="button"
              onClick={toggleLanguage}
              aria-label={t.languageToggle}
              title={t.languageLabel}
            >
              <span className={language === 'en' ? 'is-current' : ''}>EN</span>
              <span className="language-switch__divider">/</span>
              <span className={language === 'sw' ? 'is-current' : ''}>SW</span>
            </button>
            <a className="header-cta" href="#contact">
              <span>{t.navCta}</span><ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? t.menuClose : t.menuOpen}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-shell">
            <div className="hero-copy" data-reveal>
              <div className="eyebrow"><span className="eyebrow__line" />{t.heroEyebrow}</div>
              <h1 id="hero-title">
                {t.heroPrefix} <em>{t.heroAccent}</em>
              </h1>
              <p className="hero-description">{t.heroBody}</p>
              <div className="hero-actions">
                <a className="button button--primary" href="#portfolio">
                  {t.heroPrimary}<ArrowRight size={17} aria-hidden="true" />
                </a>
                <a className="text-link" href="#approach">
                  {t.heroSecondary}<ArrowDown size={15} aria-hidden="true" />
                </a>
              </div>
              <div className="hero-footnote">
                <div className="avatar-stack" aria-hidden="true">
                  <span><HeartHandshake size={15} /></span>
                  <span><Microscope size={14} /></span>
                  <span><Leaf size={14} /></span>
                </div>
                <span>{t.imageKicker}<i />{t.location}</span>
              </div>
            </div>

            <div className="hero-visual" data-reveal>
              <div className="hero-visual__wash" />
              <div className="hero-visual__ring hero-visual__ring--one" />
              <div className="hero-visual__ring hero-visual__ring--two" />
              <div className="hero-photo-frame">
                <img
                  className="hero-photo"
                  src="/images/hero-researcher.jpg"
                  alt={t.heroImageAlt}
                  fetchPriority="high"
                />
                <span className="hero-photo-shade" />
                <div className="hero-photo-caption">
                  <span className="hero-photo-caption__icon"><Microscope size={18} strokeWidth={1.8} /></span>
                  <div><small>{t.imageKicker}</small><strong>{t.imageNote}</strong></div>
                </div>
              </div>
              <div className="hero-stamp" aria-label={t.imageLocation}>
                <span className="hero-stamp__top">MEDORA</span>
                <span className="hero-stamp__symbol"><BrandMark small /></span>
                <span className="hero-stamp__bottom">TANZANIA</span>
              </div>
              <div className="hero-location-card">
                <span className="hero-location-card__dot" />
                <span>{t.imageLocation}</span>
              </div>
              <div className="hero-image-credit">Photo · Pexels</div>
            </div>
          </div>
          <div className="hero-bottomline">
            <span>01 — 03</span>
            <span>{t.scrollLabel}</span>
            <span className="hero-bottomline__arrow"><ArrowDown size={15} /></span>
          </div>
        </section>

        <section className="values-ribbon" aria-label="Medora principles">
          <div className="values-ribbon__inner">
            {[t.ribbonOne, t.ribbonTwo, t.ribbonThree, t.ribbonFour].map((item, index) => (
              <div className="ribbon-item" key={item}>
                <span className={`ribbon-spark ribbon-spark--${index + 1}`} aria-hidden="true">✳</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="portfolio-section section-pad" id="portfolio" aria-labelledby="portfolio-title">
          <div className="container">
            <div className="section-heading section-heading--portfolio" data-reveal>
              <div className="section-marker"><span className="marker-dot" />{t.portfolioIndex}</div>
              <div className="section-heading__main">
                <h2 id="portfolio-title">{t.portfolioTitle}</h2>
                <p>{t.portfolioIntro}</p>
              </div>
              <span className="section-heading__index">01</span>
            </div>

            <div className="portfolio-controls" role="group" aria-label={t.navPortfolio}>
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={activeFilter === filter.id}
                  className={`filter-button${activeFilter === filter.id ? ' filter-button--active' : ''}`}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  {t[filter.label]}
                  {activeFilter === filter.id && <span className="filter-button__dot" aria-hidden="true" />}
                </button>
              ))}
            </div>

            <div className="portfolio-grid" aria-live="polite">
              {visibleAreas.map((area, index) => (
                <article className={`portfolio-card portfolio-card--${area.theme}`} data-reveal key={area.id}>
                  <div className="portfolio-card__art">
                    <div className="portfolio-card__art-meta"><span>MEDORA / 0{focusAreas.indexOf(area) + 1}</span><span>CONCEPT</span></div>
                    <PackArtwork theme={area.theme} label={t[area.packLabel]} index={focusAreas.indexOf(area) + 1} />
                    <div className="portfolio-card__art-index">0{focusAreas.indexOf(area) + 1}</div>
                  </div>
                  <div className="portfolio-card__content">
                    <div>
                      <span className="portfolio-card__category">{t[area.label]}</span>
                      <h3>{t[area.title]}</h3>
                      <p>{t[area.body]}</p>
                    </div>
                    <a className="card-arrow" href="#contact" aria-label={`${t.discussArea}: ${t[area.title]}`}>
                      <ArrowUpRight size={19} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <p className="portfolio-note"><span className="portfolio-note__mark">i</span>{t.portfolioFootnote}</p>
          </div>
        </section>

        <section className="approach-section" id="approach" aria-labelledby="approach-title">
          <div className="approach-shell container">
            <div className="approach-copy" data-reveal>
              <div className="section-marker section-marker--light"><span className="marker-dot" />{t.approachIndex}</div>
              <h2 id="approach-title">{t.approachTitle}</h2>
              <p className="approach-intro">{t.approachBody}</p>
              <div className="principle-list">
                <div className="principle-item">
                  <span className="principle-item__icon"><ShieldCheck size={19} strokeWidth={1.8} /></span>
                  <div><h3>{t.principleOneTitle}</h3><p>{t.principleOneBody}</p></div>
                  <span className="principle-item__number">01</span>
                </div>
                <div className="principle-item">
                  <span className="principle-item__icon"><HeartHandshake size={19} strokeWidth={1.8} /></span>
                  <div><h3>{t.principleTwoTitle}</h3><p>{t.principleTwoBody}</p></div>
                  <span className="principle-item__number">02</span>
                </div>
                <div className="principle-item">
                  <span className="principle-item__icon"><Leaf size={19} strokeWidth={1.8} /></span>
                  <div><h3>{t.principleThreeTitle}</h3><p>{t.principleThreeBody}</p></div>
                  <span className="principle-item__number">03</span>
                </div>
              </div>
            </div>

            <div className="approach-visual" data-reveal>
              <div className="approach-visual__frame">
                <img src="/images/lab-scientist.jpg" alt={t.approachPhotoAlt} loading="lazy" />
                <div className="approach-visual__label"><span className="approach-visual__label-mark"><Check size={13} /></span>{t.photoTag}</div>
              </div>
              <div className="approach-photo-note">
                <span className="approach-photo-note__line" />
                <p>{t.photoCaption}</p>
                <span className="approach-photo-note__index">M / 02</span>
              </div>
              <div className="approach-visual__orb" aria-hidden="true">M</div>
              <span className="approach-visual__credit">Photo · Pexels</span>
            </div>
          </div>
        </section>

        <section className="lens-section section-pad" id="principles" aria-labelledby="lens-title">
          <div className="lens-shell container">
            <div className="lens-heading" data-reveal>
              <div className="section-marker"><span className="marker-dot" />{t.lensIndex}</div>
              <h2 id="lens-title">{t.lensTitle}</h2>
              <p>{t.lensBody}</p>
              <div className="lens-quote"><span className="lens-quote__mark">“</span><p>{t.lensQuote}</p></div>
            </div>
            <div className="lens-photo-wrap" data-reveal>
              <div className="lens-photo-frame">
                <img src="/images/pills-in-hand.jpg" alt={t.lensImageAlt} loading="lazy" />
              </div>
              <div className="lens-photo-caption">
                <span className="lens-photo-caption__dot" />
                <span>{t.lensImageCaption}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </div>
              <span className="lens-photo-index">M / 03</span>
              <span className="lens-orbit lens-orbit--one" aria-hidden="true" />
              <span className="lens-orbit lens-orbit--two" aria-hidden="true" />
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-shell container" data-reveal>
            <div className="contact-copy">
              <div className="contact-eyebrow"><span className="contact-eyebrow__icon"><HeartHandshake size={16} /></span>{t.contactEyebrow}</div>
              <h2 id="contact-title">{t.contactTitle}</h2>
              <p>{t.contactBody}</p>
              <a className="contact-link" href="mailto:hello@medora.co.tz?subject=Hello%20Medora">
                <span>{t.contactCta}</span><span className="contact-link__icon"><ArrowUpRight size={20} /></span>
              </a>
              <span className="contact-hint">{t.contactHint}</span>
            </div>
            <div className="contact-mark" aria-hidden="true">
              <div className="contact-mark__circle contact-mark__circle--one" />
              <div className="contact-mark__circle contact-mark__circle--two" />
              <div className="contact-mark__circle contact-mark__circle--three" />
              <div className="contact-mark__center"><BrandMark /></div>
              <span className="contact-mark__label contact-mark__label--top">CARE</span>
              <span className="contact-mark__label contact-mark__label--right">CLARITY</span>
              <span className="contact-mark__label contact-mark__label--bottom">PEOPLE</span>
              <span className="contact-mark__label contact-mark__label--left">MEDORA</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-shell container">
          <div className="footer-main">
            <div className="footer-brand-block">
              <Wordmark />
              <p>{t.footerLine}</p>
              <span className="footer-location"><span className="location-dot" />{t.footerLocation}</span>
            </div>
            <div className="footer-links">
              <span className="footer-links__label">EXPLORE</span>
              <a href="#portfolio">{t.navPortfolio}<ArrowUpRight size={13} /></a>
              <a href="#approach">{t.navApproach}<ArrowUpRight size={13} /></a>
              <a href="#contact">{t.navContact}<ArrowUpRight size={13} /></a>
            </div>
            <a className="back-to-top" href="#top"><ArrowUpRight size={17} />{t.backToTop}</a>
          </div>
          <div className="footer-bottom">
            <span>{t.footerCopy}</span>
            <span className="footer-disclaimer">Product information and claims should be verified before publication</span>
            <span className="footer-bottom__mark">M / 01</span>
          </div>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
