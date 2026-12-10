import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  HeartHandshake,
  Menu,
  Microscope,
  Minus,
  Plus,
  X,
} from 'lucide-react';
import '@fontsource-variable/manrope';
import '@fontsource/dm-serif-display/400.css';
import '@fontsource/dm-serif-display/400-italic.css';
import './styles.css';

const copy = {
  en: {
    navIdea: 'The idea',
    navPortfolio: 'The portfolio',
    navStandard: 'Our standard',
    navContact: 'Say hello',
    location: 'Dar es Salaam · Tanzania',
    issue: 'NOTES ON EVERYDAY HEALTH',
    heroKicker: 'A pharmaceutical point of view, from Tanzania',
    heroPrefix: 'Health,',
    heroAccent: 'in real life.',
    heroBody:
      'Medora looks beyond the medicine cabinet—to the people, choices, and everyday moments that make health personal.',
    heroCta: 'Read our point of view',
    heroLink: 'Explore the portfolio',
    heroImageAlt: 'A patient and clinician reviewing health information together in a clinic',
    heroImageLabel: 'PEOPLE ARE THE POINT',
    heroInsetAlt: 'A scientist working with a microscope in a bright laboratory',
    imageNote: 'The work behind the moment',
    photoCredit: 'Photography · Pexels',
    noteNo: 'FIELD NOTE / 01',
    heroStampTop: 'CARE / CLARITY',
    heroStampBottom: 'DAR ES SALAAM',
    introIndex: '01 — THE IDEA',
    introTitle: 'The medicine matters. So does everything around it.',
    introBody:
      'A label that makes sense. A question answered without judgement. A choice that fits real life. That’s where a more human experience of health begins.',
    introAside: 'MEDORA IS HERE TO MAKE THE EVERYDAY FEEL A LITTLE MORE CONSIDERED.',
    introQuote: 'Small moments. Real people. Better questions.',
    portfolioIndex: '02 — THE PORTFOLIO',
    portfolioTitle: 'A place for everyday health.',
    portfolioBody:
      'We’re shaping a focused portfolio around real routines—not a wall of products. Start with the area that matters to you.',
    rowOneLabel: '01 / EVERYDAY CARE',
    rowOneTitle: 'Everyday essentials',
    rowOneBody: 'The familiar, everyday needs people bring to a pharmacy counter.',
    rowTwoLabel: '02 / WELLBEING',
    rowTwoTitle: 'Personal wellbeing',
    rowTwoBody: 'Thoughtful options for the habits and moments that support feeling well.',
    rowThreeLabel: '03 / FAMILY HEALTH',
    rowThreeTitle: 'Care across generations',
    rowThreeBody: 'A people-first lens on the different needs families navigate together.',
    rowDetails: 'AREA OF FOCUS · NOT A PRODUCT CLAIM',
    portfolioNote: 'Portfolio artwork is illustrative. Product names, indications, and approved information must be confirmed before publication.',
    portfolioImageAlt: 'Hands holding a small selection of tablets and capsules',
    packCaption: 'A considered portfolio / 01',
    packWord: 'DAILY',
    standardIndex: '03 — OUR STANDARD',
    standardTitle: 'Science gives direction. People give it meaning.',
    standardBody:
      'Medora is being shaped around a simple set of intentions. Clear language. Respect for real lives. Careful, responsible detail.',
    valueOne: 'Make information clear',
    valueOneText: 'Useful, readable, and honest about what is known.',
    valueTwo: 'Keep people in the frame',
    valueTwoText: 'Not an audience segment—people with full, complicated lives.',
    valueThree: 'Choose care over noise',
    valueThreeText: 'A focused point of view, without promises we can’t support.',
    standardImageAlt: 'A laboratory researcher examines a sample under bright laboratory lights',
    standardImageLabel: 'THOUGHTFUL BY DESIGN',
    standardImageNote: 'Care starts with good questions.',
    finalEyebrow: 'A GOOD CONVERSATION CAN START ANYWHERE',
    finalTitle: 'Let’s make health feel closer.',
    finalBody: 'For partnerships, distribution conversations, or a first hello—write to the Medora team.',
    finalCta: 'Start a conversation',
    emailNote: 'Opens your email app',
    footerLine: 'Health, in real life.',
    footerLocation: 'Dar es Salaam, Tanzania',
    footerRights: '© 2026 Medora',
    footerDisclaimer: 'Product information and claims must be verified before publication.',
    backTop: 'Back to top',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    languageLabel: 'Switch to Swahili',
  },
  sw: {
    navIdea: 'Wazo letu',
    navPortfolio: 'Jalada la bidhaa',
    navStandard: 'Misingi yetu',
    navContact: 'Wasiliana',
    location: 'Dar es Salaam · Tanzania',
    issue: 'MAELEZO YA AFYA YA KILA SIKU',
    heroKicker: 'Mtazamo wa dawa na afya, kutoka Tanzania',
    heroPrefix: 'Afya,',
    heroAccent: 'katika maisha halisi.',
    heroBody:
      'Medora inaangalia zaidi ya kabati la dawa—inaangalia watu, chaguo na nyakati za kila siku zinazofanya afya iwe ya binafsi.',
    heroCta: 'Soma mtazamo wetu',
    heroLink: 'Gundua jalada la bidhaa',
    heroImageAlt: 'Mgonjwa na mhudumu wa afya wakipitia taarifa za afya pamoja kliniki',
    heroImageLabel: 'WATU NDIO KIINI',
    heroInsetAlt: 'Mwanasayansi akitumia darubini kwenye maabara yenye mwanga',
    imageNote: 'Kazi iliyo nyuma ya huduma',
    photoCredit: 'Picha · Pexels',
    noteNo: 'DOKEZO / 01',
    heroStampTop: 'HUDUMA / UWAZI',
    heroStampBottom: 'DAR ES SALAAM',
    introIndex: '01 — WAZO LETU',
    introTitle: 'Dawa ni muhimu. Na kila kitu kinachoizunguka pia.',
    introBody:
      'Lebo inayoeleweka. Swali linalojibiwa bila hukumu. Chaguo linalolingana na maisha halisi. Hapo ndipo uzoefu wa afya wenye utu zaidi huanza.',
    introAside: 'MEDORA INATAKA MAISHA YA KILA SIKU YAHISIWE KWA UMAKINI ZAIDI.',
    introQuote: 'Nyakati ndogo. Watu halisi. Maswali bora.',
    portfolioIndex: '02 — JALADA LA BIDHAA',
    portfolioTitle: 'Nafasi ya afya ya kila siku.',
    portfolioBody:
      'Tunaunda jalada lenye mwelekeo, linalozingatia ratiba halisi—si ukuta wa bidhaa. Anza na eneo muhimu kwako.',
    rowOneLabel: '01 / HUDUMA ZA KILA SIKU',
    rowOneTitle: 'Mahitaji ya kila siku',
    rowOneBody: 'Mahitaji ya kawaida ambayo watu huulizia kwenye kaunta ya duka la dawa.',
    rowTwoLabel: '02 / USTAWI',
    rowTwoTitle: 'Ustawi binafsi',
    rowTwoBody: 'Chaguo zinazofikiriwa kwa mazoea na nyakati zinazosaidia ustawi.',
    rowThreeLabel: '03 / AFYA YA FAMILIA',
    rowThreeTitle: 'Uangalifu kwa vizazi',
    rowThreeBody: 'Mtazamo unaoweka watu kwanza, kwa mahitaji mbalimbali ya familia.',
    rowDetails: 'ENEO LA MWELEKEO · SI DAI LA BIDHAA',
    portfolioNote: 'Vielelezo vya jalada ni vya mfano. Majina ya bidhaa, matumizi na taarifa zilizoidhinishwa zithibitishwe kabla ya kuchapishwa.',
    portfolioImageAlt: 'Mikono ikiwa imeshika vidonge na kapsuli chache',
    packCaption: 'Jalada lenye umakini / 01',
    packWord: 'KILA SIKU',
    standardIndex: '03 — MISINGI YETU',
    standardTitle: 'Sayansi hutoa mwelekeo. Watu huipa maana.',
    standardBody:
      'Medora inajengwa kwa kuzingatia nia rahisi: lugha iliyo wazi, heshima kwa maisha halisi na maelezo yanayotolewa kwa uwajibikaji.',
    valueOne: 'Fanya taarifa ziwe wazi',
    valueOneText: 'Zenye manufaa, zinazosomeka na zilizo wazi kuhusu yanayojulikana.',
    valueTwo: 'Waweke watu katikati',
    valueTwoText: 'Si kundi la walengwa tu—ni watu wenye maisha kamili na changamani.',
    valueThree: 'Chagua uangalifu, si kelele',
    valueThreeText: 'Mtazamo ulio makini, bila ahadi tusizoweza kuthibitisha.',
    standardImageAlt: 'Mtafiti wa maabara akichunguza sampuli kwenye maabara yenye mwanga',
    standardImageLabel: 'UMAKINI KATIKA MUUNDO',
    standardImageNote: 'Huduma huanza kwa maswali mazuri.',
    finalEyebrow: 'MAZUNGUMZO MAZURI YANAWEZA KUANZA POPOTE',
    finalTitle: 'Tufanye afya ihisi kuwa karibu zaidi.',
    finalBody: 'Kwa ushirikiano, mazungumzo kuhusu usambazaji au salamu ya kwanza—iandikie timu ya Medora.',
    finalCta: 'Anzisha mazungumzo',
    emailNote: 'Programu ya barua pepe itafunguka',
    footerLine: 'Afya, katika maisha halisi.',
    footerLocation: 'Dar es Salaam, Tanzania',
    footerRights: '© 2026 Medora',
    footerDisclaimer: 'Taarifa na madai ya bidhaa yathibitishwe kabla ya kuchapishwa.',
    backTop: 'Rudi juu',
    menuOpen: 'Fungua menyu',
    menuClose: 'Funga menyu',
    languageLabel: 'Badili kwenda Kiingereza',
  },
};

const focusAreas = [
  { id: 'everyday', number: '01', label: 'rowOneLabel', title: 'rowOneTitle', body: 'rowOneBody' },
  { id: 'wellbeing', number: '02', label: 'rowTwoLabel', title: 'rowTwoTitle', body: 'rowTwoBody' },
  { id: 'family', number: '03', label: 'rowThreeLabel', title: 'rowThreeTitle', body: 'rowThreeBody' },
];

function BrandMark({ small = false, inverse = false }) {
  return (
    <svg className={`brand-mark${small ? ' brand-mark--small' : ''}${inverse ? ' brand-mark--inverse' : ''}`} viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="42" height="42" rx="14" fill="currentColor" />
      <path d="M12 29V16.5c0-.85 1.05-1.15 1.6-.5l6.8 8.1c.82.96 2.31.96 3.12 0l6.88-8.1c.55-.65 1.6-.35 1.6.5V29" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="22" cy="11.5" r="2" fill="#DDF37B" />
    </svg>
  );
}

function Wordmark({ inverse = false }) {
  return (
    <a className={`wordmark${inverse ? ' wordmark--inverse' : ''}`} href="#top" aria-label="Medora home">
      <BrandMark inverse={inverse} />
      <span>medora</span>
    </a>
  );
}

function App() {
  const [language, setLanguage] = useState('en');
  const [menuOpen, setMenuOpen] = useState(false);
  const [openArea, setOpenArea] = useState('everyday');
  const t = copy[language];
  const navItems = [
    { href: '#idea', label: t.navIdea },
    { href: '#portfolio', label: t.navPortfolio },
    { href: '#standard', label: t.navStandard },
  ];

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.classList.add('js');
  }, [language]);

  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.14, rootMargin: '0px 0px -34px 0px' },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" id="top">
        <div className="masthead container">
          <Wordmark />
          <span className="masthead__edition">{t.issue}<i />{t.location}</span>
          <nav className={`site-nav${menuOpen ? ' site-nav--open' : ''}`} aria-label="Main navigation">
            {navItems.map((item) => <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>)}
            <a className="site-nav__mobile-contact" href="#contact" onClick={closeMenu}>{t.navContact}<ArrowUpRight size={14} /></a>
          </nav>
          <div className="masthead__actions">
            <button className="language-switch" type="button" onClick={() => setLanguage((current) => current === 'en' ? 'sw' : 'en')} aria-label={t.languageLabel}>
              <span className={language === 'en' ? 'is-active' : ''}>EN</span><i>/</i><span className={language === 'sw' ? 'is-active' : ''}>SW</span>
            </button>
            <a className="masthead__contact" href="#contact" aria-label={t.navContact}><ArrowUpRight size={17} /></a>
            <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-label={menuOpen ? t.menuClose : t.menuOpen} onClick={() => setMenuOpen((value) => !value)}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__topline container">
            <span><b>01</b> / 03</span>
            <span className="hero__topline-center">{t.heroKicker}</span>
            <span className="hero__topline-right">TZ <i /> 06°48′ S</span>
          </div>
          <div className="hero__layout container">
            <div className="hero__copy" data-reveal>
              <span className="hero__eyebrow"><span className="eyebrow-star">✳</span>{t.issue}</span>
              <h1 id="hero-title"><span>{t.heroPrefix}</span><em>{t.heroAccent}</em></h1>
              <p className="hero__body">{t.heroBody}</p>
              <div className="hero__actions">
                <a className="hero__button" href="#idea">{t.heroCta}<ArrowDownRight size={18} /></a>
                <a className="hero__text-link" href="#portfolio">{t.heroLink}<ArrowRight size={15} /></a>
              </div>
              <span className="hero__margin-note">{t.noteNo}</span>
            </div>

            <div className="hero__collage" data-reveal>
              <div className="hero__photo-main">
                <img src="/images/clinic-conversation.jpg" alt={t.heroImageAlt} fetchPriority="high" />
                <span className="hero__photo-number">M — 01</span>
                <span className="hero__photo-credit">{t.photoCredit}</span>
              </div>
              <figure className="hero__photo-inset">
                <img src="/images/hero-researcher.jpg" alt={t.heroInsetAlt} loading="lazy" />
                <figcaption><Microscope size={13} />{t.imageNote}</figcaption>
              </figure>
              <div className="hero__stamp" aria-hidden="true">
                <span>{t.heroStampTop}</span>
                <BrandMark small />
                <span>{t.heroStampBottom}</span>
              </div>
              <div className="hero__hand-note"><span className="hand-note__line" />{t.heroImageLabel}</div>
              <svg className="hero__scribble" viewBox="0 0 200 120" fill="none" aria-hidden="true">
                <path d="M8 98c45-52 104-87 177-64m0 0-27-20m27 20-31 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
          <div className="hero__foot container">
            <span>MEDORA / 2026</span>
            <span className="hero__foot-rule" />
            <a href="#idea">{t.introIndex}<ArrowDownRight size={14} /></a>
          </div>
        </section>

        <section className="idea-section" id="idea" aria-labelledby="idea-title">
          <div className="idea-shell container">
            <div className="chapter-label" data-reveal><span className="chapter-label__dot" />{t.introIndex}</div>
            <div className="idea-main" data-reveal>
              <h2 id="idea-title">{t.introTitle}</h2>
              <div className="idea-main__bottom">
                <p>{t.introBody}</p>
                <div className="idea-quote"><span>“</span><p>{t.introQuote}</p></div>
              </div>
            </div>
            <aside className="idea-aside" data-reveal>
              <span className="idea-aside__index">M / 01</span>
              <p>{t.introAside}</p>
              <div className="idea-aside__line" />
              <span className="idea-aside__mark">AFYA <i>·</i> CARE <i>·</i> MAISHA</span>
            </aside>
          </div>
        </section>

        <section className="portfolio-section" id="portfolio" aria-labelledby="portfolio-title">
          <div className="portfolio-shell container">
            <div className="portfolio-heading" data-reveal>
              <div className="chapter-label"><span className="chapter-label__dot" />{t.portfolioIndex}</div>
              <h2 id="portfolio-title">{t.portfolioTitle}</h2>
              <p>{t.portfolioBody}</p>
            </div>
            <div className="portfolio-spread">
              <div className="portfolio-list" role="list">
                {focusAreas.map((area) => {
                  const isOpen = openArea === area.id;
                  return (
                    <article className={`portfolio-row${isOpen ? ' portfolio-row--open' : ''}`} key={area.id} role="listitem">
                      <button className="portfolio-row__trigger" type="button" aria-expanded={isOpen} aria-controls={`area-${area.id}`} onClick={() => setOpenArea(isOpen ? '' : area.id)}>
                        <span className="portfolio-row__label">{t[area.label]}</span>
                        <span className="portfolio-row__title">{t[area.title]}</span>
                        <span className="portfolio-row__icon">{isOpen ? <Minus size={17} /> : <Plus size={17} />}</span>
                      </button>
                      <div className="portfolio-row__details" id={`area-${area.id}`} hidden={!isOpen}>
                        <p>{t[area.body]}</p>
                        <span>{t.rowDetails}</span>
                      </div>
                    </article>
                  );
                })}
                <p className="portfolio-note"><span>i</span>{t.portfolioNote}</p>
              </div>
              <div className="portfolio-art" data-reveal>
                <div className="portfolio-art__photo">
                  <img src="/images/pills-in-hand.jpg" alt={t.portfolioImageAlt} loading="lazy" />
                </div>
                <div className="portfolio-art__pack" aria-hidden="true">
                  <div className="concept-pack">
                    <div className="concept-pack__top"><BrandMark small /><span>MEDORA</span><i>M—01</i></div>
                    <div className="concept-pack__line" />
                    <div className="concept-pack__shape"><span /><span /><span /></div>
                    <strong>{t.packWord}</strong>
                    <small>CONCEPT / NO PRODUCT CLAIM</small>
                  </div>
                </div>
                <span className="portfolio-art__caption">{t.packCaption}</span>
                <span className="portfolio-art__side-index">PORTFOLIO / 01</span>
                <span className="portfolio-art__sun" aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>

        <section className="standard-section" id="standard" aria-labelledby="standard-title">
          <div className="standard-shell container">
            <div className="standard-copy" data-reveal>
              <div className="chapter-label chapter-label--light"><span className="chapter-label__dot" />{t.standardIndex}</div>
              <h2 id="standard-title">{t.standardTitle}</h2>
              <p className="standard-copy__intro">{t.standardBody}</p>
              <div className="standard-list">
                <div className="standard-item"><span>01</span><div><h3>{t.valueOne}</h3><p>{t.valueOneText}</p></div><Check size={15} /></div>
                <div className="standard-item"><span>02</span><div><h3>{t.valueTwo}</h3><p>{t.valueTwoText}</p></div><Check size={15} /></div>
                <div className="standard-item"><span>03</span><div><h3>{t.valueThree}</h3><p>{t.valueThreeText}</p></div><Check size={15} /></div>
              </div>
            </div>
            <div className="standard-visual" data-reveal>
              <div className="standard-visual__photo">
                <img src="/images/lab-scientist.jpg" alt={t.standardImageAlt} loading="lazy" />
                <span className="standard-visual__shade" />
                <span className="standard-visual__label"><span />{t.standardImageLabel}</span>
              </div>
              <div className="standard-visual__caption"><span className="standard-visual__caption-mark">M</span><p>{t.standardImageNote}</p><span className="standard-visual__credit">{t.photoCredit}</span></div>
              <span className="standard-visual__index">M / 03</span>
              <div className="standard-visual__annotation" aria-hidden="true">01<br />→</div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-shell container" data-reveal>
            <div className="contact-topline"><span><HeartHandshake size={15} />{t.finalEyebrow}</span><span>04 / END NOTE</span></div>
            <h2 id="contact-title">{t.finalTitle}</h2>
            <div className="contact-bottom">
              <p>{t.finalBody}</p>
              <div className="contact-action-wrap">
                <a className="contact-link" href="mailto:hello@medora.co.tz?subject=Hello%20Medora"><span>{t.finalCta}</span><ArrowUpRight size={20} /></a>
                <small>{t.emailNote}</small>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-shell container">
          <div className="footer-main">
            <div className="footer-brand"><Wordmark inverse /><p>{t.footerLine}</p></div>
            <div className="footer-location"><span className="footer-location__dot" />{t.footerLocation}</div>
            <a className="footer-back" href="#top"><ArrowUpRight size={15} />{t.backTop}</a>
          </div>
          <div className="footer-bottom"><span>{t.footerRights}</span><span>{t.footerDisclaimer}</span><span>MEDORA / TZ</span></div>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
