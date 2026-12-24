import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Compass,
  FileText,
  HardHat,
  Layers3,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

const LOGO = "/manus-storage/logo_73c91f20.jpg";

const navItems = [
  { label: "Studio", href: "/studio" },
  { label: "Constructors", href: "/constructors" },
  { label: "Process", href: "/process" },
  { label: "Journal", href: "/journal" },
  { label: "Work", href: "/work" },
  { label: "Hire", href: "/hire" },
];

const capabilities = [
  { number: "01", title: "Building consultancy", copy: "Feasibility, procurement and project direction for confident decisions.", icon: Compass },
  { number: "02", title: "Civil engineering", copy: "Infrastructure thinking grounded in site realities, codes and cost.", icon: Layers3 },
  { number: "03", title: "Quantity surveying", copy: "Measured value through BOQs, cost plans, tendering and control.", icon: ClipboardList },
];

const process = [
  { step: "01", name: "Understand", copy: "We start with the brief, the site and the ambition behind it." },
  { step: "02", name: "Measure", copy: "We turn intent into scope, cost, sequence and accountable decisions." },
  { step: "03", name: "Build", copy: "We stay close to the work so quality remains visible from ground to roof." },
];

const tools = ["Cost estimator", "Materials calculator", "Concrete calculator", "BOQ generator", "Project budget planner", "Unit converter"];

export default function Home() {
  const [introOpen, setIntroOpen] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [calcOpen, setCalcOpen] = useState(false);
  const [area, setArea] = useState("120");
  const [messageSent, setMessageSent] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const closeIntro = () => setIntroOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIntroOpen(false);
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    if (window.location.hash) {
      window.setTimeout(() => document.querySelector(window.location.hash)?.scrollIntoView({ behavior: "smooth" }), 120);
    }
    return () => {
      window.removeEventListener("keydown", onKey);
      void closeIntro;
    };
  }, []);

  const estimate = useMemo(() => {
    const value = Number(area) || 0;
    return new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(value * 185000);
  }, [area]);

  const jump = (href: string) => {
    setMenuOpen(false);
    setIntroOpen(false);
    window.history.replaceState(null, "", href);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="site-shell">
      {introOpen && (
        <div className="intro-screen" role="dialog" aria-label="Mastal opening experience" onWheel={() => setIntroOpen(false)}>
          <div className="intro-grid" />
          <div className="intro-topline"><span>MPK / 2013 — 2026</span><span>Agbado · Lagos · Nigeria</span></div>
          <div className="intro-center">
            <div className="intro-mark"><span>MP</span><i /></div>
            <p className="eyebrow light">Building, civil & housing development consultant</p>
            <img className="intro-logo" src={LOGO} alt="Mastal Project Konsult Limited logo" />
            <h1>Build the<br /><em>future</em> properly.</h1>
            <button className="enter-button" onClick={() => setIntroOpen(false)}>
              <span>Enter the experience</span><ArrowUpRight size={17} />
            </button>
          </div>
          <div className="intro-footer"><span>Scroll to explore</span><span className="intro-line" /><span>Integrity / Precision / Progress</span></div>
        </div>
      )}

      <aside className={`side-rail ${menuOpen ? "rail-open" : ""}`}>
        <button className="rail-logo" aria-label="Back to top" onClick={() => jump("#top")}><span>MP</span><small>MASTAL</small></button>
        <div className="rail-middle"><span className="rail-line" /><span className="vertical-word">PROJECT KONSULT</span><span className="rail-line" /></div>
        <button className="rail-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open navigation"><Menu size={19} /><span>MENU</span></button>
      </aside>

      <header className="top-nav" id="top">
        <div className="top-brand"><div className="brand-symbol">MP</div><div><strong>MASTAL PROJECT</strong><span>KONSULT LIMITED</span></div></div>
        <nav className="desktop-nav">{navItems.map((item) => <a key={item.label} href={item.href}>{item.label}</a>)}</nav>
        <div className="nav-actions"><button className="icon-button" onClick={() => setSearchOpen(!searchOpen)} aria-label="Search"><Search size={17} /></button><a className="nav-cta" href="#contact" onClick={(e) => { e.preventDefault(); jump("#contact"); }}>Start a conversation <ArrowUpRight size={14} /></a></div>
      </header>

      {menuOpen && <div className="mobile-panel"><div className="panel-head"><span>Navigate</span><button onClick={() => setMenuOpen(false)} aria-label="Close navigation"><X size={18} /></button></div>{[...navItems, { label: "About & values", href: "/studio" }, { label: "Construction tools", href: "/tools" }, { label: "Portal access", href: "/portal" }, { label: "Contact", href: "/contact" }].map((item) => <a key={item.label} href={item.href}>{item.label}<ArrowUpRight size={15} /></a>)}</div>}
      {searchOpen && <div className="search-panel"><Search size={18} /><input autoFocus placeholder="Search pages, tools and documents" /><button onClick={() => setSearchOpen(false)}><X size={16} /></button></div>}

      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">01 / Studio · Lagos, Nigeria</p>
          <h1>Building your<br /><em>future</em> with<br />integrity.</h1>
          <p className="hero-description">A building, civil engineering and housing development consultancy for work that has to stand up — financially, technically and for the people who use it.</p>
          <div className="hero-actions"><a className="primary-button" href="#constructors" onClick={(e) => { e.preventDefault(); jump("#constructors"); }}>Explore our capabilities <ArrowUpRight size={16} /></a><button className="quiet-button" onClick={() => setIntroOpen(true)}><span className="play-dot">▶</span> Replay opening film</button></div>
        </div>
        <div className="hero-visual">
          <div className="hero-visual-label"><span>FIELD NOTE / 001</span><span>RC 1122223</span></div>
          <div className="building-scene"><div className="sun-orbit orbit-one" /><div className="sun-orbit orbit-two" /><div className="tower tower-back"><i /><i /><i /><i /><i /><i /></div><div className="tower tower-front"><i /><i /><i /><i /><i /><i /><i /><i /></div><div className="ground-line" /><div className="site-note"><HardHat size={14} /> Work starts with a clear measure.</div></div>
          <div className="hero-stamp"><span>EST.</span><strong>2013</strong><span>LAGOS</span></div>
        </div>
        <div className="hero-scroll"><span>Scroll to discover</span><ArrowDownRight size={16} /></div>
      </section>

      <section className="statement-section" id="studio">
        <div className="section-index">02 <span>Our point of view</span></div>
        <div className="statement-main"><p className="eyebrow">The Mastal standard</p><h2>Good buildings are<br /><em>kept promises.</em></h2><p className="lead-copy">We bring together construction intelligence, commercial discipline and a deep respect for the end user. The result is not just a building — it is a better decision, made visible.</p><a className="text-link" href="#about" onClick={(e) => { e.preventDefault(); jump("#about"); }}>Read our story <ArrowUpRight size={15} /></a></div>
        <div className="statement-aside"><div className="quote-mark">“</div><p>Building your future with integrity.</p><span>— Olanite Fẹmi Joseph<br />CEO / B.Tech, M.Sc, MNIQS, RQS</span></div>
      </section>

      <section className="capabilities-section" id="constructors">
        <div className="section-heading"><div><p className="eyebrow">03 / Constructors</p><h2>Make the complex<br /><em>buildable.</em></h2></div><p>From first feasibility to final handover, our work is designed to keep ambition, cost and craft moving in the same direction.</p></div>
        <div className="capability-list">{capabilities.map((item) => { const Icon = item.icon; return <article className="capability" key={item.number}><span className="cap-number">{item.number}</span><Icon size={24} strokeWidth={1.4} /><div><h3>{item.title}</h3><p>{item.copy}</p></div><ArrowUpRight className="cap-arrow" size={19} /></article>; })}</div>
        <div className="service-band"><span>Full consultancy & construction services</span><span className="band-rule" /><span>Vision · Mission · Values</span><ArrowUpRight size={17} /></div>
      </section>

      <section className="process-section" id="process">
        <div className="process-intro"><p className="eyebrow">04 / Process</p><h2>Order creates<br /><em>confidence.</em></h2><p>Every project has a rhythm. Our process makes the next decision legible — so you can move with less noise and more conviction.</p></div>
        <div className="process-steps">{process.map((item, index) => <div className={`process-step ${index === 1 ? "highlight-step" : ""}`} key={item.step}><span>{item.step}</span><div className="step-line" /><h3>{item.name}</h3><p>{item.copy}</p><ChevronRight size={18} /></div>)}</div>
      </section>

      <section className="about-strip" id="about"><div className="about-emblem">MPK<span>2013</span></div><div><p className="eyebrow">05 / About us</p><h2>Rooted in Lagos.<br /><em>Ready for what’s next.</em></h2><p>Incorporated on 18 June 2013, MASTAL PROJECT KONSULT LIMITED is a Nigerian consultancy built around accountable expertise and long-view relationships.</p></div><div className="about-facts"><div><b>RC 1122223</b><span>Registered company</span></div><div><b>NIQS</b><span>Professional association</span></div><div><b>Agbado</b><span>Registered office</span></div></div></section>

      <section className="work-section" id="work"><div className="section-heading"><div><p className="eyebrow">06 / Work</p><h2>Made to be<br /><em>occupied.</em></h2></div><p>Our public portfolio will appear here as projects are approved and uploaded by the CEO or authorized staff.</p></div><div className="empty-work"><div className="empty-blueprint"><div className="blueprint-building"><span /><span /><span /><span /></div><span className="blueprint-label label-a">PROJECT ARCHIVE / 000</span><span className="blueprint-label label-b">AWAITING FIRST UPLOAD</span></div><div><span className="empty-kicker">The next chapter is open</span><h3>No past projects<br />published yet.</h3><p>We’ll keep this space honest. When the work is ready to share, it will live here with the detail it deserves.</p><a className="text-link" href="#contact" onClick={(e) => { e.preventDefault(); jump("#contact"); }}>Talk to the team <ArrowUpRight size={15} /></a></div></div></section>

      <section className="tools-section" id="tools"><div className="tools-header"><div><p className="eyebrow">07 / Construction tools</p><h2>Measure twice.<br /><em>Move once.</em></h2></div><p>Practical tools for early thinking. Every public result is an estimate, not a guaranteed quotation.</p></div><div className="tools-layout"><div className="tool-list">{tools.map((tool, index) => <button key={tool} onClick={() => setCalcOpen(true)}><span>0{index + 1}</span>{tool}<ArrowUpRight size={15} /></button>)}</div><div className={`calculator-card ${calcOpen ? "calc-active" : ""}`}><div className="calc-top"><span>QUICK ESTIMATE</span><Sparkles size={17} /></div><h3>Construction cost<br /><em>calculator</em></h3><p>Get a rough first read on a residential build by area.</p><label>Estimated floor area (m²)<input value={area} onChange={(e) => setArea(e.target.value)} type="number" min="1" /></label><div className="estimate-result"><span>Indicative estimate</span><strong>{estimate}</strong></div><small>Estimate only · rates vary by scope, specification and market conditions.</small></div></div></section>

      <section className="journal-section" id="journal"><div className="journal-art"><span className="journal-number">08</span><div className="journal-lines" /><FileText size={36} strokeWidth={1.2} /></div><div className="journal-copy"><p className="eyebrow">Journal / Notes from the field</p><h2>Ideas worth<br /><em>building on.</em></h2><p>The journal and public newsletter will share company news, construction thinking, professional achievements and recruitment announcements.</p><div className="journal-row"><span>First edition</span><strong>Coming soon</strong><ArrowUpRight size={16} /></div><div className="subscribe-row"><input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" type="email" /><button onClick={() => setMessageSent(true)}>{messageSent ? <Check size={16} /> : <ArrowUpRight size={16} />}</button></div>{messageSent && <span className="success-note">You’re on the list. We’ll be in touch.</span>}</div></section>

      <section className="hire-contact" id="hire"><div className="hire-block"><p className="eyebrow">09 / Hire</p><h2>Bring your<br /><em>point of view.</em></h2><p>Recruitment opportunities will be published here by the CEO as the team grows.</p><button className="outline-button">View opportunities <ArrowUpRight size={15} /></button></div><div className="contact-block" id="contact"><p className="eyebrow">10 / Contact</p><h2>Let’s make<br /><em>it real.</em></h2><div className="contact-lines"><a href="tel:08037179651"><Phone size={15} />0803 717 9651</a><a href="tel:08163717594"><Phone size={15} />0816 371 7594</a><span><Compass size={15} />No. 27 Temidire Street, Agbado, Lagos</span></div><a className="primary-button" href="https://wa.me/2348037179651" target="_blank" rel="noreferrer">Message on WhatsApp <MessageCircle size={16} /></a></div></section>

      <section className="portal-section" id="portal"><div className="portal-copy"><p className="eyebrow">11 / Platform access</p><h2>One practice.<br /><em>Two workspaces.</em></h2><p>The public site is the front door. Behind it, separate CEO and staff workspaces are planned for projects, documents, calculations, approvals and company files.</p></div><div className="portal-cards"><a href="#portal" onClick={(e) => e.preventDefault()}><ShieldCheck size={22} /><span>CEO control centre</span><small>Content, staff, files & oversight</small><ArrowUpRight size={16} /></a><a href="#portal" onClick={(e) => e.preventDefault()}><HardHat size={22} /><span>Staff workspace</span><small>Projects, reports & office tools</small><ArrowUpRight size={16} /></a></div></section>

      <footer className="site-footer"><div className="footer-brand"><div className="brand-symbol">MP</div><strong>MASTAL PROJECT KONSULT LIMITED</strong><span>Building your future with integrity.</span></div><div className="footer-links"><a href="/studio">Studio</a><a href="/work">Work</a><a href="/journal">Journal</a><a href="/privacy">Privacy</a></div><div className="footer-meta"><span>© 2026 Mastal Project Konsult Limited</span><span>RC 1122223 · Lagos, Nigeria</span></div></footer>
      <div id="privacy" className="sr-only">Privacy policy information is being prepared for the public website.</div>
    </main>
  );
}
