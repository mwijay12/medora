import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  Heart,
  MapPin,
  Menu,
  ShieldCheck,
  Sparkles,
  UsersRound,
  X,
} from 'lucide-react';
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '@fontsource-variable/manrope';
import '@fontsource/dm-serif-display/400.css';
import '@fontsource/dm-serif-display/400-italic.css';
import './styles.css';

gsap.registerPlugin(ScrollTrigger);

const copy = {
  en: {
    brandHome: 'Medora home',
    navHome: 'Home',
    navStory: 'Our story',
    navFocus: 'Focus areas',
    navStandards: 'Our standard',
    navContact: 'Contact',
    navLabel: 'Main navigation',
    navCta: 'Let’s talk',
    openMenu: 'Open navigation',
    closeMenu: 'Close navigation',
    languageControl: 'Choose language',
    switchToSwahili: 'Switch language to Swahili',
    switchToEnglish: 'Badili lugha iwe Kiingereza',
    topLabel: 'A field guide to everyday health',
    location: 'Dar es Salaam · Tanzania',
    locationShort: 'Tanzania / 06°48′ S',
    guideLabel: 'FIELD GUIDE',
    skip: 'Skip to content',
    footerLine: 'Health, beyond the label.',
    footerContact: 'Start a conversation',
    footerRights: '© 2026 Medora',
    footerNote: 'Illustrative concept. Confirm all product, regulatory, and contact information before launch.',
    backTop: 'Back to the top',
    notFoundTitle: 'This page went off the map.',
    notFoundBody: 'The page you are looking for is not here. Let’s get you back to the field guide.',
    notFoundCta: 'Return home',
    home: {
      kicker: 'TANZANIA-ROOTED HEALTHCARE · FIELD NOTE 01',
      titleA: 'Health,',
      titleB: 'beyond the label.',
      body: 'The story of health does not stop at a product. It lives in the questions, routines, and people around it. Medora is being shaped from that point of view.',
      primary: 'Explore our point of view',
      secondary: 'Meet Medora',
      imageAlt: 'A clinician and patient talking together in a bright clinic hallway',
      imageTag: 'PEOPLE, NOT PROMISES',
      imageCaption: 'A conversation is part of care.',
      captionIndex: 'FIELD NOTE / 01',
      imageCredit: 'PHOTOGRAPHY · PEXELS',
      imageStamp: 'DAR ES SALAAM',
      artPhotoNote: 'MEDORA / STUDY 01',
      coverLabel: 'FIELD GUIDE / NO. 01',
      scrollLabel: 'SCROLL TO EXPLORE',
      ticker: ['Care without noise', 'Health in context', 'People before products', 'Made for real life'],
      manifestoLabel: 'THE POINT OF VIEW',
      manifestoTitleA: 'Start with',
      manifestoTitleB: 'the person.',
      manifestoBody: 'Health is personal before it is clinical. The details around a medicine—how it is understood, where it fits, who can ask—shape an everyday experience.',
      manifestoAside: 'A more human point of view begins with better questions, not bigger promises.',
      focusLabel: 'A MORE FOCUSED PORTFOLIO',
      focusTitle: 'Everyday health, seen in context.',
      focusBody: 'Three areas of focus. One belief: healthcare should make sense in the rhythm of real life.',
      focusCta: 'See the focus areas',
      conceptLabel: 'CONCEPT STUDY / NOT A PRODUCT',
      conceptWord: 'EVERYDAY',
      conceptAlt: 'Hands holding a small selection of tablets and capsules',
      standardLabel: 'HOW WE SHOW UP',
      standardTitle: 'Clarity is a kind of care.',
      standardBody: 'A useful point of view should be easy to understand, honest about its limits, and grounded in respect for people.',
      standardCta: 'Read our standard',
      values: [
        { title: 'Say what we mean', body: 'Clear language, without a wall of fine print.' },
        { title: 'Keep people in frame', body: 'Real lives are more interesting than audience segments.' },
        { title: 'Choose care over noise', body: 'Thoughtful detail, never unsupported promises.' },
      ],
      contactEyebrow: 'A GOOD CONVERSATION CAN START ANYWHERE',
      contactTitle: 'Have a question? Start there.',
      contactCta: 'Get in touch',
    },
    story: {
      eyebrow: 'THE MEDORA POINT OF VIEW',
      titleA: 'A thoughtful',
      titleB: 'point of view.',
      body: 'We believe the experience of health is shaped by much more than a moment in a clinic. It is built into the everyday—in language, in trust, and in the choices people can understand.',
      imageAlt: 'A clinician and patient sharing a calm conversation in a clinic',
      imageNote: 'PEOPLE ARE THE POINT',
      beliefLabel: 'WHY WE START HERE',
      beliefTitle: 'Health is lived, not just prescribed.',
      beliefBody: 'The medicine matters. So does the explanation, the question someone is comfortable asking, and the context they take home. Medora exists to keep that whole picture in view.',
      marker: 'NOTE TO SELF / 01',
      principlesLabel: 'THREE THINGS WE KEEP CLOSE',
      principles: [
        { title: 'Start with people', body: 'Listen to the needs and routines that make health personal.' },
        { title: 'Make the complex clearer', body: 'Good information should invite understanding, not make people work for it.' },
        { title: 'Be responsible with trust', body: 'Say only what can be supported. Leave room for better questions.' },
      ],
      localLabel: 'ROOTED IN TANZANIA',
      localTitle: 'A local point of view. An open horizon.',
      localBody: 'Medora is shaped in Dar es Salaam, with a perspective that starts close to home and stays curious about the wider world. This is a direction, not a claim of scale or history.',
      localImageAlt: 'A researcher working carefully with a microscope in a bright laboratory',
      localNote: 'FIELD NOTE / DAR ES SALAAM',
      cta: 'Explore our focus areas',
    },
    focus: {
      eyebrow: 'THE PORTFOLIO, IN PROGRESS',
      titleA: 'Health in',
      titleB: 'real routines.',
      body: 'A considered map of everyday health—not a catalogue of unverified products. These focus areas describe where Medora’s point of view begins.',
      imageAlt: 'Hands holding a small selection of tablets and capsules',
      imageNote: 'ILLUSTRATIVE PHOTOGRAPHY',
      disclaimerTitle: 'A direction, not a product claim.',
      disclaimerStamp: 'IMPORTANT / 01',
      disclaimerBody: 'The names and descriptions below are conceptual areas of focus. They do not represent approved products, indications, or medical advice. Confirm the actual portfolio and regulatory information before publication.',
      mapTitleA: 'Areas of',
      mapTitleB: 'attention.',
      mapNote: 'These are lenses for a responsible portfolio—not product descriptions.',
      areas: [
        { number: '01', title: 'Everyday care', tag: 'THE EVERYDAY', body: 'The familiar questions and small routines people bring to a pharmacy counter—met with clear, responsible information.' },
        { number: '02', title: 'Personal wellbeing', tag: 'THE PERSONAL', body: 'A thoughtful look at the habits, choices, and moments that shape how people feel from day to day.' },
        { number: '03', title: 'Care across generations', tag: 'THE SHARED', body: 'A people-first lens on the different needs families navigate together, without one-size-fits-all assumptions.' },
      ],
      conceptLabel: 'MEDORA / STUDY 01',
      conceptWord: 'DAILY',
      conceptFoot: 'CONCEPT ART · NOT FOR SALE',
      closing: 'A focused portfolio should make the next question easier to ask.',
      cta: 'How we think about care',
    },
    standards: {
      eyebrow: 'THE WAY WE WORK',
      titleA: 'Clarity is',
      titleB: 'part of care.',
      body: 'Good intentions are not enough. The words, choices, and details around healthcare should show respect for the people who rely on them.',
      imageAlt: 'A laboratory researcher carefully examining a sample',
      imageNote: 'THOUGHTFUL BY DESIGN',
      introLabel: 'OUR STANDARD, IN PRACTICE',
      introTitle: 'Trust is built in the details.',
      introBody: 'These are the principles Medora aims to bring to every conversation and every piece of information. They are a direction to uphold—not proof of a product outcome.',
      values: [
        { number: '01', title: 'Be clear', body: 'Use direct language. Explain what is known, and make the important details easy to find.', icon: 'clear' },
        { number: '02', title: 'Be considerate', body: 'Respect the time, questions, and lived experience people bring to their health.', icon: 'people' },
        { number: '03', title: 'Be accountable', body: 'Verify information, avoid overstatement, and make room to correct what needs improving.', icon: 'accountable' },
      ],
      noteLabel: 'A NOTE ON RESPONSIBILITY',
      noteBody: 'Any product names, indications, claims, or regulatory details must be checked against approved information before appearing publicly.',
      cta: 'Read our story',
    },
    contact: {
      eyebrow: 'A CONVERSATION, NOT A FORM',
      titleA: 'Start with',
      titleB: 'a good question.',
      body: 'Partnership idea, distribution conversation, or simply a first hello? We would be glad to hear what is on your mind.',
      emailLabel: 'WRITE TO MEDORA',
      emailCta: 'Email the Medora team',
      emailNote: 'Please confirm this inbox is monitored before public launch.',
      placeLabel: 'BASED IN',
      place: 'Dar es Salaam, Tanzania',
      coord: '06°48′ S / 39°17′ E',
      mapNote: 'A local point of view, with room to grow.',
      nextLabel: 'WHAT HAPPENS NEXT',
      nextBody: 'Your email app will open with a new message. There is no web form and no information is submitted to this site.',
      storyCta: 'Get to know Medora',
    },
  },
  sw: {
    brandHome: 'Ukurasa wa mwanzo wa Medora',
    navHome: 'Mwanzo',
    navStory: 'Kuhusu Medora',
    navFocus: 'Maeneo ya afya',
    navStandards: 'Misingi yetu',
    navContact: 'Mawasiliano',
    navLabel: 'Menyu kuu',
    navCta: 'Tuzungumze',
    openMenu: 'Fungua menyu ya urambazaji',
    closeMenu: 'Funga menyu ya urambazaji',
    languageControl: 'Chagua lugha',
    switchToSwahili: 'Badili lugha kwenda Kiswahili',
    switchToEnglish: 'Badili lugha iwe Kiingereza',
    topLabel: 'Mwongozo wa afya ya kila siku',
    location: 'Dar es Salaam · Tanzania',
    locationShort: 'Tanzania / 06°48′ S',
    guideLabel: 'MWONGOZO',
    skip: 'Ruka hadi kwenye maudhui',
    footerLine: 'Afya, zaidi ya lebo.',
    footerContact: 'Anzisha mazungumzo',
    footerRights: '© 2026 Medora',
    footerNote: 'Ni wazo la mfano. Thibitisha taarifa za bidhaa, udhibiti na mawasiliano kabla ya uzinduzi.',
    backTop: 'Rudi juu',
    notFoundTitle: 'Ukurasa huu haupo kwenye ramani.',
    notFoundBody: 'Ukurasa unaoutafuta haupatikani. Turudi kwenye mwongozo wa afya ya kila siku.',
    notFoundCta: 'Rudi mwanzo',
    home: {
      kicker: 'MTAZAMO WA AFYA KUTOKA TANZANIA · DOKEZO 01',
      titleA: 'Afya,',
      titleB: 'zaidi ya lebo.',
      body: 'Hadithi ya afya haiishii kwenye bidhaa. Ipo kwenye maswali, ratiba na watu wanaoizunguka. Medora inajengwa kutokana na mtazamo huo.',
      primary: 'Gundua mtazamo wetu',
      secondary: 'Kuhusu Medora',
      imageAlt: 'Mhudumu wa afya na mgonjwa wakizungumza kliniki',
      imageTag: 'WATU, SI AHADI',
      imageCaption: 'Mazungumzo pia ni sehemu ya huduma.',
      captionIndex: 'DOKEZO / 01',
      imageCredit: 'PICHA · PEXELS',
      imageStamp: 'DAR ES SALAAM',
      artPhotoNote: 'MEDORA / MFANO 01',
      coverLabel: 'MWONGOZO / 01',
      scrollLabel: 'SONGA CHINI UTAZAME',
      ticker: ['Huduma bila kelele', 'Afya katika muktadha', 'Watu kabla ya bidhaa', 'Maisha halisi kwanza'],
      manifestoLabel: 'MTAZAMO WETU',
      manifestoTitleA: 'Anza na',
      manifestoTitleB: 'mtu.',
      manifestoBody: 'Afya ni ya binafsi kabla haijawa ya kitabibu. Maelezo yanayozunguka dawa—jinsi inavyoeleweka, nafasi yake na anayeweza kuuliza—huunda uzoefu wa kila siku.',
      manifestoAside: 'Mtazamo wenye utu huanza kwa maswali bora, si ahadi kubwa.',
      focusLabel: 'JALADA LENYE MWELEKEO',
      focusTitle: 'Afya ya kila siku, katika muktadha.',
      focusBody: 'Maeneo matatu ya mwelekeo. Imani moja: huduma ya afya ieleweke ndani ya maisha halisi.',
      focusCta: 'Tazama maeneo ya mwelekeo',
      conceptLabel: 'MFANO WA WAZO / SI BIDHAA',
      conceptWord: 'KILA SIKU',
      conceptAlt: 'Mikono ikiwa imeshika vidonge na kapsuli chache',
      standardLabel: 'NAMNA TUNAVYOJALI',
      standardTitle: 'Uwazi ni sehemu ya huduma.',
      standardBody: 'Mtazamo wenye manufaa uwe rahisi kuelewa, uwe mkweli kuhusu mipaka yake na uheshimu watu.',
      standardCta: 'Soma misingi yetu',
      values: [
        { title: 'Sema kwa uwazi', body: 'Lugha iliyo wazi, bila kuficha jambo kwenye maandishi madogo.' },
        { title: 'Waweke watu katikati', body: 'Maisha halisi yana maana zaidi ya makundi ya walengwa.' },
        { title: 'Chagua uangalifu, si kelele', body: 'Maelezo yenye umakini, bila ahadi zisizothibitishwa.' },
      ],
      contactEyebrow: 'MAZUNGUMZO MAZURI YANAWEZA KUANZA POPOTE',
      contactTitle: 'Una swali? Anza hapo.',
      contactCta: 'Wasiliana nasi',
    },
    story: {
      eyebrow: 'MTAZAMO WA MEDORA',
      titleA: 'Mtazamo',
      titleB: 'wenye umakini.',
      body: 'Tunaamini uzoefu wa afya haujengwi kliniki pekee. Unajumuishwa katika maisha ya kila siku—kwenye lugha, uaminifu na chaguo ambazo watu wanaweza kuelewa.',
      imageAlt: 'Mhudumu wa afya na mgonjwa wakizungumza kwa utulivu kliniki',
      imageNote: 'WATU NDIO KIINI',
      beliefLabel: 'TUNAANZIA HAPA',
      beliefTitle: 'Afya huishi, si kuandikiwa tu.',
      beliefBody: 'Dawa ni muhimu. Maelezo yake pia ni muhimu, pamoja na swali ambalo mtu anaweza kuuliza kwa uhuru na mazingira anayoondoka nayo. Medora inaangalia picha nzima.',
      marker: 'DOKEZO / 01',
      principlesLabel: 'MAMBO MATATU TUNAYOYAPA UZITO',
      principles: [
        { title: 'Anza na watu', body: 'Sikiliza mahitaji na ratiba zinazofanya afya iwe ya binafsi.' },
        { title: 'Fanya yaliyo changamani yaeleweke', body: 'Taarifa bora husaidia kuelewa badala ya kumchosha mtu.' },
        { title: 'Tumia uaminifu kwa uwajibikaji', body: 'Sema yanayoweza kuthibitishwa pekee. Toa nafasi kwa maswali bora.' },
      ],
      localLabel: 'MIZIZI TANZANIA',
      localTitle: 'Mtazamo wa nyumbani. Upeo ulio wazi.',
      localBody: 'Medora inajengwa Dar es Salaam, kwa mtazamo unaoanzia karibu na nyumbani na unaotaka kujifunza zaidi kuhusu dunia. Huu ni mwelekeo, si dai la historia au ukubwa.',
      localImageAlt: 'Mtafiti akitumia darubini kwa umakini kwenye maabara yenye mwanga',
      localNote: 'DOKEZO / DAR ES SALAAM',
      cta: 'Gundua maeneo ya afya',
    },
    focus: {
      eyebrow: 'JALADA LINALOENDELEA KUJENGWA',
      titleA: 'Afya ndani',
      titleB: 'ya ratiba halisi.',
      body: 'Ramani yenye umakini ya afya ya kila siku—si orodha ya bidhaa ambazo hazijathibitishwa. Maeneo haya yanaonyesha mahali mtazamo wa Medora unapoanzia.',
      imageAlt: 'Mikono ikiwa imeshika vidonge na kapsuli chache',
      imageNote: 'PICHA YA MFANO',
      disclaimerTitle: 'Ni mwelekeo, si dai la bidhaa.',
      disclaimerStamp: 'MUHIMU / 01',
      disclaimerBody: 'Majina na maelezo hapa ni maeneo ya mfano. Haviwakilishi bidhaa, matumizi yaliyoidhinishwa wala ushauri wa kitabibu. Thibitisha jalada halisi na taarifa za udhibiti kabla ya kuchapisha.',
      mapTitleA: 'Maeneo ya',
      mapTitleB: 'kuyapa uzito.',
      mapNote: 'Haya ni maeneo ya kuzingatia wakati wa kuunda jalada lenye uwajibikaji—si maelezo ya bidhaa.',
      areas: [
        { number: '01', title: 'Huduma za kila siku', tag: 'YA KILA SIKU', body: 'Maswali ya kawaida na ratiba ndogo ambazo watu huleta kaunta ya duka la dawa—yakijibiwa kwa uwazi na uwajibikaji.' },
        { number: '02', title: 'Ustawi binafsi', tag: 'YA BINAFSI', body: 'Mtazamo wa makini kuhusu mazoea, chaguo na nyakati zinazounda jinsi watu wanavyojisikia kila siku.' },
        { number: '03', title: 'Huduma kwa vizazi', tag: 'YA PAMOJA', body: 'Mtazamo unaoweka watu kwanza kuhusu mahitaji tofauti ambayo familia hupitia, bila kudhani kuwa wote wanafanana.' },
      ],
      conceptLabel: 'MEDORA / MFANO 01',
      conceptWord: 'KILA SIKU',
      conceptFoot: 'SANAA YA MFANO · SI YA KUUZA',
      closing: 'Jalada lenye mwelekeo hufanya swali linalofuata liwe rahisi kuuliza.',
      cta: 'Mtazamo wetu kuhusu huduma',
    },
    standards: {
      eyebrow: 'NAMNA TUNAVYOFANYA KAZI',
      titleA: 'Uwazi ni',
      titleB: 'sehemu ya huduma.',
      body: 'Nia nzuri pekee haitoshi. Maneno, chaguo na maelezo ya huduma za afya yanapaswa kuonyesha heshima kwa watu wanaoyategemea.',
      imageAlt: 'Mtafiti wa maabara akichunguza sampuli kwa umakini',
      imageNote: 'UMAKINI KATIKA MUUNDO',
      introLabel: 'MISINGI YETU KATIKA VITENDO',
      introTitle: 'Uaminifu hujengwa kwenye maelezo.',
      introBody: 'Hii ndiyo misingi ambayo Medora inalenga kuleta katika kila mazungumzo na taarifa. Ni mwelekeo wa kuufuata—si uthibitisho wa matokeo ya bidhaa.',
      values: [
        { number: '01', title: 'Kuwa wazi', body: 'Tumia lugha ya moja kwa moja. Eleza yanayojulikana na weka maelezo muhimu yaonekane.', icon: 'clear' },
        { number: '02', title: 'Kuwa na uangalifu', body: 'Heshimu muda, maswali na uzoefu wa maisha ambao watu huleta kuhusu afya yao.', icon: 'people' },
        { number: '03', title: 'Uwajibikaji', body: 'Thibitisha taarifa, epuka kutia chumvi na rekebisha pale panapohitajika.', icon: 'accountable' },
      ],
      noteLabel: 'DOKEZO KUHUSU UWAJIBIKAJI',
      noteBody: 'Majina ya bidhaa, matumizi, madai au maelezo ya udhibiti lazima yakaguliwe dhidi ya taarifa zilizoidhinishwa kabla ya kuonekana hadharani.',
      cta: 'Soma kuhusu Medora',
    },
    contact: {
      eyebrow: 'MAZUNGUMZO, SI FOMU',
      titleA: 'Anza kwa',
      titleB: 'swali zuri.',
      body: 'Wazo la ushirikiano, mazungumzo ya usambazaji au salamu ya kwanza tu? Tungependa kusikia unachofikiria.',
      emailLabel: 'IANDIKIE MEDORA',
      emailCta: 'Tuma barua pepe kwa Medora',
      emailNote: 'Thibitisha kuwa anwani hii inafuatiliwa kabla ya uzinduzi wa umma.',
      placeLabel: 'TULIPO',
      place: 'Dar es Salaam, Tanzania',
      coord: '06°48′ S / 39°17′ E',
      mapNote: 'Mtazamo wa nyumbani, wenye nafasi ya kukua.',
      nextLabel: 'KITAKACHOFUATA',
      nextBody: 'Programu yako ya barua pepe itafunguka na ujumbe mpya. Hakuna fomu ya tovuti wala taarifa inayotumwa hapa.',
      storyCta: 'Fahamu Medora',
    },
  },
};

const focusIcons = [Heart, Sparkles, UsersRound];

function BrandMark({ inverse = false, className = '' }) {
  return (
    <svg className={`brand-mark${inverse ? ' brand-mark--inverse' : ''} ${className}`} viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="42" height="42" rx="14" fill="currentColor" />
      <path d="M11.5 30V15.7c0-.86 1.08-1.18 1.54-.45l7.1 10.05a2.26 2.26 0 0 0 3.72 0l7.1-10.05c.46-.73 1.54-.4 1.54.45V30" stroke="white" strokeWidth="2.65" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="22" cy="10.7" r="2" fill="#DFF27E" />
    </svg>
  );
}

function Wordmark({ t, inverse = false }) {
  return (
    <Link className={`wordmark${inverse ? ' wordmark--inverse' : ''}`} to="/" aria-label={t.brandHome}>
      <BrandMark inverse={inverse} />
      <span>medora</span>
    </Link>
  );
}

function ActionLink({ to, children, variant = 'dark', className = '' }) {
  return (
    <Link className={`action-link action-link--${variant} ${className}`} to={to}>
      <span>{children}</span>
      <span className="action-link__icon" aria-hidden="true"><ArrowUpRight size={17} /></span>
    </Link>
  );
}

function SectionLabel({ children, light = false, number }) {
  return (
    <div className={`section-label${light ? ' section-label--light' : ''}`}>
      <span className="section-label__mark" aria-hidden="true">✳</span>
      {number && <span className="section-label__number">{number}</span>}
      <span>{children}</span>
    </div>
  );
}

function Header({ t, language, onLanguageChange }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const navRef = useRef(null);
  const location = useLocation();
  const navItems = [
    { to: '/', label: t.navHome, end: true },
    { to: '/story', label: t.navStory },
    { to: '/focus', label: t.navFocus },
    { to: '/standards', label: t.navStandards },
  ];

  useEffect(() => setMenuOpen(false), [location.pathname]);

  useLayoutEffect(() => {
    if (!menuOpen || !navRef.current || window.innerWidth > 850 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const links = navRef.current.querySelectorAll('.primary-nav__link, .primary-nav__mobile-cta');
    const context = gsap.context(() => {
      gsap.fromTo(links, { autoAlpha: 0, y: -9 }, { autoAlpha: 1, y: 0, duration: 0.34, ease: 'power3.out', stagger: 0.06, clearProps: 'opacity,transform' });
    }, navRef);
    return () => context.revert();
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <div className="top-strip" id="top">
        <div className="container top-strip__inner">
          <span><span className="top-strip__spark">✳</span>{t.topLabel}</span>
          <span>{t.location}<i aria-hidden="true" /></span>
        </div>
      </div>
      <header className="site-header">
        <div className="container site-header__inner">
          <Wordmark t={t} />
          <nav id="primary-navigation" ref={navRef} className={`primary-nav${menuOpen ? ' primary-nav--open' : ''}`} aria-label={t.navLabel}>
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} onClick={() => setMenuOpen(false)} className={({ isActive }) => `primary-nav__link${isActive ? ' is-current' : ''}`}>
                {item.label}
              </NavLink>
            ))}
            <Link className="primary-nav__mobile-cta" to="/contact" onClick={() => setMenuOpen(false)}>{t.navCta}<ArrowUpRight size={16} /></Link>
          </nav>
          <div className="header-actions">
            <div className="language-control" role="group" aria-label={t.languageControl}>
              <button type="button" aria-label={language === 'en' ? 'English' : t.switchToEnglish} aria-pressed={language === 'en'} onClick={() => onLanguageChange('en')}>EN</button>
              <span aria-hidden="true">/</span>
              <button type="button" aria-label={language === 'sw' ? 'Kiswahili' : t.switchToSwahili} aria-pressed={language === 'sw'} onClick={() => onLanguageChange('sw')}>SW</button>
            </div>
            <Link className="header-cta" to="/contact"><span>{t.navCta}</span><ArrowUpRight size={15} /></Link>
            <button ref={menuButtonRef} className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? t.closeMenu : t.openMenu} onClick={() => setMenuOpen((open) => !open)}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

function Preloader({ onComplete }) {
  const loaderRef = useRef(null);

  useLayoutEffect(() => {
    if (!loaderRef.current) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const context = gsap.context(() => {
      const timeline = gsap.timeline({ onComplete });
      timeline
        .fromTo('.loader__brand', { autoAlpha: 0, y: 15 }, { autoAlpha: 1, y: 0, duration: 0.36, ease: 'power2.out' })
        .fromTo('.loader__coordinates', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.28 }, '-=0.1')
        .fromTo('.loader__progress > span', { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: 'power2.inOut' }, 0.2)
        .fromTo('.loader__orbit', { scale: 0.86, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.4, ease: 'power3.out' }, 0.15)
        .to(loaderRef.current, { yPercent: -105, duration: 0.46, ease: 'power4.inOut' }, '+=0.08');
    }, loaderRef);
    return () => {
      context.revert();
      document.body.style.overflow = previousOverflow;
    };
  }, [onComplete]);

  return (
    <div className="preloader" ref={loaderRef} role="status" aria-live="polite" aria-label="Opening the Medora field guide">
      <div className="preloader__grain" aria-hidden="true" />
      <div className="preloader__orbit" aria-hidden="true"><span /><span /><BrandMark inverse /></div>
      <div className="container preloader__content">
        <div className="loader__brand">
          <BrandMark inverse />
          <div><strong>medora</strong><span>THE FIELD GUIDE</span></div>
        </div>
        <div className="loader__coordinates"><span>06°48′ S</span><i /> <span>DAR ES SALAAM · TZ</span></div>
        <div className="loader__progress" aria-hidden="true"><span /></div>
        <div className="loader__foot"><span>HEALTH, IN THE EVERYDAY</span><span>01 — 05</span></div>
      </div>
    </div>
  );
}

function ScrollProgress({ enabled }) {
  const progressRef = useRef(null);
  useLayoutEffect(() => {
    if (!enabled || !progressRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const bar = progressRef.current;
    gsap.set(bar, { scaleX: 0, transformOrigin: 'left center' });
    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => gsap.set(bar, { scaleX: self.progress }),
    });
    return () => trigger.kill();
  }, [enabled]);

  return <div className="scroll-progress" aria-hidden="true"><span ref={progressRef} /></div>;
}

function EditorialPhoto({ src, alt, note, className = '', priority = false, parallax = false }) {
  return (
    <figure className={`editorial-photo ${className}`}>
      <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} data-parallax={parallax ? '' : undefined} />
      {note && <figcaption><span className="editorial-photo__dot" />{note}</figcaption>}
    </figure>
  );
}

function HomePage({ t }) {
  const ticker = [...t.home.ticker, ...t.home.ticker];
  const visualRef = useRef(null);

  useLayoutEffect(() => {
    const visual = visualRef.current;
    if (!visual || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(pointer: fine)').matches) return undefined;
    const photo = visual.querySelector('.home-hero__image');
    const stamp = visual.querySelector('.home-hero__note');
    if (!photo || !stamp) return undefined;

    const movePhotoX = gsap.quickTo(photo, 'x', { duration: 0.65, ease: 'power3.out' });
    const movePhotoY = gsap.quickTo(photo, 'y', { duration: 0.65, ease: 'power3.out' });
    const moveStampX = gsap.quickTo(stamp, 'x', { duration: 0.8, ease: 'power3.out' });
    const moveStampY = gsap.quickTo(stamp, 'y', { duration: 0.8, ease: 'power3.out' });
    const handleMove = (event) => {
      const bounds = visual.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      movePhotoX(x * 9);
      movePhotoY(y * 9);
      moveStampX(x * -13);
      moveStampY(y * -13);
    };
    const reset = () => {
      movePhotoX(0);
      movePhotoY(0);
      moveStampX(0);
      moveStampY(0);
    };
    visual.addEventListener('pointermove', handleMove);
    visual.addEventListener('pointerleave', reset);
    return () => {
      visual.removeEventListener('pointermove', handleMove);
      visual.removeEventListener('pointerleave', reset);
      gsap.killTweensOf([photo, stamp]);
      gsap.set([photo, stamp], { clearProps: 'x,y' });
    };
  }, []);

  return (
    <div className="route-page route-page--home">
      <section className="home-hero" aria-labelledby="page-title">
        <div className="container home-hero__meta">
          <span><b>01</b> / 05</span>
          <span>{t.home.kicker}</span>
          <span>{t.locationShort}</span>
        </div>
        <div className="container home-hero__layout">
          <div className="home-hero__copy">
            <SectionLabel number="01">{t.home.kicker}</SectionLabel>
            <h1 id="page-title" tabIndex="-1" data-hero-reveal><span>{t.home.titleA}</span>{' '}<em>{t.home.titleB}</em></h1>
            <p className="home-hero__body" data-hero-reveal>{t.home.body}</p>
            <div className="home-hero__actions" data-hero-reveal>
              <ActionLink to="/focus" variant="blue">{t.home.primary}</ActionLink>
              <Link className="quiet-link" to="/story">{t.home.secondary}<ArrowRight size={15} /></Link>
            </div>
            <span className="home-hero__side-note" aria-hidden="true">MEDORA / FIELD GUIDE</span>
          </div>
          <div className="home-hero__visual" ref={visualRef} data-hero-reveal>
            <div className="hero-orbit hero-orbit--outer" aria-hidden="true" />
            <div className="hero-orbit hero-orbit--inner" aria-hidden="true" />
            <figure className="home-hero__image">
              <img src="/images/clinic-conversation.jpg" alt={t.home.imageAlt} fetchPriority="high" />
              <div className="home-hero__image-overlay" />
              <span className="home-hero__image-tag">{t.home.imageTag}</span>
              <span className="home-hero__image-credit">{t.home.imageCredit}</span>
            </figure>
            <div className="home-hero__note home-hero__note--lime"><span>✳</span>{t.home.imageStamp}</div>
            <div className="home-hero__caption"><BrandMark /><div><strong>{t.home.imageCaption}</strong><span>{t.home.captionIndex}</span></div><ArrowUpRight size={17} /></div>
            <span className="home-hero__annotation" aria-hidden="true">06°48′ S <i>—</i> 39°17′ E</span>
            <svg className="home-hero__scribble" viewBox="0 0 150 96" fill="none" aria-hidden="true"><path d="M7 77C44 30 83 10 138 18m0 0-22-12m22 12-18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </div>
        <div className="container home-hero__foot"><span>{t.home.coverLabel}</span><span /><a href="#the-point-of-view">{t.home.scrollLabel}<ArrowDownRight size={15} /></a></div>
      </section>

      <div className="ticker" aria-label={t.home.ticker.join(' · ')}>
        <div className="ticker__track" aria-hidden="true">{ticker.map((item, index) => <span key={`${item}-${index}`}>{item}<i>✳</i></span>)}</div>
      </div>

      <section className="manifesto-section" id="the-point-of-view" aria-labelledby="manifesto-title">
        <div className="container manifesto-section__grid">
          <div className="manifesto-section__label" data-reveal><SectionLabel light number="02">{t.home.manifestoLabel}</SectionLabel><span className="manifesto-section__index">M / 01</span></div>
          <div className="manifesto-section__main" data-reveal>
            <h2 id="manifesto-title">{t.home.manifestoTitleA}<br /><em>{t.home.manifestoTitleB}</em></h2>
            <div className="manifesto-section__bottom"><p>{t.home.manifestoBody}</p><p className="manifesto-section__aside"><span>“</span>{t.home.manifestoAside}</p></div>
          </div>
          <div className="manifesto-section__seal" aria-hidden="true"><span>CARE</span><Compass size={27} strokeWidth={1.1} /><span>CLARITY</span></div>
        </div>
      </section>

      <section className="home-focus section-pad" aria-labelledby="home-focus-title">
        <div className="container home-focus__head" data-reveal>
          <SectionLabel number="03">{t.home.focusLabel}</SectionLabel>
          <h2 id="home-focus-title">{t.home.focusTitle}</h2>
          <p>{t.home.focusBody}</p>
        </div>
        <div className="container home-focus__grid">
          <div className="home-focus__list">
            {t.focus.areas.map((area, index) => (
              <Link className="home-focus__row" to="/focus" key={area.number} data-reveal>
                <span className="home-focus__number">{area.number}</span><span className="home-focus__name">{area.title}</span><ArrowUpRight size={18} />
              </Link>
            ))}
            <ActionLink to="/focus" variant="dark">{t.home.focusCta}</ActionLink>
          </div>
          <div className="home-focus__art" data-reveal>
            <div className="home-focus__art-note">{t.home.conceptLabel}</div>
            <EditorialPhoto src="/images/pills-in-hand.jpg" alt={t.home.conceptAlt} note={t.home.artPhotoNote} className="home-focus__photo" parallax />
            <ConceptPack word={t.home.conceptWord} label={t.home.conceptLabel} footnote={t.home.conceptLabel} />
            <span className="home-focus__art-index">03 / 05</span>
          </div>
        </div>
      </section>

      <section className="home-standard" aria-labelledby="home-standard-title">
        <div className="container home-standard__grid">
          <div className="home-standard__copy" data-reveal>
            <SectionLabel number="04">{t.home.standardLabel}</SectionLabel>
            <h2 id="home-standard-title">{t.home.standardTitle}</h2>
            <p>{t.home.standardBody}</p>
            <ActionLink to="/standards" variant="blue">{t.home.standardCta}</ActionLink>
          </div>
          <div className="home-standard__values">
            {t.home.values.map((value, index) => <article className="home-standard__value" key={value.title} data-reveal><span>0{index + 1}</span><div><h3>{value.title}</h3><p>{value.body}</p></div><Check size={17} /></article>)}
          </div>
          <div className="home-standard__photo" data-reveal><img src="/images/lab-scientist.jpg" alt="" loading="lazy" data-parallax="" /><span>{t.standards.imageNote} / MEDORA</span></div>
        </div>
      </section>

      <ContactBand t={t} />
    </div>
  );
}

function ConceptPack({ word, label, compact = false, footnote = label }) {
  return (
    <div className={`concept-pack${compact ? ' concept-pack--compact' : ''}`} aria-label={label}>
      <div className="concept-pack__header"><BrandMark /><span>MEDORA</span><i>M—01</i></div>
      <div className="concept-pack__rule" />
      <div className="concept-pack__capsules" aria-hidden="true"><i /><i /><i /></div>
      <strong>{word}</strong>
      <small>{footnote}</small>
    </div>
  );
}

function ContactBand({ t }) {
  return (
    <section className="contact-band" aria-labelledby="contact-band-title">
      <div className="container contact-band__inner" data-reveal>
        <div><SectionLabel number="05">{t.home.contactEyebrow}</SectionLabel><h2 id="contact-band-title">{t.home.contactTitle}</h2></div>
        <ActionLink to="/contact" variant="dark">{t.home.contactCta}</ActionLink>
        <span className="contact-band__star" aria-hidden="true">✳</span>
      </div>
    </section>
  );
}

function PageIntro({ number, eyebrow, title, emphasis, body, image, alt, imageNote, t, tone = 'paper', extra = null }) {
  return (
    <section className={`page-intro page-intro--${tone}`}>
      <div className="container page-intro__meta"><span><b>{number}</b> / 05</span><span>{t.locationShort}</span></div>
      <div className="container page-intro__grid">
        <div className="page-intro__copy">
          <div data-hero-reveal><SectionLabel number={number}>{eyebrow}</SectionLabel></div>
          <h1 id="page-title" tabIndex="-1" data-hero-reveal><span>{title}</span>{' '}<em>{emphasis}</em></h1>
          <p data-hero-reveal>{body}</p>
          {extra && <div className="page-intro__extra" data-hero-reveal>{extra}</div>}
        </div>
        <figure className="page-intro__visual" data-hero-reveal>
          <img src={image} alt={alt} fetchPriority="high" data-parallax="" />
          <div className="page-intro__visual-shade" />
          <figcaption><span className="editorial-photo__dot" />{imageNote}</figcaption>
          <span className="page-intro__visual-mark" aria-hidden="true">M / {number}</span>
          <span className="page-intro__visual-stamp" aria-hidden="true">MEDORA<br />TANZANIA</span>
        </figure>
      </div>
      <div className="container page-intro__rule"><span>{eyebrow}</span><i /><span>{number} — {t.guideLabel}</span></div>
    </section>
  );
}

function StoryPage({ t }) {
  return (
    <div className="route-page route-page--story">
      <PageIntro number="02" eyebrow={t.story.eyebrow} title={t.story.titleA} emphasis={t.story.titleB} body={t.story.body} image="/images/clinic-conversation.jpg" alt={t.story.imageAlt} imageNote={t.story.imageNote} t={t} />
      <section className="story-belief" aria-labelledby="story-belief-title">
        <div className="container story-belief__grid">
          <div data-reveal><SectionLabel number="01">{t.story.beliefLabel}</SectionLabel><span className="story-belief__note">{t.story.marker}</span></div>
          <div data-reveal><h2 id="story-belief-title">{t.story.beliefTitle}</h2><p>{t.story.beliefBody}</p></div>
          <span className="story-belief__glyph" aria-hidden="true">“</span>
        </div>
      </section>
      <section className="story-principles section-pad" aria-labelledby="story-principles-title">
        <div className="container story-principles__grid">
          <div className="story-principles__heading" data-reveal><SectionLabel number="02">{t.story.principlesLabel}</SectionLabel><h2 id="story-principles-title">A perspective<br /><em>with people in it.</em></h2></div>
          <div className="story-principles__list">
            {t.story.principles.map((item, index) => <article className="story-principle" key={item.title} data-reveal><span>0{index + 1}</span><div><h3>{item.title}</h3><p>{item.body}</p></div><ArrowDownRight size={17} /></article>)}
          </div>
        </div>
      </section>
      <section className="local-note" aria-labelledby="local-note-title">
        <div className="container local-note__grid">
          <div className="local-note__image" data-reveal><img src="/images/hero-researcher.jpg" alt={t.story.localImageAlt} loading="lazy" data-parallax="" /><span>{t.story.localNote}</span></div>
          <div className="local-note__copy" data-reveal><SectionLabel light number="03">{t.story.localLabel}</SectionLabel><h2 id="local-note-title">{t.story.localTitle}</h2><p>{t.story.localBody}</p><ActionLink to="/focus" variant="lime">{t.story.cta}</ActionLink></div>
        </div>
      </section>
    </div>
  );
}

function FocusPage({ t }) {
  const conceptRef = useRef(null);

  useLayoutEffect(() => {
    const scene = conceptRef.current;
    if (!scene || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(pointer: fine)').matches) return undefined;
    const pack = scene.querySelector('.concept-pack');
    if (!pack) return undefined;
    gsap.set(pack, { transformPerspective: 900, transformStyle: 'preserve-3d' });
    const tiltX = gsap.quickTo(pack, 'rotationX', { duration: 0.55, ease: 'power3.out' });
    const tiltY = gsap.quickTo(pack, 'rotationY', { duration: 0.55, ease: 'power3.out' });
    const handleMove = (event) => {
      const bounds = scene.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      tiltX(y * -8);
      tiltY(x * 11);
    };
    const reset = () => { tiltX(0); tiltY(0); };
    scene.addEventListener('pointermove', handleMove);
    scene.addEventListener('pointerleave', reset);
    return () => {
      scene.removeEventListener('pointermove', handleMove);
      scene.removeEventListener('pointerleave', reset);
      gsap.killTweensOf(pack);
      gsap.set(pack, { clearProps: 'rotationX,rotationY,transformPerspective,transformStyle' });
    };
  }, []);

  return (
    <div className="route-page route-page--focus">
      <PageIntro number="03" eyebrow={t.focus.eyebrow} title={t.focus.titleA} emphasis={t.focus.titleB} body={t.focus.body} image="/images/pills-in-hand.jpg" alt={t.focus.imageAlt} imageNote={t.focus.imageNote} t={t} tone="blue" />
      <section className="focus-disclaimer" aria-label={t.focus.disclaimerTitle}>
        <div className="container focus-disclaimer__inner"><ShieldCheck size={20} /><div><strong>{t.focus.disclaimerTitle}</strong><p>{t.focus.disclaimerBody}</p></div><span>{t.focus.disclaimerStamp}</span></div>
      </section>
      <section className="focus-map section-pad" aria-labelledby="focus-map-title">
        <div className="container focus-map__heading" data-reveal><SectionLabel number="01">MEDORA / {t.guideLabel}</SectionLabel><h2 id="focus-map-title">{t.focus.mapTitleA} <em>{t.focus.mapTitleB}</em></h2><p>{t.focus.mapNote}</p></div>
        <div className="container focus-map__layout">
          <div className="focus-map__list">
            {t.focus.areas.map((area, index) => {
              const Icon = focusIcons[index];
              return <article className="focus-entry" key={area.number} data-reveal><span className="focus-entry__number">{area.number}</span><div className="focus-entry__body"><span className="focus-entry__tag">{area.tag}</span><h3>{area.title}</h3><p>{area.body}</p></div><span className="focus-entry__icon"><Icon size={19} strokeWidth={1.5} /></span></article>;
            })}
          </div>
          <aside className="focus-concept" ref={conceptRef} data-reveal>
            <div className="focus-concept__top"><span>{t.focus.conceptLabel}</span><span>STUDY / 01</span></div>
            <div className="focus-concept__art"><span className="focus-concept__orbit" /><ConceptPack word={t.focus.conceptWord} label={t.focus.conceptFoot} footnote={t.focus.conceptFoot} compact /><span className="focus-concept__cross">+</span></div>
            <p>{t.focus.conceptFoot}</p>
          </aside>
        </div>
      </section>
      <section className="focus-closing"><div className="container focus-closing__inner" data-reveal><Sparkles size={22} /><p>{t.focus.closing}</p><ActionLink to="/standards" variant="blue">{t.focus.cta}</ActionLink></div></section>
    </div>
  );
}

function StandardsPage({ t }) {
  return (
    <div className="route-page route-page--standards">
      <PageIntro number="04" eyebrow={t.standards.eyebrow} title={t.standards.titleA} emphasis={t.standards.titleB} body={t.standards.body} image="/images/lab-scientist.jpg" alt={t.standards.imageAlt} imageNote={t.standards.imageNote} t={t} tone="navy" />
      <section className="standards-intro" aria-labelledby="standards-intro-title">
        <div className="container standards-intro__grid" data-reveal><SectionLabel light number="01">{t.standards.introLabel}</SectionLabel><div><h2 id="standards-intro-title">{t.standards.introTitle}</h2><p>{t.standards.introBody}</p></div><Compass className="standards-intro__compass" size={76} strokeWidth={0.8} aria-hidden="true" /></div>
      </section>
      <section className="standards-list-section section-pad" aria-label={t.standards.introLabel}>
        <div className="container standards-list">
          {t.standards.values.map((value, index) => <article className="standard-principle" key={value.number} data-reveal><span className="standard-principle__number">{value.number}</span><h3>{value.title}</h3><p>{value.body}</p><span className="standard-principle__icon" aria-hidden="true">{index === 0 ? <Check size={20} /> : index === 1 ? <Heart size={20} /> : <ShieldCheck size={20} />}</span></article>)}
        </div>
      </section>
      <section className="responsibility-note"><div className="container responsibility-note__inner" data-reveal><span className="responsibility-note__mark"><ShieldCheck size={20} /></span><div><SectionLabel number="02">{t.standards.noteLabel}</SectionLabel><p>{t.standards.noteBody}</p></div><ActionLink to="/story" variant="dark">{t.standards.cta}</ActionLink></div></section>
    </div>
  );
}

function ContactPage({ t }) {
  return (
    <div className="route-page route-page--contact">
      <section className="contact-page-hero" aria-labelledby="page-title">
        <div className="container contact-page-hero__meta"><span><b>05</b> / 05</span><span>{t.contact.eyebrow}</span><span>{t.locationShort}</span></div>
        <div className="container contact-page-hero__main">
          <div className="contact-page-hero__copy">
            <SectionLabel light number="05">{t.contact.eyebrow}</SectionLabel>
            <h1 id="page-title" tabIndex="-1" data-hero-reveal><span>{t.contact.titleA}</span>{' '}<em>{t.contact.titleB}</em></h1>
            <p data-hero-reveal>{t.contact.body}</p>
            <a className="contact-email" href="mailto:hello@medora.co.tz?subject=Hello%20Medora" data-hero-reveal><span>{t.contact.emailLabel}</span><strong>hello@medora.co.tz</strong><span className="contact-email__arrow"><ArrowUpRight size={22} /></span></a>
            <small className="contact-email__note">{t.contact.emailNote}</small>
          </div>
          <div className="contact-map" data-hero-reveal role="img" aria-label={`${t.contact.place}, ${t.contact.coord}`}>
            <div className="contact-map__grid" aria-hidden="true" />
            <svg className="contact-map__route" viewBox="0 0 520 520" fill="none" aria-hidden="true"><path d="M42 368c75 5 89-108 154-102 60 6 49 107 117 93 51-10 47-85 111-79 25 2 42 16 57 35" stroke="currentColor" strokeWidth="2" strokeDasharray="5 9" /><circle cx="42" cy="368" r="7" fill="currentColor" /><circle cx="481" cy="315" r="7" fill="currentColor" /></svg>
            <div className="contact-map__pin"><MapPin size={21} /><span>DAR ES SALAAM</span></div>
            <span className="contact-map__coords">{t.contact.coord}</span>
            <div className="contact-map__caption"><span>{t.contact.placeLabel}</span><strong>{t.contact.place}</strong><small>{t.contact.mapNote}</small></div>
            <span className="contact-map__stamp" aria-hidden="true">M—TZ</span>
          </div>
        </div>
      </section>
      <section className="contact-next">
        <div className="container contact-next__grid" data-reveal><div><SectionLabel number="01">{t.contact.nextLabel}</SectionLabel><p>{t.contact.nextBody}</p></div><ActionLink to="/story" variant="blue">{t.contact.storyCta}</ActionLink></div>
      </section>
    </div>
  );
}

function NotFoundPage({ t }) {
  return <div className="route-page route-page--not-found"><section className="container not-found" aria-labelledby="page-title"><SectionLabel number="404">MEDORA / {t.guideLabel}</SectionLabel><h1 id="page-title" tabIndex="-1">{t.notFoundTitle}</h1><p>{t.notFoundBody}</p><ActionLink to="/" variant="blue">{t.notFoundCta}</ActionLink></section></div>;
}

function Footer({ t }) {
  const navItems = [
    { to: '/story', label: t.navStory },
    { to: '/focus', label: t.navFocus },
    { to: '/standards', label: t.navStandards },
    { to: '/contact', label: t.navContact },
  ];
  return (
    <footer className="site-footer">
      <div className="container site-footer__main">
        <div className="site-footer__brand"><Wordmark t={t} inverse /><p>{t.footerLine}</p><span>{t.location}</span></div>
        <nav className="site-footer__nav" aria-label={t.navLabel}>{navItems.map((item) => <Link to={item.to} key={item.to}>{item.label}<ArrowUpRight size={13} /></Link>)}</nav>
        <Link className="site-footer__contact" to="/contact"><span>{t.footerContact}</span><ArrowUpRight size={18} /></Link>
      </div>
      <div className="container site-footer__bottom"><span>{t.footerRights} · MEDORA / TZ</span><p>{t.footerNote}</p><a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>{t.backTop}<ArrowUpRight size={12} /></a></div>
    </footer>
  );
}

function AppContent() {
  const [language, setLanguage] = useState('en');
  const [introVisible, setIntroVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      return !reduced && window.sessionStorage.getItem('medora-intro-seen') !== 'yes';
    } catch {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
  });
  const location = useLocation();
  const navigationType = useNavigationType();
  const motionRef = useRef(null);
  const transitionRef = useRef(null);
  const previousPath = useRef(location.pathname);
  const animatedPath = useRef(location.pathname);
  const t = copy[language];

  const finishIntro = useCallback(() => {
    try { window.sessionStorage.setItem('medora-intro-seen', 'yes'); } catch { /* Session storage is optional. */ }
    setIntroVisible(false);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    const routeTitle = document.getElementById('page-title')?.textContent?.replace(/\s+/g, ' ').trim();
    document.title = `${routeTitle || t.topLabel} — Medora`;
  }, [language, location.pathname, t.topLabel]);

  useEffect(() => {
    if (previousPath.current !== location.pathname) {
      if (navigationType !== 'POP') window.scrollTo({ top: 0, behavior: 'auto' });
      window.requestAnimationFrame(() => document.getElementById('page-title')?.focus({ preventScroll: true }));
      previousPath.current = location.pathname;
    }
  }, [location.pathname, navigationType]);

  useLayoutEffect(() => {
    if (animatedPath.current === location.pathname) return undefined;
    animatedPath.current = location.pathname;
    if (introVisible || !transitionRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const wipe = transitionRef.current;
    const context = gsap.context(() => {
      gsap.timeline()
        .set(wipe, { autoAlpha: 1, scaleX: 0, transformOrigin: 'left center' })
        .to(wipe, { scaleX: 1, duration: 0.28, ease: 'power3.in' })
        .to(wipe, { scaleX: 0, duration: 0.48, ease: 'power4.out', transformOrigin: 'right center' }, '+=0.06')
        .set(wipe, { autoAlpha: 0 });
    }, wipe);
    return () => context.revert();
  }, [location.pathname, introVisible]);

  useLayoutEffect(() => {
    if (introVisible || !motionRef.current) return undefined;
    const root = motionRef.current;
    const route = root.querySelector('.route-page');
    if (!route) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      ScrollTrigger.refresh();
      return undefined;
    }

    const context = gsap.context(() => {
      gsap.fromTo(route, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.52, ease: 'power3.out', clearProps: 'opacity,transform' });

      const heroItems = gsap.utils.toArray('[data-hero-reveal]', route);
      if (heroItems.length) {
        gsap.fromTo(heroItems, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.78, ease: 'power3.out', stagger: 0.1, delay: 0.08, clearProps: 'opacity,transform' });
      }

      gsap.utils.toArray('[data-reveal]', route).forEach((element) => {
        gsap.fromTo(element, { autoAlpha: 0, y: 28 }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.78,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        });
      });

      gsap.utils.toArray('[data-parallax]', route).forEach((image) => {
        gsap.fromTo(image, { yPercent: -3 }, {
          yPercent: 3,
          ease: 'none',
          scrollTrigger: { trigger: image.parentElement || image, start: 'top bottom', end: 'bottom top', scrub: 0.7 },
        });
      });
    }, root);

    const refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    const handleLoad = () => ScrollTrigger.refresh();
    root.querySelectorAll('img').forEach((image) => image.addEventListener('load', handleLoad, { once: true }));
    return () => {
      window.cancelAnimationFrame(refreshFrame);
      root.querySelectorAll('img').forEach((image) => image.removeEventListener('load', handleLoad));
      context.revert();
    };
  }, [location.pathname, introVisible]);

  return (
    <>
      <a className="skip-link" href="#main" tabIndex={introVisible ? -1 : 0} aria-hidden={introVisible ? 'true' : undefined}>{t.skip}</a>
      <ScrollProgress enabled={!introVisible} />
      <div className="site-shell" aria-hidden={introVisible ? 'true' : undefined} inert={introVisible ? true : undefined}>
        <Header t={t} language={language} onLanguageChange={setLanguage} />
        <main id="main" className="route-frame" ref={motionRef} tabIndex="-1">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage t={t} />} />
            <Route path="/story" element={<StoryPage t={t} />} />
            <Route path="/focus" element={<FocusPage t={t} />} />
            <Route path="/standards" element={<StandardsPage t={t} />} />
            <Route path="/contact" element={<ContactPage t={t} />} />
            <Route path="*" element={<NotFoundPage t={t} />} />
          </Routes>
        </main>
        <Footer t={t} />
      </div>
      <div className="route-wipe" ref={transitionRef} aria-hidden="true"><span>MEDORA / FIELD GUIDE</span><i /></div>
      {introVisible && <Preloader onComplete={finishIntro} />}
    </>
  );
}

function App() {
  return <BrowserRouter><AppContent /></BrowserRouter>;
}

createRoot(document.getElementById('root')).render(<App />);
