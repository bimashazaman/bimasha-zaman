const IMPACT_METRICS = [
  { label: 'Revenue influenced', value: '$50M+' },
  { label: 'Cost savings unlocked', value: '$2M+' },
  { label: 'System uptime guarded', value: '99.9%' },
  { label: 'Engineers mentored', value: '50+' },
]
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
  eyebrow: 'Full-stack developer & product partner',
  headline: 'Engineering trust, velocity, and business lift.',
  description:
    'I partner with founders and leaders to turn complex ideas into resilient products. From childhood experiments to leading 50+ engineers, my work has driven $50M+ in revenue, protected uptime at scale, and welcomed over a million users.',
  ctaPrimary: { label: 'Explore recent work', href: '#projects' },
  ctaSecondary: { label: 'See the journey', href: '#story' },
  stats: [
    { label: 'Revenue influenced', value: '$50M+' },
    { label: 'Users reached', value: '1M+' },
    { label: 'Engineers mentored', value: '50+' },
  ],
}

const ACHIEVEMENTS = [
  {
    title: 'AI intelligence at VaryGen',
    copy: 'Designed an AI analytics studio that elevated forecasting precision and helped executives make faster, better calls.',
  },
  {
    title: 'Velocity boost for Life Coach Hub',
    copy: 'Modernized the coaching cloud and enabled 3x release speed while cutting infrastructure spend through cloud discipline.',
  },
  {
    title: 'Enterprise outcomes delivered',
    copy: 'Led programs responsible for $50M+ revenue creation, $2M in savings, and 200% system performance gains.',
  },
]

const STORY_CHAPTERS = [
  {
    year: '2013',
    title: 'Curiosity sparks the first build',
    copy: 'Tinkered with a family laptop in Dhaka, teaching myself HTML and Photoshop so classmates could share their stories online. I learned that software can give people a voice.',
  },
  {
    year: '2016',
    title: 'Community roots and leadership',
    copy: 'Co-led Tech Expert meetups, mentoring new developers and realizing how much momentum comes from patient guidance and shared rituals.',
  },
  {
    year: '2018',
    title: 'Design and product meet engineering',
    copy: 'Partnered with startups to blend narrative, brand, and code—shipping storytelling-heavy launches while sharpening system design chops.',
  },
  {
    year: '2020',
    title: 'Global collaborations ignite scale',
    copy: 'Joined international teams, modernizing SaaS platforms and introducing design systems that unlocked calmer, faster releases across time zones.',
  },
  {
    year: '2022',
    title: 'AI, cloud, and enterprise trust',
    copy: 'Led multi-country squads building AI-driven analytics, orchestrated cloud migrations, and hit 99.9% uptime for critical experiences used by 1M+ people.',
  },
  {
    year: '2024',
    title: 'Product partner for ambitious founders',
    copy: 'Founded VaryGen, blended engineering with strategy, and continued mentoring 50+ engineers while delivering $50M+ in revenue impact for partners.',
  },
]

const ABOUT = {
  title: 'Delivering calm, resilient products that feel obvious from day one.',
  paragraphs: [
    'I’m Bimasha Zaman—an eight-year full-stack engineer, product strategist, and mentor. I translate complex requirements into intuitive journeys, pairing narrative clarity with dependable engineering for founders, venture studios, and global teams.',
    'Every partnership starts with active listening, evolves through rapid prototyping, and ends with launch-ready systems that are measurable, maintainable, and loved by customers.',
  ],
  quote: '“Great software should feel like a friendly conversation—easy, honest, and hard to forget.”',
}

const SKILLS = [
  {
    category: 'Product direction',
    items: ['Vision & roadmap design', 'Stakeholder alignment', 'Outcome-focused metrics', 'Story-driven positioning'],
  },
  {
    category: 'Experience design',
    items: ['User journey mapping', 'Inclusive interaction design', 'Systematic design libraries', 'Conversion storytelling'],
  },
  {
    category: 'Full-stack engineering',
    items: ['React, Next.js, Vite', 'Node.js, Python, Laravel', 'TypeScript, GraphQL', 'Edge, AWS, GCP'],
  },
  {
    category: 'Delivery excellence',
    items: ['Rapid prototyping', 'Agile leadership', 'Cross-timezone collaboration', 'Mentorship & team building'],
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
    description:
      'Engineered a creative platform that now serves 1M+ cinematic assets monthly, balancing monetization with load-time polish.',
    stack: ['React', 'Tailwind CSS', 'Cloudflare'],
    link: 'https://pixground.com/',
  },
  {
    title: 'Fineas · Financial OS',
    description:
      'Built a personal finance headquarters that reframes budgets as stories, combining automation, analytics, and trusted insights.',
    stack: ['TypeScript', 'React', 'PostgreSQL'],
    link: 'https://fineas.io/',
  },
  {
    title: 'Life Coach Hub · Coaching Cloud',
    description:
      'Re-architected scheduling, billing, and engagement flows into a coaching experience that scaled globally without losing warmth.',
    stack: ['React', 'Laravel', 'Stripe'],
    link: 'https://coaching-software.lifecoachhub.com/',
  },
  {
    title: 'VaryGen · AI Decision Studio',
    description:
      'Developed an AI-first decision intelligence platform combining predictive analytics, automation, and brand storytelling.',
    stack: ['Next.js', 'OpenAI', 'AWS'],
    link: 'https://varygen.com/',
  },
  {
    title: 'AdmissionPedia · EdTech Platform',
    description:
      'Streamlined the admissions journey with guided workflows, curated content, and transparent progress tracking.',
    stack: ['Next.js', 'Laravel', 'MySQL'],
    link: 'https://admissionpedia.com/',
  },
  {
    title: 'Evolov · Talent Marketplace',
    description:
      'Launched an intelligent talent marketplace that aligns high-potential candidates with opportunities through behavioral data.',
    stack: ['Node.js', 'Next.js', 'AWS'],
    link: 'https://evolov.com/',
  },
]

const TESTIMONIALS = [
  {
    name: 'Simon Ogilvie-Lee',
    quote:
      '“Bimasha was truly awesome. Quick to respond, even quicker to produce. Clean, abstracted code that mirrors design intent to the pixel.”',
  },
  {
    name: 'N Yeran Ian',
    quote:
      '“We thought we needed separate front-end and back-end hires. Bimasha covered both with professionalism, speed, and thoughtful solutions.”',
  },
  {
    name: 'Aqdas',
    quote:
      '“Incredibly helpful—she went out of her way to deliver fixes under pressure. Get Bimasha on your team early if you value true expertise.”',
  },
  {
    name: 'Maruf Sayed',
    quote:
      '“On the cutting edge of software engineering and consistently thinks outside the box. A tremendous asset to any ambitious product.”',
  },
  {
    name: 'Florian Uhlmann',
    quote:
      '“Working together was amazing—she reframed requirements into smarter outcomes and kept shipping at an electrifying pace.”',
  },
  {
    name: 'Rose Malley',
    quote:
      '“A responsible, expert PHP developer who delivers complex projects before the deadline and communicates brilliantly.”',
  },
  {
    name: 'Dipto Dutta',
    quote:
      '“Bimasha is perspicacious and diligent. Her seriousness and painstaking nature at work make collaboration effortless.”',
  },
  {
    name: 'Sunaram',
    quote:
      '“It was great working with Bimasha. She has excellent front-end skills and is highly ethical.”',
  },
]

const PROCESS = {
  heading: 'How we’ll build a product people remember.',
  steps: [
    {
      title: '01 · Listen & learn',
      copy: 'We gather stories from you and your customers to understand the mission, the audience, and the constraints.',
    },
    {
      title: '02 · Sketch & prototype',
      copy: 'We explore flows, words, and visuals quickly. You see ideas in days and share honest feedback without friction.',
    },
    {
      title: '03 · Build & polish',
      copy: 'We turn the winning direction into production-ready software with clean code, accessible design, and rigorous QA.',
    },
    {
      title: '04 · Launch & evolve',
      copy: 'We ship confidently, measure the impact, and iterate together so your product keeps earning trust.',
    },
  ],
}

const CONTACT = {
  blurb:
    'If you need a partner who will build alongside you—not just take tickets—let’s talk. I show up with curiosity, clear communication, and disciplined delivery.',
  email: 'bimashazaman1234@gmail.com',
  location: 'Bangladesh · Working with teams worldwide',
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
          <a className="nav__brand" href="#home">
            Bimasha Zaman
          </a>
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
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </nav>
        <div className="hero__content">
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
          <div className="hero__stats">
            {HERO.stats.map((stat) => (
              <div key={stat.label} className="stat">
                <span className="stat__value">{stat.value}</span>
                <span className="stat__label">{stat.label}</span>
              </div>
            ))}
          </div>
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
            <article className="impact-card impact-card--metrics">
              <div className="impact-card__badge">Metrics</div>
              <h3>Proof that outcomes arrive with every launch.</h3>
              <ul className="metric-list">
                {IMPACT_METRICS.map((metric) => (
                  <li key={metric.label}>
                    <span className="metric__value">{metric.value}</span>
                    <span className="metric__label">{metric.label}</span>
                  </li>
                ))}
              </ul>
            </article>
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
                Share a short message, deck, or voice note. I’ll reply with thoughts, questions, and next steps within a day.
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
                <li>Fractional product leadership</li>
                <li>Product discovery & prototyping</li>
                <li>Team mentoring & collaboration</li>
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
