import "./styles.css";

const ASSETS = {
  logo: "/assets/logo-7vyRKazE.png",
  land: "/assets/land-Bant7HmC.jpg",
  builders: "/assets/builders-C-TQa5Mh.jpg",
  home: "/assets/hero-CgQeCdC5.jpg",
  chairman: "/assets/thanuj-cmd.jpeg",
  cfo: "/assets/chandrashekar-new.jpeg",
  mohan: "/assets/mohan-dc.jpeg",
  khushi: "/assets/khushi.jpeg",
};

const footerCopy = "Specialized real estate professionals identifying, negotiating and consolidating fragmented land parcels into single, contiguous, legally compliant plots across South India, Middle East, and Canada.";
const phone = "+91 99102 25015";
const phoneHref = "tel:9910225015";
const whatsappHref = "https://wa.me/919910225015";
const emailHref = "mailto:help@tharwainfra.com";
const marqueeItems = ["LAND AGGREGATION", "INSTITUTIONAL ADVISORY", "BUILDER COLLABORATION", "LEGAL COMPLIANCE", "WEALTH PRESERVATION"];
const icons = {
  land: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.4"/></svg>',
  building: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h3a2 2 0 0 1 2 2v10M8 7h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1M2 21h20M9 21v-3h4v3"/></svg>',
  layers: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/></svg>',
  briefcase: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18m-11 0v2h4v-2"/></svg>',
  helmet: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 18h20M4 18v-5a8 8 0 0 1 16 0v5M12 5v13M4 13h16M8 7l-2 6m10-6 2 6"/></svg>',
  globe: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18m0-18a14 14 0 0 0 0 18"/></svg>',
};

const servicePage = {
  title: "Services — Tharwa Infra | Land Aggregation & Builder Collaboration",
  crumbs: ["Services"],
  eyebrow: "SERVICES",
  heroTitle: 'Specialist real estate services,<br><em>crafted end-to-end.</em>',
  heroText: "From identifying fragmented parcels to structuring international builder partnerships — a complete, compliance-first advisory practice.",
};

const landPage = {
  title: "Land Aggregators — Tharwa Infra | Consolidating Fragmented Parcels",
  crumbs: ["Services", "Land Aggregators"],
  eyebrow: "SERVICES · 01",
  heroTitle: 'Land<br><em>Aggregators.</em>',
  heroText: "Turning scattered parcels into single, contiguous, development-ready land — end to end.",
};

const buildersPage = {
  title: "Builders & Developers — Tharwa Infra | Land, Partnerships, Advisory",
  crumbs: ["Services", "Builders"],
  eyebrow: "SERVICES · 02",
  heroTitle: 'Builders &amp;<br><em>Developers.</em>',
  heroText: "The right land, the right partners, the right structure — from feasibility to groundbreaking.",
};

function navMenu(label, href, items, currentPath) {
  const active = currentPath === href || items.some((item) => currentPath === item.href);
  return `<div class="nav-menu${active ? " active" : ""}">
    <a class="nav-link" href="${href}"${currentPath === href ? ' aria-current="page"' : ""}>${label}</a>
    <button class="nav-menu-toggle" type="button" aria-label="Open ${label.toLowerCase()} menu" aria-expanded="false"><span class="chevron" aria-hidden="true"></span></button>
    <div class="nav-dropdown">${items.map((item) => `<a href="${item.href}"${currentPath === item.href ? ' aria-current="page"' : ""}>${item.label}</a>`).join("")}</div>
  </div>`;
}

function header(path) {
  const services = [{ label: "All Services", href: "/services" }, { label: "Land Aggregators", href: "/services/land-aggregators" }, { label: "Builders & Developers", href: "/services/builders" }];
  const about = [{ label: "About Us", href: "/about" }, { label: "How We Work", href: "/about/how-we-work" }];
  return `<header class="site-header">
    <div class="header-inner">
      <a class="brand" href="/" aria-label="Tharwa Infra home"><img src="${ASSETS.logo}" alt="Tharwa Infra — Real Estate" /></a>
      <nav class="desktop-nav" aria-label="Main navigation">
        <a class="nav-link${path === "/" ? " active" : ""}" href="/">Home</a>
        ${navMenu("Services", "/services", services.slice(1), path)}
        ${navMenu("About Us", "/about", about.slice(1), path)}
        <a class="nav-link${path === "/contact" ? " active" : ""}" href="/contact">Contact</a>
        <a class="phone-link" href="${phoneHref}">${phone}</a>
      </nav>
      <button class="mobile-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-nav"><span></span><span></span></button>
    </div>
    <nav class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation" hidden>
      <a href="/">Home</a><a href="/services">Services</a><a class="sub-link" href="/services/land-aggregators">Land Aggregators</a><a class="sub-link" href="/services/builders">Builders &amp; Developers</a><a href="/about">About Us</a><a class="sub-link" href="/about/how-we-work">How We Work</a><a href="/contact">Contact</a><a href="${phoneHref}">${phone}</a>
    </nav>
  </header>`;
}

function breadcrumb(crumbs) {
  return `<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/" aria-label="Home">⌂ <span>Home</span></a>${crumbs.map((crumb, index) => `<span class="crumb-separator" aria-hidden="true">›</span>${index === crumbs.length - 1 ? `<span class="crumb-current">${crumb}</span>` : `<a href="/services">${crumb}</a>`}`).join("")}</nav>`;
}

function hero(data) {
  return `<section class="page-hero emerald-textured">
    <div class="hero-inner">
      ${breadcrumb(data.crumbs)}
      <div class="eyebrow"><span></span>${data.eyebrow}</div>
      <h1>${data.heroTitle}</h1>
      <p class="hero-lead">${data.heroText}</p>
      <a class="scroll-cue" href="#page-content"><span>Scroll</span><i></i></a>
    </div>
  </section>`;
}

function marquee(label) {
  const repeated = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item) => `<span>${item}</span><b aria-hidden="true">/</b>`).join("");
  return `<div class="marquee" aria-label="${marqueeItems.join(" / ")}"><div class="marquee-track" aria-hidden="true">${repeated}</div>${label ? `<span class="marquee-label">${label}</span>` : ""}</div>`;
}

function checkList(items, dark = false) {
  return `<ul class="check-list${dark ? " light-list" : ""}">${items.map((text) => `<li><span class="check-icon" aria-hidden="true">✓</span>${text}</li>`).join("")}</ul>`;
}

function serviceBand({ id, index, eyebrow, heading, paragraph, bullets, img, alt, title, theme = "cream", reverse = false }) {
  return `<section class="service-band ${theme}${reverse ? " reverse" : ""}" id="${id}">
    <div class="service-grid">
      <figure class="service-visual"><img src="${img}" alt="${alt}" loading="lazy" /><figcaption><span class="service-icon">${index === "01" ? icons.land : icons.building}</span>${title}</figcaption></figure>
      <div class="service-copy"><div class="eyebrow"><span></span>${index} · ${eyebrow}</div><h2>${heading}</h2><p>${paragraph}</p>${bullets ? checkList(bullets, theme === "navy") : ""}</div>
    </div>
  </section>`;
}

function footer() {
  return `<footer class="site-footer">
    <div class="footer-main">
      <div class="footer-brand"><a href="/" aria-label="Tharwa Infra home"><img src="${ASSETS.logo}" alt="Tharwa Infra — Real Estate" /></a><p>${footerCopy}</p></div>
      <div class="footer-column"><h2>Explore</h2><a href="/">Home</a><a href="/services">Services</a><a href="/about">About Us</a><a href="/contact">Contact</a></div>
      <div class="footer-column"><h2>Contact</h2><span>Banashankari, Bengaluru</span><a href="${phoneHref}">${phone}</a><a href="${whatsappHref}" target="_blank" rel="noreferrer">WhatsApp</a><a href="${emailHref}">help@tharwainfra.com</a></div>
    </div>
    <div class="footer-bottom"><span>© 2026 Tharwa Infra Private Limited. All rights reserved.</span><span>LAND • REAL ESTATE • AGGREGATION</span></div>
  </footer>`;
}

function servicesContent() {
  return `
    ${marquee("")}
    ${serviceBand({ id: "land-aggregators", index: "01", eyebrow: "CORE SERVICE", heading: "Turning scattered land into strategic opportunity.", paragraph: "As specialist land aggregators, we identify, negotiate and purchase multiple fragmented parcels of land from various owners — consolidating them into a single, contiguous plot ready for commercial or residential development.", bullets: ["Identification of fragmented parcels across target geographies", "Owner-level negotiation and price discovery", "Title verification and legal due diligence", "Consolidation into a single, contiguous, litigation-free plot", "Documentation, registration and post-sale handover"], img: ASSETS.land, alt: "Aerial view of consolidated land parcels", title: "Land Aggregators", theme: "cream" })}
    ${serviceBand({ id: "builders", index: "02", eyebrow: "CORE SERVICE", heading: "A trusted partner for builders — at home and abroad.", paragraph: "We bring builders and developers into projects with the right land, the right partners and the right structure — leveraging our international network to connect capital, expertise and ground presence.", bullets: ["Curated builder & developer network across India, Middle East, Canada", "Land banking for commercial, residential and mixed-use projects", "Joint-venture structuring and revenue-share partnerships", "Project advisory — from feasibility to execution", "Cross-border investor introductions"], img: ASSETS.builders, alt: "Modern commercial building construction", title: "Builders & Developers", theme: "navy", reverse: true })}
    <section class="capabilities cream">
      <div class="section-inner"><div class="eyebrow"><span></span>CAPABILITIES</div><h2>Deep expertise across every step<br class="desktop-break" /> of the transaction.</h2>
        <div class="capability-grid">
          <article><h3>Legal Compliance</h3><p>Every deal is structured for full regulatory and title compliance.</p></article>
          <article><h3>Global Network</h3><p>Direct access to builders and investors in India, Middle East, Canada.</p></article>
          <article><h3>On-Ground Expertise</h3><p>Deep in-market knowledge across four South Indian states.</p></article>
          <article><h3>Full-Cycle Advisory</h3><p>From requirement gathering to closing and post-sale support.</p></article>
        </div>
        <div class="inline-cta"><h3>Ready to explore a specific opportunity?</h3><a class="button button-outline" href="/contact">Contact Us <span aria-hidden="true">↗</span></a></div>
      </div>
    </section>
  `;
}

function processSteps() {
  const steps = [
    ["Identification", "Sourcing target parcels through on-ground networks and mapping tools."],
    ["Negotiation", "Owner-level discussions, price discovery and terms alignment."],
    ["Due Diligence", "Title verification, encumbrance checks and regulatory compliance."],
    ["Consolidation", "Structured acquisition merging parcels into a single contiguous plot."],
    ["Documentation", "Registration, mutation and handover with full compliance dossier."],
  ];
  return `<section class="process-section emerald-textured"><div class="section-inner"><div class="eyebrow"><span></span>OUR PROCESS</div><h2>Five disciplined steps to a single, clean title.</h2><div class="process-grid">${steps.map(([title, text], i) => `<article class="process-step"><span class="step-number">0${i + 1}</span><span class="step-rule"></span><h3>${title}</h3><p>${text}</p></article>`).join("")}</div></div></section>`;
}

function landContent() {
  return `
    ${marquee("")}
    <section class="overview-section cream"><div class="overview-grid"><div class="overview-heading"><div class="eyebrow"><span></span>OVERVIEW</div><h2>What land aggregation means at Tharwa.</h2></div><div class="overview-copy"><p>Tharwa Infra is a specialized real estate firm that identifies, negotiates, and purchases multiple fragmented parcels of land from various owners — consolidating them into a single, contiguous plot ready for commercial or residential development.</p><p>With in-depth knowledge of land availability across Karnataka, Telangana, Andhra Pradesh, Tamil Nadu, Kerala, the Middle East and Canada, our team combines grassroot networks with strong legal and financial expertise — so every acre we deliver is clean, contiguous and litigation-free.</p></div></div></section>
    ${processSteps()}
    <section class="deliverables-section cream"><div class="deliverables-grid"><figure><img src="${ASSETS.land}" alt="Aerial view of consolidated land parcels" loading="lazy" /></figure><div><div class="eyebrow"><span></span>DELIVERABLES</div><h2>What you receive at the end of the process.</h2>${checkList(["Consolidated title, ready for development", "Full legal & regulatory compliance dossier", "Encumbrance-free, litigation-free parcels", "Support with mutation, conversion and NOCs", "Handover with post-sale advisory", "Cross-verified on-ground survey reports"])}</div></div></section>
    <section class="closing-cta emerald-textured"><div class="cta-inner"><h2>Have a land requirement<br class="desktop-break" /> in mind?</h2><a class="button button-light" href="/contact">Talk to Our Team <span aria-hidden="true">↗</span></a></div></section>
  `;
}

function builderContent() {
  const offers = [
    ["layers", "Land Banking", "Curated inventory of contiguous plots for commercial, residential and mixed-use."],
    ["briefcase", "JV Structuring", "Joint-venture and revenue-share partnerships between landowners and builders."],
    ["helmet", "Project Advisory", "From feasibility and approvals to execution planning and vendor introductions."],
    ["globe", "Cross-Border Deals", "Investor and partner introductions across India, Middle East and Canada."],
  ];
  return `
    ${marquee("")}
    <section class="overview-section cream"><div class="overview-grid"><div class="overview-heading"><div class="eyebrow"><span></span>OVERVIEW</div><h2>A single desk for land, capital and execution.</h2></div><div class="overview-copy"><p>Tharwa Infra works alongside builders and developers to bring the right projects to life — connecting land, capital and expertise across India, the Middle East and Canada.</p><p>Whether you're seeking a large, contiguous plot for a residential township, structuring a joint venture, or entering a new market — we stay with you from the first requirement conversation to project execution and post-sale.</p></div></div></section>
    <section class="offer-section emerald-textured"><div class="section-inner"><div class="eyebrow"><span></span>WHAT WE OFFER</div><h2>Four capabilities —<br class="desktop-break" /> one partnership.</h2><div class="offer-grid">${offers.map(([iconName, title, text]) => `<article class="offer-card"><span class="offer-icon">${icons[iconName]}</span><h3>${title}</h3><p>${text}</p></article>`).join("")}</div></div></section>
    <section class="why-section navy"><div class="why-grid"><figure><img src="${ASSETS.builders}" alt="Modern commercial development under construction" loading="lazy" /><figcaption>Global Network</figcaption></figure><div class="why-copy"><div class="eyebrow"><span></span>WHY THARWA</div><h2>An international builder network, grounded locally.</h2>${checkList(["Direct network with vetted builders and developers across India", "Investor relationships in Middle East and Canada", "On-ground project support in Karnataka, Telangana, AP, Tamil Nadu, Kerala, the Middle East & Canada", "Fully compliant, structured deals — from LOI to closing", "Post-sale handholding through mutation, approvals and launch"], true)}</div></div></section>
    <section class="closing-cta emerald-textured"><div class="cta-inner"><h2>Planning your next<br class="desktop-break" /> project?</h2><a class="button button-light" href="/contact">Partner With Us <span aria-hidden="true">↗</span></a></div></section>
  `;
}

const homePage = { title: "Tharwa Infra — Land Aggregators & Real Estate Consolidation", crumbs: [], eyebrow: "LAND · REAL ESTATE · AGGREGATION", heroTitle: 'The Art of<br><em>Land Value.</em>', heroText: "Tharwa Infra transforms fragmented land parcels across Karnataka, Telangana, Andhra Pradesh, Tamil Nadu, Kerala, the Middle East, and Canada into contiguous, legally compliant land assets — legally convenient for builders, developers, and global investors." };
const aboutPage = { title: "About Us — Tharwa Infra | 20+ Years in Real Estate", crumbs: ["About Us"], eyebrow: "ABOUT US", heroTitle: 'A company with Industry leaders in tech, real estate,<br><em>mergers & acquisition.</em>', heroText: "A firm of qualified professionals across technology, real estate, administration and finance — delivering compliant, high-value assets for over two decades." };
const processPage = { title: "How We Work — Tharwa Infra | Our Process, End to End", crumbs: ["About Us", "How We Work"], eyebrow: "ABOUT · HOW WE WORK", heroTitle: 'A process that stays with you —<br><em>start to finish.</em>', heroText: "From requirement discovery to post-sale handholding, every step follows a disciplined, compliance-first path." };
const contactPage = { title: "Contact — Tharwa Infra | Bengaluru Real Estate Consultants", crumbs: ["Contact"], eyebrow: "CONTACT", heroTitle: "Let's start with a<br><em>conversation.</em>", heroText: "Reach our specialist team by phone, WhatsApp, or email — we respond within one business day." };

function homeContent() {
  const steps = [["Consultation", "Deep-dive into your requirements, geography and investment thesis."], ["Land Identification", "On-ground networks in Karnataka, Telangana, AP, Tamil Nadu, Kerala, the Middle East & Canada."], ["Aggregation", "Negotiating and consolidating fragmented parcels — legally compliant."], ["Builder Collaboration", "Partnering with our vetted builder and developer network."], ["Project Execution", "End-to-end handholding through closing and post-sale."]];
  const markets = [["Karnataka","INDIA","IN"],["Telangana","INDIA","IN"],["Andhra Pradesh","INDIA","IN"],["Tamil Nadu","INDIA","IN"],["Kerala","INDIA","IN"],["Middle East","INTERNATIONAL","AE"],["Canada","INTERNATIONAL","CA"]];
  return `<section class="home-hero" style="--home-image:url('${ASSETS.home}')"><div class="home-hero-copy"><div class="home-eyebrow"><span></span>LAND · REAL ESTATE · AGGREGATION</div><h1>The Art of<br><em>Land Value.</em></h1><p>${homePage.heroText}</p><div class="hero-actions"><a class="button button-light" href="/contact">Start a Conversation <span>↗</span></a><a class="button home-outline" href="/services">Our Services <span>↗</span></a></div><a class="scroll-cue" href="#page-content"><span>Scroll</span><i></i></a></div></section>
    ${marquee("")}
    <section class="home-stats cream"><div class="section-inner"><div class="eyebrow"><span></span>WHO WE ARE</div><h2>Legacy in Numbers.</h2><p class="home-intro">A firm born from a passion for effortless real estate — technology, land, administration and finance professionals delivering compliant assets for corporates, conglomerates and individuals worldwide.</p><div class="stats-grid"><article><strong data-count="20" data-suffix="+">0+</strong><span>YEARS OF EXPERTISE</span></article><article><strong data-count="5" data-suffix="">0</strong><span>INDIAN STATES</span></article><article><strong data-count="3" data-suffix="">0</strong><span>CONTINENTS SERVED</span></article><article><strong data-count="100" data-suffix="%">0%</strong><span>LEGAL COMPLIANCE</span></article></div></div></section>
    <section class="home-expertise navy"><div class="section-inner"><div class="eyebrow"><span></span>EXPERTISE</div><h2>Two disciplines. One vision.</h2><div class="expertise-grid"><article><img src="${ASSETS.land}" alt="Land Aggregators" loading="lazy"><div><span>01 — 02</span><h3>Land Aggregators</h3><p>Identifying, negotiating and consolidating fragmented land parcels into a single, contiguous, legally compliant plot ready for large-scale development.</p><a href="/services/land-aggregators">Learn More ↗</a></div></article><article><img src="${ASSETS.builders}" alt="Builders & Developers" loading="lazy"><div><span>02 — 02</span><h3>Builders & Developers</h3><p>End-to-end collaboration — from land acquisition and due diligence to project structuring and international partnerships.</p><a href="/services/builders">Learn More ↗</a></div></article></div></div></section>
    <section class="home-method cream"><div class="section-inner"><div class="eyebrow"><span></span>THE METHODOLOGY</div><h2>Our Disciplined Approach.</h2><div class="timeline-list">${steps.map(([t,p],i)=>`<article class="timeline-step"><span class="timeline-number">0${i+1}</span><div><h3>${t}</h3><p>${p}</p></div></article>`).join("")}</div></div></section>
    <section class="home-markets cream"><div class="section-inner"><div class="eyebrow"><span></span>WHERE WE OPERATE</div><h2>Key Micro-Markets.</h2><p class="home-intro">A tightly held network spanning five South Indian states and two international corridors — every parcel backed by grassroot presence.</p><div class="markets-list">${markets.map(([n,c,code],i)=>`<article><span class="market-number">0${i+1}</span><h3>${n}</h3><span class="market-region">${c}</span><b>${code}</b></article>`).join("")}</div></div></section>
    <section class="closing-cta emerald-textured"><div class="cta-inner"><div class="eyebrow"><span></span>LET'S BUILD TOGETHER</div><h2>Ready to Secure<br> Your Future?</h2><p>Tharwa remains with you — from understanding requirements to closing the deal and post-sale handholding.</p><a class="button button-light" href="/contact">Inquire Privately <span>↗</span></a></div><p class="cta-caption">Tharwa Infra · Excellence in Aggregation</p></section>`;
}

function aboutContent() {
  const principles = [["Vision","To be South India's most trusted partner for land consolidation and real estate advisory — delivering legally compliant, high-value plots for the next generation of builders and investors."],["Mission","To make real estate simple — guiding clients from requirement to closing and beyond, with transparency, expertise and a global perspective."],["Our Values","Integrity, deep local knowledge, cross-border relationships and unwavering client focus — from the first conversation to post-sale support."],["What Sets Us Apart","In-depth knowledge of land availability in Karnataka, Telangana, AP, Tamil Nadu, Kerala, Middle East & Canada combined with strong exposure to the best commercial deals."]];
  const people = [[ASSETS.cfo,"Chandrashekar Reddy Kalyuvayi","DIRECTOR & CFO","An FCA and US-CPA with 30 years of extensive experience — 17 of them in real estate. He has driven financial excellence across the real estate space through strategic finance leadership and effective operational partnering, always aligned with the company's mission, vision, values, goals and ethics."],[ASSETS.mohan,"Mohan D. C","DIRECTOR — MERGERS & ACQUISITIONS","Mohan brings deep, on-ground knowledge of land across southern India — survey records, title lineage, zoning and conversion nuances. His relationships with farmers, individual landowners and corporates have led to multiple successful aggregations of fragmented parcels into clean, contiguous holdings."],[ASSETS.khushi,"Khushi Khanagavi","DIRECTOR & HEAD — HR & OPERATIONS","Khushi leads Human Resources and Operations at Tharwa Infra — building a people-first culture, hiring and nurturing specialist talent, and instilling process discipline so that every client engagement is delivered with precision, accountability and care."]];
  const steps=[["Consultation","Deep-dive into your requirements, geography and investment thesis."],["Land Identification","Leveraging our on-ground networks in Karnataka, Telangana, AP, Tamil Nadu, Kerala, Middle East & Canada."],["Aggregation","Negotiating and consolidating fragmented parcels — legally compliant."],["Builder Collaboration","Partnering with our vetted builder & developer network worldwide."],["Project Execution & Handholding","End-to-end support through closing and post-sale."]];
  return `${marquee("")}<section class="overview-section cream"><div class="overview-grid"><div class="overview-heading"><div class="eyebrow"><span></span>OUR STORY</div><h2>Built by professionals who've worked worldwide.</h2></div><div class="overview-copy"><p>Tharwa Infra was formed by a group of highly qualified professionals in the field of Technology, Real Estate, Administrative Services and Chartered Accountancy — professionals who have worked worldwide and at grassroot levels in setting up infrastructure for commercial and residential purposes.</p><p>Well respected in the society and well connected across the globe, Tharwa was born out of the passion of these professionals to make it easy for corporates, business conglomerates and individuals to get their real estate needs sorted in a smooth manner — achieving legally compliant real estate spaces.</p><blockquote>“Tharwa is a specialized real estate professional firm that identifies, negotiates, and purchases multiple, fragmented parcels of land — consolidating them into a single, contiguous plot.”</blockquote></div></div></section>
  <section class="principles-section emerald-textured"><div class="section-inner"><div class="eyebrow"><span></span>WHAT DRIVES US</div><h2>Principles that shape every deal we touch.</h2><div class="principles-grid">${principles.map(([t,p],i)=>`<article><span>0${i+1}</span><h3>${t}</h3><p>${p}</p></article>`).join("")}</div></div></section>
  <section class="leader-section cream"><div class="leader-grid"><figure><img src="${ASSETS.chairman}" alt="Thanuj Madanakesari, Chairman & Managing Director" loading="lazy"></figure><div><div class="eyebrow"><span></span>LEADERSHIP</div><h2>Led by professionals with global grounding.</h2><span class="role-label">CHAIRMAN & MANAGING DIRECTOR</span><h3>Thanuj Madanakesari</h3><p>Thanuj Madanakesari comes with over 30 years of experience in the Land Aggregation, Real Estate and Technology sectors. Educated in the US and having worked in leadership positions across India, the US, Canada, Japan, Europe, the Middle East and South Asia.</p><p>He specializes in guaranteed customer success with a proven track record. In his current role, Thanuj is dedicated to delivering customer value — ensuring high-quality results and client satisfaction. Outside the office, he enjoys deepening spiritual values, wildlife safaris and music.</p><div class="leader-stats"><span><b>30+</b>YEARS OF EXPERIENCE</span><span><b>5</b>STATES OF OPERATION</span><span><b>3</b>CONTINENTS SERVED</span></div></div></div></section>
  <section class="team-section cream"><div class="section-inner"><div class="eyebrow"><span></span>OUR TEAM</div><h2>The people behind every deal.</h2><div class="team-grid">${people.map(([img,n,r,p])=>`<article><img src="${img}" alt="${n}, ${r}" loading="lazy"><div><span class="role-label">${r}</span><h3>${n}</h3><p>${p}</p></div></article>`).join("")}</div></div></section>
  <section class="home-method emerald-textured"><div class="section-inner"><div class="eyebrow"><span></span>HOW WE WORK</div><h2>From understanding requirements to post-sale handholding.</h2><div class="process-grid">${steps.map(([t,p],i)=>`<article class="process-step"><span class="step-number">0${i+1}</span><span class="step-rule"></span><h3>${t}</h3><p>${p}</p></article>`).join("")}</div><a class="button button-light" href="/about/how-we-work">Learn How We Work <span>↗</span></a></div></section>
  <section class="closing-cta cream"><div class="cta-inner"><h2>Ready to work with us?</h2><p>Let's understand your requirements and explore how Tharwa can help.</p><a class="button button-outline" href="/contact">Get in Touch <span>↗</span></a></div></section>`;
}

function howWeWorkContent() {
  const steps=[["Consultation","We start by deeply understanding your requirements, geography, budget and investment thesis."],["Land Identification","Leveraging our on-ground networks across Karnataka, Telangana, Andhra Pradesh, Tamil Nadu, Kerala, the Middle East and Canada."],["Aggregation","Negotiating with owners, verifying titles and consolidating fragmented parcels — legally and cleanly."],["Builder Collaboration","Bringing in our vetted builder and developer network — locally and internationally."],["Project Execution & Post-Sale","End-to-end support through closing, mutation, approvals, and long-term handholding."]];
  const values=[["Clarity First","Every stage is documented, discussed and signed off before we move forward."],["Compliance Always","Deals are structured for full legal and regulatory compliance — no shortcuts."],["Long-Term Relationships","We stay with you beyond closing — advisory, mutation and follow-through."]];
  return `${marquee("")}<section class="overview-section cream"><div class="overview-grid"><div class="overview-heading"><div class="eyebrow"><span></span>OUR APPROACH</div><h2>We remain with our clients through every stage.</h2></div><div class="overview-copy"><p>Tharwa remains with the client from understanding their requirements to closing the deal — and post-sale handholding. Strong exposure to the best commercial deals in the region helps our clients rely on us confidently and secure fantastic business outcomes.</p><p>Our five-step process brings clarity to every engagement, and our team stays accountable long after the transaction closes.</p></div></div></section>
  <section class="home-method emerald-textured"><div class="section-inner"><div class="eyebrow"><span></span>THE FIVE STEPS</div><h2>Meticulous. Transparent. Client-first.</h2><div class="process-grid">${steps.map(([t,p],i)=>`<article class="process-step"><span class="step-number">0${i+1}</span><span class="step-rule"></span><h3>${t}</h3><p>${p}</p></article>`).join("")}</div></div></section>
  <section class="principles-section cream"><div class="section-inner"><div class="eyebrow"><span></span>PRINCIPLES</div><h2>The ideas that guide every engagement.</h2><div class="principles-grid three">${values.map(([t,p],i)=>`<article><span>0${i+1}</span><h3>${t}</h3><p>${p}</p></article>`).join("")}</div></div></section>
  <section class="closing-cta emerald-textured"><div class="cta-inner"><h2>Let's talk about your requirement.</h2><a class="button button-light" href="/contact">Start with Consultation <span>↗</span></a></div></section>`;
}

function contactContent() {
  return `${marquee("")}<section class="contact-section cream"><div class="section-inner"><div class="eyebrow"><span></span>REACH US</div><h2>Four ways to get in touch.</h2><p class="contact-intro">Our team responds within one business day. For urgent enquiries, WhatsApp or call us directly.</p><div class="contact-layout"><div class="contact-options"><a href="tel:9910225015"><span>CALL</span><b>+91 99102 25015</b><i>↗</i></a><a href="https://wa.me/919910225015" target="_blank" rel="noreferrer"><span>WHATSAPP</span><b>+91 99102 25015</b><i>↗</i></a><a href="mailto:help@tharwainfra.com"><span>EMAIL</span><b>help@tharwainfra.com</b><i>↗</i></a><a href="https://maps.google.com/?q=Banashankari,Bengaluru" target="_blank" rel="noreferrer"><span>OFFICE</span><b>Banashankari, Bengaluru</b><i>↗</i></a></div><form class="contact-form" action="/contact" method="get"><div class="eyebrow"><span></span>ENQUIRY FORM</div><h3>Send us a message</h3><label>FULL NAME<input name="name" type="text" required></label><label>EMAIL<input name="email" type="email" required></label><label>PHONE<input name="phone" type="tel"></label><label>INTERESTED IN<input name="topic" type="text" placeholder="Land aggregation, builder collaboration…"></label><label class="wide">MESSAGE<textarea name="message" rows="4" required></textarea></label><button class="button button-light" type="submit">Send Message <span>↗</span></button><p class="form-feedback" role="status" aria-live="polite"></p></form></div></div></section><section class="contact-map emerald-textured"><div><div class="eyebrow"><span></span>VISIT US</div><h2>Banashankari, Bengaluru</h2><a class="button button-light" href="https://maps.google.com/?q=Banashankari,Bengaluru" target="_blank" rel="noreferrer">Open in Google Maps →</a></div></section>`;
}

function render() {
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  let page, body;
  if (path === "/services") { page = servicePage; body = servicesContent(); }
  else if (path === "/services/land-aggregators") { page = landPage; body = landContent(); }
  else if (path === "/services/builders") { page = buildersPage; body = builderContent(); }
  else if (path === "/") { page = homePage; body = homeContent(); }
  else if (path === "/about") { page = aboutPage; body = aboutContent(); }
  else if (path === "/about/how-we-work") { page = processPage; body = howWeWorkContent(); }
  else if (path === "/contact") { page = contactPage; body = contactContent(); }
  else { page = { title: "Page not found — Tharwa Infra", crumbs: [], eyebrow: "404", heroTitle: "Page not found.", heroText: "The page you requested could not be found." }; body = `<section class="closing-cta"><div class="cta-inner"><a class="button button-light" href="/">Return Home <span>↗</span></a></div></section>`; }
  document.title = page.title;
  document.body.classList.toggle("is-home", path === "/");
  document.body.classList.add("motion");
  const pageMarkup = page.heroTitle && path !== "/"
    ? `<main class="route-main">${hero(page)}<div id="page-content">${body}</div></main>`
    : body;
  document.getElementById("app").innerHTML = `${header(path)}${pageMarkup}${footer()}`;
  bindInteractions();
  pageAnimations();
}

function bindInteractions() {
  const menuButton = document.querySelector(".mobile-toggle");
  const mobileNav = document.querySelector(".mobile-nav");
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    mobileNav.hidden = !open;
    document.body.classList.toggle("nav-open", open);
  });
  document.querySelectorAll(".nav-menu-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const parent = button.closest(".nav-menu");
      const open = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", String(open));
      parent.classList.toggle("open", open);
    });
  });
  const form = document.querySelector(".contact-form");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    form.querySelector(".form-feedback").textContent = "Thank you. Your message is ready for our team.";
    form.reset();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      document.querySelectorAll(".nav-menu.open").forEach((menu) => {
        menu.classList.remove("open"); menu.querySelector("button")?.setAttribute("aria-expanded", "false");
      });
      if (menuButton.getAttribute("aria-expanded") === "true") menuButton.click();
    }
  });
}

function pageAnimations() {
  const isHome = document.body.classList.contains("is-home");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = document.querySelector(".site-header");
  if (isHome) {
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  const homeGroups = [
    ".home-stats .section-inner > :not(.stats-grid)", ".stats-grid article",
    ".home-expertise .section-inner > :not(.expertise-grid)", ".expertise-grid article",
    ".home-method .section-inner > :not(.timeline-list)", ".timeline-step",
    ".home-markets .section-inner > :not(.markets-list)", ".markets-list article",
    ".closing-cta .cta-inner > *",
  ];
  const innerGroups = [
    ".overview-heading > *", ".overview-copy > *", ".service-visual", ".service-copy > *",
    ".section-inner > .eyebrow", ".section-inner > h2", ".section-inner > p", ".capability-grid article",
    ".process-step", ".offer-card", ".principles-grid article", ".leader-grid > figure", ".leader-grid > div > *",
    ".team-grid article", ".deliverables-grid > *", ".why-grid > *", ".check-list li", ".contact-options a",
    ".contact-form", ".inline-cta", ".cta-inner > *", ".contact-map > div > *", ".home-method > .section-inner > .button",
  ];
  const groups = isHome ? homeGroups : innerGroups;
  const targets = [];
  const seen = new Set();
  groups.forEach((selector) => {
    document.querySelectorAll(selector).forEach((el, i) => {
      if (seen.has(el)) return;
      seen.add(el);
      el.setAttribute("data-reveal", "");
      el.style.setProperty("--d", `${Math.min(i, 7) * 0.09}s`);
      targets.push(el);
    });
  });
  document.querySelectorAll(".leader-stats b").forEach((b) => {
    const n = parseInt(b.textContent, 10);
    if (!Number.isNaN(n)) { b.dataset.count = n; b.dataset.suffix = b.textContent.replace(String(n), ""); b.textContent = "0" + b.dataset.suffix; }
  });
  const lines = [...document.querySelectorAll(".timeline-list")];

  const countUp = (el) => {
    const end = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    if (reduce) { el.textContent = end + suffix; return; }
    const start = performance.now();
    const duration = 1800;
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - t, 3))) + suffix;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const show = (el) => {
    el.classList.add("in");
    if (el.hasAttribute("data-reveal")) setTimeout(() => { el.removeAttribute("data-reveal"); el.classList.remove("in"); el.style.removeProperty("--d"); }, 2200);
    el.querySelectorAll("[data-count]").forEach(countUp);
  };
  if (reduce || !("IntersectionObserver" in window)) {
    targets.concat(lines).forEach(show);
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      show(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
  targets.concat(lines).forEach((el) => observer.observe(el));
}

render();
