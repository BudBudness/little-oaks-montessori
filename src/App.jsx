import { useEffect, useState } from 'react';

const PHONE_DISPLAY = '+256 762 023393';
const PHONE_LINK = '+256762023393';
const MAPS_URL = 'https://maps.app.goo.gl/z31oFN3xxN6HTwVF6';

const navItems = [
  ['Our school', '#school'],
  ['Learning', '#learning'],
  ['For parents', '#parents'],
  ['Visit us', '#contact']
];

function Arrow() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 10h12m-5-5 5 5-5 5" /></svg>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Little Oaks home" onClick={() => setMenuOpen(false)}>
        <span className="wordmark-name">LITTLE OAKS</span>
        <span className="wordmark-sub">MONTESSORI</span>
      </a>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
        <span /><span /><span />
      </button>
      <nav className={menuOpen ? 'main-nav main-nav--open' : 'main-nav'} aria-label="Main navigation">
        {navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Plan a visit <Arrow /></a>
      </nav>
    </header>
  );
}

function Eyebrow({ children }) {
  return <p className="eyebrow"><span />{children}</p>;
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <Eyebrow>NURSERY SCHOOL · AGES 2–6 · MBARARA</Eyebrow>
        <h1>Nurture.<br /><em>Explore.</em><br />Grow.</h1>
        <p className="hero-intro">A Montessori kindergarten and day care centre in Nyamitanga, Mbarara, welcoming children aged 2–6.</p>
        <div className="hero-actions">
          <a className="button button--primary" href="#contact">Contact the school <Arrow /></a>
          <a className="text-link" href={MAPS_URL} target="_blank" rel="noreferrer">Explore our school profile ↗</a>
        </div>
        <div className="hero-signature"><span className="signature-line" /> A place for little beginnings and growing possibilities.</div>
      </div>
      <div className="hero-feature">
        <div className="feature-orbit orbit-one" />
        <div className="feature-orbit orbit-two" />
        <div className="feature-core">
          <span className="feature-kicker">LITTLE OAKS · MBARARA</span>
          <span className="feature-statement">Growing<br /><em>with wonder.</em></span>
          <span className="feature-tagline">NURTURE. EXPLORE. GROW.</span>
        </div>
        <span className="feature-side-note">ROOTED IN CARE · OPEN TO DISCOVERY</span>
        <span className="feature-bottom-note">NYAMITANGA, UGANDA</span>
      </div>
      <div className="hero-bottom"><span>NYAMITANGA, MBARARA</span><span>EARLY YEARS · AGES 2–6</span></div>
    </section>
  );
}

function School() {
  const values = [
    { number: '01', title: 'Curiosity', text: 'Space for children to ask questions, explore and discover the world around them.' },
    { number: '02', title: 'Growing confidence', text: 'Encouragement and opportunities to develop independence at each child’s pace.' },
    { number: '03', title: 'Care and respect', text: 'A nurturing approach that recognises every child as an individual.' }
  ];
  return (
    <section className="section school-section" id="school">
      <div className="section-shell">
        <div className="section-heading">
          <div><Eyebrow>WELCOME TO LITTLE OAKS</Eyebrow><h2>Little beginnings.<br /><em>Bright possibilities.</em></h2></div>
          <p>Little-Oaks Montessori Kindergarten and Day Care Centre is a nursery school in Nyamitanga, Mbarara, serving children aged 2–6.</p>
        </div>
        <div className="values-grid">
          {values.map(item => <article className="value-card" key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}
        </div>
      </div>
    </section>
  );
}

function Learning() {
  return (
    <section className="section learning-section" id="learning">
      <div className="section-shell">
        <Eyebrow>OUR SCHOOL</Eyebrow>
        <div className="learning-heading"><h2>Early years,<br /><em>full of possibility.</em></h2><div className="age-mark"><span>AGES</span><strong>2–6</strong><span>YEARS</span></div></div>
        <div className="programme-grid">
          <article className="programme-card"><span className="programme-index">01 / LEARNING</span><h3>Nursery school</h3><p>Early-years education in a Montessori kindergarten setting.</p></article>
          <article className="programme-card"><span className="programme-index">02 / CARE</span><h3>Day care</h3><p>Day care for young children, with details available directly from the school.</p></article>
        </div>
        <p className="section-footnote">For current information about programmes, facilities and availability, please contact the school.</p>
      </div>
    </section>
  );
}

function LifeAtSchool() {
  return (
    <section className="section life-section" id="life">
      <div className="section-shell">
        <div className="life-heading"><div><Eyebrow>LIFE AT LITTLE OAKS</Eyebrow><h2>See the school.<br /><em>Feel the difference.</em></h2></div><p>Photographs and location information published by Little Oaks are available on our Google Business Profile.</p></div>
        <a className="profile-panel" href={MAPS_URL} target="_blank" rel="noreferrer">
          <span className="profile-decoration decoration-a" /><span className="profile-decoration decoration-b" />
          <span className="profile-content"><span className="profile-label">THE LITTLE OAKS PHOTO ALBUM</span><strong>Explore our school<br />on Google Maps</strong><span className="profile-link">View school photos and directions <Arrow /></span></span>
          <span className="profile-open">OPEN PROFILE ↗</span>
        </a>
      </div>
    </section>
  );
}

function Parents() {
  return (
    <section className="section parents-section" id="parents">
      <div className="section-shell parents-layout">
        <div className="parents-art">
          <span className="art-ring ring-a" /><span className="art-ring ring-b" />
          <span className="art-leaf leaf-a" /><span className="art-leaf leaf-b" />
          <div className="parents-quote">“Help me<br />to do it<br /><em>myself.</em>”</div>
          <span className="art-caption">A MONTESSORI PRINCIPLE</span>
        </div>
        <div className="parents-copy">
          <Eyebrow>FOR PARENTS & GUARDIANS</Eyebrow>
          <h2>Let’s start<br /><em>with a conversation.</em></h2>
          <p>Choosing an early-years school is an important decision. We welcome parents and guardians to visit Little Oaks, see the school environment and speak with the team.</p>
          <div className="visit-steps">
            <div><span>01</span><p><strong>Make an enquiry</strong><small>Call or message the school.</small></p></div>
            <div><span>02</span><p><strong>Visit Little Oaks</strong><small>Find us in Nyamitanga, Mbarara.</small></p></div>
            <div><span>03</span><p><strong>Admissions in person</strong><small>Admissions are handled at the school.</small></p></div>
          </div>
          <a className="button button--dark" href="#contact">Speak with the school <Arrow /></a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-shell">
        <div className="contact-intro">
          <Eyebrow>YOUR NEXT LITTLE STEP</Eyebrow>
          <h2>Come and say<br /><em>hello.</em></h2>
          <p>We would be glad to hear from you. Contact the school or visit us in Nyamitanga, Mbarara.</p>
          <div className="contact-actions"><a className="button button--cream" href={`tel:${PHONE_LINK}`}>Call the school <Arrow /></a><a className="whatsapp-link" href="https://wa.me/256762023393" target="_blank" rel="noreferrer">WhatsApp us ↗</a></div>
        </div>
        <div className="contact-details">
          <div className="contact-item"><span>01</span><div><small>FIND US</small><strong>Nyamitanga, Mbarara</strong><p>Along Isingiro Road, Mbarara, Uganda</p><a href={MAPS_URL} target="_blank" rel="noreferrer">Get directions ↗</a></div></div>
          <div className="contact-item"><span>02</span><div><small>CALL OR MESSAGE</small><strong>{PHONE_DISPLAY}</strong><p>Speak with the school directly.</p><a href={`tel:${PHONE_LINK}`}>Call now ↗</a></div></div>
          <div className="contact-item"><span>03</span><div><small>WEEKDAY HOURS</small><strong>09:00–17:00</strong><p>Monday to Friday.</p></div></div>
          <p className="admissions-note">Admissions are conducted physically at the school.</p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return <footer className="site-footer"><a className="footer-wordmark" href="#top">LITTLE OAKS <span>MONTESSORI</span></a><p>NURTURE. EXPLORE. GROW.</p><div className="footer-bottom"><span>© {new Date().getFullYear()} Little Oaks Montessori</span><a href={MAPS_URL} target="_blank" rel="noreferrer">Google Business Profile ↗</a><a href="#top">Back to top ↑</a></div></footer>;
}

export default function App() {
  return <><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main"><Hero /><School /><Learning /><LifeAtSchool /><Parents /><Contact /></main><Footer /></>;
}
