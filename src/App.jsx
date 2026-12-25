import { useEffect, useState } from 'react';

const PHONE_DISPLAY = '+256 762 023393';
const PHONE_LINK = '+256762023393';
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Little+Oaks+Montessori+Nyamitanga+Mbarara+Uganda';

const navItems = [
  ['Our approach', '#approach'],
  ['Learning', '#learning'],
  ['For parents', '#parents'],
  ['Visit us', '#contact']
];

function LeafMark({ small = false }) {
  return (
    <span className={small ? 'brand-mark brand-mark--small' : 'brand-mark'} aria-hidden="true">
      <svg viewBox="0 0 48 48" role="img">
        <path d="M38.5 7.5C23 7.8 11.2 12.1 9 23.4c-1.1 6.1 2.9 10.8 8.6 10.8 11.5 0 17.8-12.2 20.9-26.7Z" />
        <path d="M8.5 41c7.1-10.2 13.5-16.1 24.2-23.8" />
        <path d="M17.4 30.1c-.1-4.2-1.5-7.1-4.2-9.4M24.2 23.8c4.3.1 7.5 1.1 10 3.2" />
      </svg>
    </span>
  );
}

function ArrowIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 10h12m-5-5 5 5-5 5" /></svg>;
}

function MenuIcon({ open }) {
  return open
    ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
    : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Little Oaks Montessori home" onClick={() => setMenuOpen(false)}>
        <LeafMark />
        <span className="brand-copy"><strong>Little Oaks</strong><small>MONTESSORI</small></span>
      </a>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
        <MenuIcon open={menuOpen} />
      </button>
      <nav className={menuOpen ? 'main-nav main-nav--open' : 'main-nav'} aria-label="Main navigation">
        {navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Plan a visit <ArrowIcon /></a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="eyebrow"><span /> EARLY YEARS · AGES 2–6 · MBARARA</p>
        <h1>Small beginnings.<br /><em>Bright possibilities.</em></h1>
        <p className="hero-intro">A thoughtful Montessori beginning where young children are encouraged to explore, discover and grow at their own pace.</p>
        <div className="hero-actions">
          <a className="button button--primary" href="#approach">Discover Little Oaks <ArrowIcon /></a>
          <a className="text-link" href="#contact">Come and meet us</a>
        </div>
        <div className="hero-note"><span className="note-icon">✳</span><span>For curious minds and growing confidence.</span></div>
      </div>
      <div className="hero-art" aria-label="Illustration of a young oak tree growing in a garden" role="img">
        <div className="sun-disc" />
        <div className="hill hill--back" />
        <div className="hill hill--front" />
        <div className="tree tree--left"><i /><i /><i /><b /></div>
        <div className="tree tree--right"><i /><i /><i /><b /></div>
        <div className="tree-trunk" />
        <div className="ground-flower flower-one">✳</div><div className="ground-flower flower-two">✿</div>
        <div className="art-caption"><span>GROW</span><span>WITH WONDER</span></div>
      </div>
      <div className="hero-bottom"><span>NYAMITANGA, MBARARA</span><span>ROOTED IN CURIOSITY <b>✳</b></span></div>
    </section>
  );
}

function SectionIntro({ kicker, title, children, centered = false }) {
  return (
    <div className={centered ? 'section-intro section-intro--center' : 'section-intro'}>
      <p className="eyebrow">{kicker}</p>
      <h2>{title}</h2>
      {children && <p className="section-lead">{children}</p>}
    </div>
  );
}

function Approach() {
  const principles = [
    { number: '01', title: 'Follow curiosity', text: 'Children learn deeply when they can ask questions, make discoveries and take an active part in learning.', icon: '✳' },
    { number: '02', title: 'Grow independence', text: 'A Montessori environment encourages children to practise skills, make choices and build confidence step by step.', icon: '↗' },
    { number: '03', title: 'Respect every child', text: 'Each child is growing in their own way. Care, patience and encouragement help that growth take root.', icon: '♡' }
  ];
  return (
    <section className="section approach" id="approach">
      <div className="section-shell">
        <SectionIntro kicker="THE LITTLE OAKS WAY" title={<>A place to become<br /><em>your own kind of wonderful.</em></>} >
          We believe early childhood should be full of meaningful discovery. Our Montessori approach places the child at the centre of the learning journey.
        </SectionIntro>
        <div className="principle-grid">
          {principles.map((item) => (
            <article className="principle-card" key={item.number}>
              <div className="principle-top"><span>{item.number}</span><b>{item.icon}</b></div>
              <h3>{item.title}</h3><p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


function Learning() {
  const programmes = [
    { title: 'Daycare', text: 'A caring early-years setting for young children, with attention to their wellbeing, growth and everyday learning.' },
    { title: 'Nursery', text: 'A nurturing start to learning through guided play, exploration, communication and practical experiences.' },
    { title: 'Kindergarten', text: 'A foundation for the next stage, building confidence, curiosity and readiness for primary school.' }
  ];
  const areas = [
    { icon: '⌘', title: 'Early literacy & numeracy', text: 'Building early language, communication, number awareness and thinking skills.' },
    { icon: '✿', title: 'Creative arts & crafts', text: 'Making, imagining and expressing ideas through creative activities.' },
    { icon: '♫', title: 'Music, movement & stories', text: 'Enjoying rhythm, movement and storytelling while developing expression and confidence.' },
    { icon: '◌', title: 'Play & social development', text: 'Indoor and outdoor play that supports cooperation, physical development and social-emotional growth.' }
  ];
  return (
    <section className="section learning" id="learning">
      <div className="section-shell">
        <div className="learning-heading">
          <SectionIntro kicker="PROGRAMMES & EXPERIENCES" title={<>A strong start.<br /><em>A love of learning.</em></>}>
            Little Oaks offers daycare, nursery and kindergarten for children aged 2–6, with Montessori-inspired learning, guided play and practical hands-on experiences.
          </SectionIntro>
          <div className="age-stamp"><span>OUR EARLY YEARS</span><strong>2–6</strong><small>YEARS</small></div>
        </div>
        <div className="programme-grid">
          {programmes.map((programme, index) => (
            <article className="programme-card" key={programme.title}>
              <span>0{index + 1}</span><h3>{programme.title}</h3><p>{programme.text}</p>
            </article>
          ))}
        </div>
        <div className="experiences-heading">
          <p className="eyebrow">WHAT CHILDREN EXPERIENCE</p>
          <h3>Learning through <em>everyday discovery.</em></h3>
        </div>
        <div className="learning-grid">
          {areas.map((area, index) => (
            <article className="learning-card" key={area.title}>
              <span className="learning-icon">{area.icon}</span>
              <span className="learning-index">0{index + 1}</span>
              <h3>{area.title}</h3><p>{area.text}</p>
            </article>
          ))}
        </div>
        <p className="learning-footnote">Our approach supports each child's intellectual, social, emotional, physical and creative development.</p>
      </div>
    </section>
  );
}

function Environment() {
  return (
    <section className="section environment-section" id="environment">
      <div className="section-shell environment-layout">
        <div>
          <p className="eyebrow">THE LITTLE OAKS ENVIRONMENT</p>
          <h2>A school is best<br /><em>experienced in person.</em></h2>
        </div>
        <div className="environment-copy">
          <p>Come and see the learning environment, ask about the children's activities and speak with the school team. A visit is the best way to get a feel for Little Oaks and understand how the programmes work.</p>
          <a className="text-link" href="#contact">Arrange a school visit <ArrowIcon /></a>
        </div>
      </div>
      <div className="section-shell gallery-note">
        <div className="gallery-placeholder"><span>✳</span><strong>Little Oaks in pictures</strong><small>School photographs will be added here.</small></div>
        <p>We are preparing an approved photo gallery so families can see the school and its learning experiences.</p>
      </div>
    </section>
  );
}

function ParentInfo() {
  return (
    <section className="section parent-section" id="parents">
      <div className="section-shell parent-layout">
        <div className="parent-illustration" aria-hidden="true">
          <div className="parent-sun">✳</div><div className="parent-circle circle-one" /><div className="parent-circle circle-two" />
          <div className="book book-one" /><div className="book book-two" /><div className="book book-three" />
          <div className="parent-quote">“Help me<br />to do it<br /><em>myself.</em>”</div>
          <span className="parent-art-label">A MONTESSORI PRINCIPLE</span>
        </div>
        <div className="parent-copy">
          <p className="eyebrow">A PARTNERSHIP WITH PARENTS</p>
          <h2>Growing together<br /><em>starts with a conversation.</em></h2>
          <p>Choosing an early-years school is an important decision. We welcome parents and guardians to visit, see the environment and speak with the school in person.</p>
          <div className="parent-steps">
            <div><span>01</span><p><strong>Get in touch</strong><small>Call or message the school to make an enquiry.</small></p></div>
            <div><span>02</span><p><strong>Visit the school</strong><small>Come to Little Oaks in Nyamitanga, Mbarara.</small></p></div>
            <div><span>03</span><p><strong>Speak with our team</strong><small>Admissions are handled in person at the school.</small></p></div>
          </div>
          <a className="button button--dark" href="#contact">Contact the school <ArrowIcon /></a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-shell">
        <div className="contact-copy">
          <p className="eyebrow eyebrow--light">YOUR NEXT LITTLE STEP</p>
          <h2>Come see where<br /><em>curiosity grows.</em></h2>
          <p>We would be glad to hear from you. Contact the school or visit us in Nyamitanga, Mbarara.</p>
          <div className="contact-actions">
            <a className="button button--cream" href={`tel:${PHONE_LINK}`}>Call the school <ArrowIcon /></a>
            <a className="contact-whatsapp" href={`https://wa.me/256762023393`} target="_blank" rel="noreferrer">WhatsApp us ↗</a>
          </div>
        </div>
        <div className="contact-details">
          <div className="contact-detail"><span className="detail-icon">⌖</span><div><small>FIND US</small><strong>Nyamitanga, Mbarara</strong><p>Along Isingiro Road, Mbarara, Uganda</p><a href={MAPS_URL} target="_blank" rel="noreferrer">Get directions ↗</a></div></div>
          <div className="contact-detail"><span className="detail-icon">☎</span><div><small>CALL OR MESSAGE</small><strong>{PHONE_DISPLAY}</strong><p>Speak with the school directly.</p><a href={`tel:${PHONE_LINK}`}>Call now ↗</a></div></div>
          <div className="contact-detail"><span className="detail-icon">◷</span><div><small>WEEKDAY HOURS</small><strong>08:00 – 17:00</strong><p>Monday to Friday.</p></div></div>
          <div className="visit-note"><span>✳</span><p><strong>Admissions take place at the school.</strong><br />Please visit us in person to make an admissions enquiry.</p></div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <a className="brand brand--footer" href="#top"><LeafMark small /><span className="brand-copy"><strong>Little Oaks</strong><small>MONTESSORI</small></span></a>
      <p>Growing curious minds, one little step at a time.</p>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Little Oaks Montessori</span><a href="#top">Back to top ↑</a><span>Nyamitanga · Mbarara · Uganda</span></div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Approach />
        <Learning />
        <Environment />
        <ParentInfo />
        <Contact />
      </main>
      <Footer />
    </>
  );
}