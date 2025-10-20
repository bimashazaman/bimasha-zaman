import './App.css'

const formatCertificateLabel = (filepath, index) => {
  const filename = filepath.split('/').pop() || `certificate-${index + 1}`
  const cleaned = filename.replace(/\.[^.]+$/, '').replace(/^\d+\./, '').replace(/[-_]/g, ' ').trim()
  if (!cleaned) return `Certificate ${index + 1}`
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1)
}

const CERTIFICATE_FILES = [
  '1.20e3d98b8cf39539c9ef.png',
  '2.16d6ccc765ca41a80428.png',
  '3.d03d29e722cd00a11690.png',
  '4.3249ef6855871b473ebf.png',
  '6.00c5222b470012f7aefd.png',
  '7.3933d6cf17fdd42fe596.png',
  '8.b984e790375da0acf248.png',
  '9.94f939a0d0c950dffe24.png',
  '10.ed24838f7d2c361ec3b2.png',
  '11.c6d3e8da85b121563b30.png',
  '12.8b227153b332ca707540.png',
  '13.fb1690d903eadbac316c.jpeg',
  '14.92549749bee833550b2b.jpeg',
  '15.08c79f81a12a1bb9ad3f.jpeg',
  '16.165019dab56598a5ad68.jpeg',
  '17.2e48940e1a3c24660a25.jpeg',
  '18.6e33a5d34ee34cc765bb.jpeg',
  '19.6cf422b9591f28dcc523.jpeg',
  '20.751e2626a7d38841611f.jpeg',
  '21.7a52ac7ec043bc8d00eb.jpeg',
  '22.5adfa3b59ced3db203c7.jpeg',
  '23.78d162531704b2f4a011.jpeg',
  '24.dc6d11a86e66f1112c3d.jpeg',
  '25.0b9d8192463d5bbe4925.jpeg',
  '26.eff1a91f2a25614dce66.jpeg',
  '27.8676d8d46d008a79ac7e.jpeg',
  '28.d31a78d9d1b173fe3695.jpeg',
  '29.9e78ef0aa8159577218d.jpeg',
  '30.368c3a7114348112aa02.jpeg',
  '31.d554ff25ed3ad206936c.jpeg',
  '32.331c3f7adb586a3b00dc.jpeg',
  '33.6f0dda157d73d41551e9.jpeg',
  '34.d5669db6f3550fc4b98a.jpeg',
  '35.9d05e817acf5547d3343.jpeg',
  '36.00ac0840cf7ca3c5708d.jpeg',
  '37.f143a76ff1d807f8ed7f.jpeg',
  '38.d4ad22dbe79f5d3b2122.jpeg',
  '39.a696103a331209cb426e.jpeg',
  '40.ca089f967b65aa3988bd.jpeg',
  '41.97687f880daac73c5002.jpeg',
  '200.09631168674ad449c755.png',
]

const CERTIFICATES = CERTIFICATE_FILES.slice(0, 18).map((filename, index) => ({
  src: `/certificates/${filename}`,
  label: formatCertificateLabel(filename, index),
}))

const HERO = {
  eyebrow: 'Principal full-stack engineer & product partner',
  headline: 'Shipping dependable software that earns trust on day one.',
  description:
    'I translate ambiguous product goals into measurable outcomes—pairing user research, lean experimentation, and resilient engineering to create software executives can bet the roadmap on.',
  highlight: 'Currently helping founders introduce AI-first features without trading off reliability or compliance.',
  ctaPrimary: { label: 'See the work in market', href: '#projects' },
  ctaSecondary: { label: 'Review the approach', href: '#process' },
  stats: [
    { label: 'Roadmaps delivered', value: '10 yrs' },
    { label: 'Launches in production', value: '45+' },
    { label: 'Retention uplift', value: '30%' },
    { label: 'Teams guided', value: '60+' },
  ],
}

const ACHIEVEMENTS = [
  {
    title: 'Revenue-ready launches',
    copy: 'Own end-to-end delivery for SaaS, fintech, and AI experiences that now serve 1M+ users with <0.1% incident rates.',
  },
  {
    title: 'Product strategy with proof',
    copy: 'Convert fuzzy business goals into battle-tested roadmaps that unlock new ARR, retention, and stickier customer journeys.',
  },
  {
    title: 'Operational calm at scale',
    copy: 'Introduce design systems, analytics, and agile rituals that cut release risk, reduce costs, and keep uptime at 99.9%.',
  },
  {
    title: 'Teams that stay sharp',
    copy: 'Coach engineers and PMs through modern architecture, observability, and documentation habits that compound after launch.',
  },
]

const STORY_CHAPTERS = [
  {
    year: '2013',
    title: 'Curiosity sparks the first build',
    copy: 'Disassembled a family laptop in Dhaka, taught myself HTML, and launched classmates’ stories so their voices reached beyond the classroom.',
  },
  {
    year: '2016',
    title: 'Freelance to founders',
    copy: 'Partnered with early-stage teams to ship brands, community platforms, and MVPs—learning how to uncover the story behind every feature request.',
  },
  {
    year: '2019',
    title: 'Design systems & scale',
    copy: 'Integrated UX research, design systems, and engineering workflows for startups so releases stayed fast without breaking trust.',
  },
  {
    year: '2021',
    title: 'Global product leadership',
    copy: 'Guided distributed squads across time zones—modernizing SaaS stacks, aligning KPIs with leadership, and introducing calm delivery rituals.',
  },
  {
    year: '2023',
    title: 'Enterprise reliability & AI',
    copy: 'Led modernization programs with observability, security audits, and AI-assisted experiences that respected compliance and uptime.',
  },
  {
    year: '2024',
    title: 'Partnering with visionaries',
    copy: 'Co-founded VaryGen and now advise founders as a hands-on product partner—bridging strategy, engineering, and team enablement.',
  },
]

const ABOUT = {
  title: 'Building products that earn executive confidence and user love.',
  paragraphs: [
    'I’m Bimasha Zaman—a principal full-stack engineer and product strategist. For a decade I’ve led teams in shipping products that blend delightful UX with measurable business impact.',
    'From first prototype to production rollout, I anchor decisions in customer insights, analytics, and operational guardrails so the product keeps scaling long after launch.',
  ],
  quote: '“Great software should feel as trusted as the roadmap behind it—clear, honest, and easy to scale.”',
}

const SKILLS = [
  {
    category: 'Product direction',
    items: ['North-star roadmapping', 'Board-ready storytelling', 'Experimental frameworks', 'Voice-of-customer synthesis'],
  },
  {
    category: 'Experience design',
    items: ['End-to-end journey mapping', 'Inclusive interface systems', 'Design system stewardship', 'Conversion-led narratives'],
  },
  {
    category: 'Full-stack engineering',
    items: ['React, Next.js, Vite', 'Node.js, Python, Laravel', 'TypeScript, GraphQL, REST', 'Edge & cloud architectures (AWS · GCP)'],
  },
  {
    category: 'Delivery excellence',
    items: ['Rapid prototyping', 'Agile leadership', 'Cross-timezone delivery', 'Team mentoring & enablement'],
  },
]

const EXPERIENCES = [
  {
    period: 'Aug 2023 — Present',
    role: 'Founder & CEO',
    company: 'VaryGen Corp Limited · United Kingdom',
    summary:
      'Building an AI-driven innovation studio delivering predictive analytics products, automation systems, and venture-ready launches.',
  },
  {
    period: 'Dec 2023 — Present',
    role: 'Full Stack Software Engineer',
    company: 'Life Coach Hub · United States',
    summary:
      'Modernized a high-traffic coaching platform with React and Laravel—integrating security audits and elevating UX for global practitioners.',
  },
  {
    period: 'Sep 2023 — Apr 2024',
    role: 'Software Engineer',
    company: 'My SaaS Team · Australia',
    summary:
      'Directed six product squads across React, Next.js, and Python with shared design systems, performance patterns, and delivery rituals.',
  },
  {
    period: 'Nov 2022 — Nov 2023',
    role: 'Senior Software Engineer',
    company: 'Gjiganti · Finland',
    summary:
      'Launched cloud-native marketplaces, balancing PostgreSQL depth with playful interactions that increased retention.',
  },
  {
    period: 'Sep 2022 — Aug 2023',
    role: 'Lead Software Engineer',
    company: 'Evolov · Norway',
    summary:
      'Directed a Next.js and Django rebuild that increased user engagement by 30%, revenue by 20%, and reduced release cycles by 25%.',
  },
  {
    period: 'Nov 2022 — Jul 2023',
    role: 'Senior Software Engineer',
    company: 'Poker Social Ltd · India',
    summary:
      'Delivered React Native and Laravel products with advanced security, real-time analytics, and resilient infrastructure.',
  },
  {
    period: 'Oct 2022 — Feb 2023',
    role: 'Senior Software Engineer',
    company: 'AdmissionPedia · India',
    summary:
      'Led Next.js development to simplify admissions workflows while mentoring teams and accelerating product velocity.',
  },
  {
    period: 'May 2022 — Aug 2022',
    role: 'Full Stack Software Engineer',
    company: '2expedition · Armenia',
    summary:
      'Crafted immersive travel experiences with end-to-end web apps, agile delivery, and story-led content journeys.',
  },
  {
    period: 'Jan 2022 — Jul 2022',
    role: 'Software Engineer',
    company: 'Npmcode LLC · Pakistan',
    summary:
      'Guided startup teams through engineering best practices, GTM strategy, and scalable SaaS architectures.',
  },
  {
    period: '2015 — 2019',
    role: 'Mentor & Strategist',
    company: 'Tech Expert · Bangladesh',
    summary:
      'Empowered emerging developers through community mentorship, inclusive programming, and real-world project coaching.',
  },
]

const PROJECTS = [
  {
    title: 'PixGround · Creative Platform',
    description: 'Scaled a creative marketplace serving 1M+ assets monthly with sub-second browsing and automated publication flows.',
    stack: ['React', 'Tailwind CSS', 'Cloudflare'],
    link: 'https://pixground.com/',
  },
  {
    title: 'Fineas · Financial OS',
    description: 'Redesigned finance tooling into an insight hub that blends automation with transparent analytics for global households.',
    stack: ['TypeScript', 'React', 'PostgreSQL'],
    link: 'https://fineas.io/',
  },
  {
    title: 'Life Coach Hub · Coaching Cloud',
    description: 'Rebuilt scheduling, billing, and engagement experiences—from security audits to UX polish—to keep thousands of coaches in sync.',
    stack: ['React', 'Laravel', 'Stripe'],
    link: 'https://coaching-software.lifecoachhub.com/',
  },
  {
    title: 'VaryGen · AI Decision Studio',
    description: 'Built an AI-backed decision studio that fuses data storytelling with automation to guide executive planning.',
    stack: ['Next.js', 'TypeScript', 'AWS'],
    link: 'https://varygen.com/',
  },
  {
    title: 'AdmissionPedia · EdTech Platform',
    description: 'Streamlined global admissions with guided workflows, curated content, and transparent progress tracking for every learner.',
    stack: ['Next.js', 'Laravel', 'MySQL'],
    link: 'https://admissionpedia.com/',
  },
  {
    title: 'Evolov · Talent Marketplace',
    description: 'Launched a behavioral-science marketplace that matches high-caliber talent with growth-stage teams.',
    stack: ['Node.js', 'Next.js', 'AWS'],
    link: 'https://evolov.com/',
  },
]

const TESTIMONIALS = [
  {
    name: 'Simon Ogilvie-Lee',
    quote:
      '“Bimasha turned a moving target into a revenue-ready platform—shipping fast without sacrificing stability or brand fidelity.”',
  },
  {
    name: 'N Yeran Ian',
    quote:
      '“We expected two hires. Bimasha covered engineering, product, and launch planning with a calm, executive-ready approach.”',
  },
  {
    name: 'Aqdas',
    quote:
      '“She jumped into a critical release, closed the gaps with precision, and kept leadership informed every step of the way.”',
  },
  {
    name: 'Maruf Sayed',
    quote:
      '“Always pairing innovation with reliability—she pushed the technical vision while preserving our SLAs and security posture.”',
  },
  {
    name: 'Florian Uhlmann',
    quote:
      '“She reframed our requirements into outcomes the C-suite could trust, then shipped at a tempo our partners loved.”',
  },
  {
    name: 'Rose Malley',
    quote:
      '“Clear communication, disciplined delivery, and complex releases landed ahead of schedule—couldn’t ask for better partnership.”',
  },
  {
    name: 'Dipto Dutta',
    quote:
      '“Bimasha brings diligence, fast feedback loops, and a deep sense of ownership. Collaboration stayed effortless.”',
  },
  {
    name: 'Sunaram',
    quote:
      '“Exceptional front-end expertise wrapped in calm leadership. We’d bring her in again on any strategic build.”',
  },
]

const PROCESS = {
  heading: 'The collaboration path from kickoff to measurable impact.',
  steps: [
    {
      title: '01 · Listen & align',
      copy: 'We unpack business goals, constraints, and user signals to define the KPIs that matter to your executive team.',
    },
    {
      title: '02 · Prototype & prove',
      copy: 'Low-risk experiments validate UX and technical bets early so stakeholders see value before major investment.',
    },
    {
      title: '03 · Build & harden',
      copy: 'We turn validated direction into production-grade software with accessibility, observability, and security baked in.',
    },
    {
      title: '04 · Launch & operationalize',
      copy: 'Release planning, analytics, and iteration loops keep adoption climbing and teams confident after go-live.',
    },
  ],
}

const CONTACT = {
  blurb:
    'Looking for a build partner who can translate strategy into shipped software with guardrails? Let’s dig in. Expect transparent communication, crisp execution, and enterprise-friendly velocity.',
  email: 'bimashazaman1234@gmail.com',
  location: 'Collaborating with global product teams',
  socials: [
    { label: 'LinkedIn', href: 'https://linkedin.com/in/bimasha-zaman' },
    { label: 'GitHub', href: 'https://github.com/bimashazaman' },
  ],
}

function App() {
  return (
    <div className="app">
      <header className="hero" id="home">
        <nav className="nav" aria-label="Primary">
          <div className="nav__inner">
            <ul className="nav__links">
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#skills">Capabilities</a>
              </li>
              <li>
                <a href="#process">Process</a>
              </li>
              <li>
                <a href="#story">Origins</a>
              </li>
              <li>
                <a href="#experience">Journey</a>
              </li>
              <li>
                <a href="#projects">Projects</a>
              </li>
              {CERTIFICATES.length > 0 && (
                <li>
                  <a href="#certificates">Certificates</a>
                </li>
              )}
              <li>
                <a href="#testimonials">Voices</a>
              </li>
            </ul>
            <a className="nav__cta" href="#contact">
              Partner with Bimasha
            </a>
          </div>
        </nav>
        <div className="hero__layout">
          <div className="hero__intro">
            <p className="hero__name">Bimasha Zaman</p>
            <p className="hero__eyebrow">{HERO.eyebrow}</p>
            <h1>{HERO.headline}</h1>
            <p className="hero__description">{HERO.description}</p>
            <div className="hero__actions">
              <a className="btn btn--primary" href={HERO.ctaPrimary.href}>
                {HERO.ctaPrimary.label}
              </a>
              <a className="btn btn--secondary" href={HERO.ctaSecondary.href}>
                {HERO.ctaSecondary.label}
              </a>
            </div>
            <p className="hero__highlight">{HERO.highlight}</p>
          </div>
          <ul className="hero__stats" role="list">
            {HERO.stats.map((stat) => (
              <li key={stat.label} className="stat">
                <span className="stat__value">{stat.value}</span>
                <span className="stat__label">{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <main>
        <section className="section impact" aria-label="Impact highlights">
          <div className="section__heading">
            <p className="section__eyebrow">Highlights</p>
            <h2>Business outcomes delivered through product craft.</h2>
          </div>
          <div className="impact__grid">
            {ACHIEVEMENTS.map((item) => (
              <article key={item.title} className="impact-card">
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="section">
          <div className="section__heading">
            <p className="section__eyebrow">About</p>
            <h2>{ABOUT.title}</h2>
          </div>
          <div className="about__content">
            {ABOUT.paragraphs.map((copy, index) => (
              <p key={index}>{copy}</p>
            ))}
          </div>
          <blockquote className="about__quote">{ABOUT.quote}</blockquote>
        </section>

        <section id="skills" className="section">
          <div className="section__heading">
            <p className="section__eyebrow">Capabilities</p>
            <h2>A balanced mix of strategy, design, code, and care.</h2>
          </div>
          <div className="skills__grid">
            {SKILLS.map((skill) => (
              <article key={skill.category} className="skill-card">
                <div className="skill-card__halo" aria-hidden="true" />
                <h3>{skill.category}</h3>
                <ul>
                  {skill.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="process" className="section section--alt">
          <div className="section__heading">
            <p className="section__eyebrow">Process</p>
            <h2>{PROCESS.heading}</h2>
          </div>
          <div className="process">
            {PROCESS.steps.map((step) => (
              <article key={step.title} className="process__step">
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="story" className="section section--alt" aria-label="Life story">
          <div className="section__heading">
            <p className="section__eyebrow">Origins</p>
            <h2>From curious kid in 2013 to trusted product partner today.</h2>
          </div>
          <div className="story">
            {STORY_CHAPTERS.map((chapter) => (
              <article key={chapter.year} className="story__chapter">
                <span className="story__year">{chapter.year}</span>
                <h3>{chapter.title}</h3>
                <p>{chapter.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section section--alt">
          <div className="section__heading">
            <p className="section__eyebrow">Journey</p>
            <h2>Every role taught me how to keep products warm and clear.</h2>
          </div>
          <div className="timeline">
            {EXPERIENCES.map((experience) => (
              <article key={`${experience.period}-${experience.company}`} className="timeline__item">
                <span className="timeline__period">{experience.period}</span>
                <h3>
                  {experience.role} · {experience.company}
                </h3>
                <p>{experience.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <div className="section__heading">
            <p className="section__eyebrow">Signature Work</p>
            <h2>Projects where careful listening met reliable delivery.</h2>
          </div>
          <div className="projects__grid">
            {PROJECTS.map((project) => (
              <article key={project.title} className="project-card">
                <div className="project-card__body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                <div className="project-card__footer">
                  <ul className="project-card__stack">
                    {project.stack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                  <a href={project.link} target="_blank" rel="noreferrer" className="project-card__link">
                    Visit site
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {CERTIFICATES.length > 0 && (
          <section id="certificates" className="section section--alt" aria-label="Professional certificates">
            <div className="section__heading">
              <p className="section__eyebrow">Credentials</p>
              <h2>Proof of continuous learning and trusted delivery.</h2>
            </div>
            <div className="certificate-showcase">
              <div className="certificate-showcase__intro">
                <p>
                  From AWS architecture to UX research, these credentials back up the craft. They show the rigor, security,
                  and care I bring to every build.
                </p>
              </div>
              <div className="certificate-carousel" role="presentation">
                <div className="certificate-carousel-inner" role="list">
                  {CERTIFICATES.map((certificate) => (
                    <a
                      key={certificate.label}
                      className="certificate-card"
                      href={certificate.src}
                      target="_blank"
                      rel="noreferrer"
                      role="listitem"
                    >
                      <div className="certificate-card__frame">
                        <img src={certificate.src} alt={certificate.label} loading="lazy" />
                        <div className="certificate-card__glow" aria-hidden="true" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        <section id="testimonials" className="section section--alt">
          <div className="section__heading">
            <p className="section__eyebrow">Voices</p>
            <h2>Words from teams who trusted me with their product story.</h2>
          </div>
          <div className="testimonials">
            {TESTIMONIALS.map((testimonial) => (
              <figure key={testimonial.name} className="testimonial">
                <div className="testimonial__glow" aria-hidden="true" />
                <blockquote>{testimonial.quote}</blockquote>
                <figcaption>
                  <span>{testimonial.name}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="contact" className="section section--contact">
          <div className="section__heading">
            <p className="section__eyebrow">Collaborate</p>
            <h2>Let’s co-author your next breakout moment.</h2>
          </div>
          <div className="contact">
            <div className="contact__details">
              <p>{CONTACT.blurb}</p>
              <ul>
                <li>
                  <span>Email</span>
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </li>
                <li>
                  <span>Location</span>
                  <p>{CONTACT.location}</p>
                </li>
                <li>
                  <span>Social</span>
                  <div className="contact__social">
                    {CONTACT.socials.map((social) => (
                      <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                        {social.label}
                      </a>
                    ))}
                  </div>
                </li>
              </ul>
            </div>
            <div className="contact__cta">
              <h3>Tell me what you’re building.</h3>
              <p>
                Send a note, deck, or product brief. I’ll respond within a day with pointed questions, early hypotheses, and recommended next steps.
              </p>
              <div className="contact__buttons">
                <a className="btn btn--primary" href={`mailto:${CONTACT.email}`}>
                  Start a project
                </a>
                <a className="btn btn--ghost" href="#projects">
                  Explore stories
                </a>
              </div>
              <ul className="contact__highlights">
                <li>Fractional product & engineering leadership</li>
                <li>Net-new build & modernization programs</li>
                <li>Team enablement, documentation, and rituals</li>
              </ul>
            </div>
          </div>
        </section>

        <footer className="footer">
          <p>© {new Date().getFullYear()} Bimasha Zaman. Crafted with intention.</p>
        </footer>
      </main>
    </div>
  )
}

export default App
