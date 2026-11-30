import { useEffect, useState } from 'react'
import {
  GraduationCap,
  CalendarDays,
  Brain,
  Lightbulb,
  Code2,
  Cpu,
  Cloud,
  GitBranch,
  Sparkles,
  Palette,
  Trophy,
  Briefcase,
  Mail,
  Menu,
  X,
  ImageOff,
  ZoomIn,
  ExternalLink,
  Award,
  School,
  BookOpen,
  FileDown,
} from 'lucide-react'
import {
  EMAIL,
  RESUME_URL,
  LINKEDIN_URL,
  GITHUB_URL,
  NAV_LINKS,
  ABOUT_PARAGRAPHS,
  ABOUT_CARDS,
  EDUCATION,
  SKILLS,
  PROJECTS,
  ACHIEVEMENTS,
  CERTIFICATES,
} from './data'

const ICONS = { GraduationCap, CalendarDays, Brain, Lightbulb, Code2, Cpu, Cloud, GitBranch, Sparkles, Palette, Trophy, Briefcase }
const EDU_ICONS = [GraduationCap, BookOpen, School]

/* ---------- Brand icons (inline SVG so no extra library is needed) ---------- */
function GitHubIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>
  )
}

function LinkedInIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

/* ---------- Small reusable pieces ---------- */
function SectionHeading({ title, subtitle }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      <span className="dots" aria-hidden="true">
        <i style={{ background: 'var(--blue)' }} />
        <i style={{ background: 'var(--red)' }} />
        <i style={{ background: 'var(--yellow)' }} />
        <i style={{ background: 'var(--green)' }} />
      </span>
      {subtitle && <p>{subtitle}</p>}
    </div>
  )
}

function Tag({ children }) {
  return <span className="tag">{children}</span>
}

/* ---------- Navbar ---------- */
function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">C</span>
          <span>Varshitha</span>
        </a>
        <button
          className="menu-btn"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Main navigation">
          {NAV_LINKS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? 'active' : ''}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

/* ---------- Home ---------- */
function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="greeting">Hello, welcome to my portfolio 👋</p>
          <h1>
            I'm <span className="name">Cheedella Varshitha</span>
          </h1>
          <p className="title">Computer Science Student | Aspiring Software Developer | Cloud Enthusiast</p>
          <p className="intro">
            I am a Computer Science student specializing in Artificial Intelligence and Data Science and Google Cloud
            Honours, passionate about software development, cloud computing, and exploring emerging technologies. I
            enjoy learning, experimenting with new tools, and building technology-driven solutions that solve
            real-world problems.
          </p>
          <div className="labels">
            <span className="chip chip-blue">Creative Thinker</span>
            <span className="chip chip-red">Enthusiastic Learner</span>
            <span className="chip chip-green">Tech Enthusiast</span>
          </div>
          <div className="btn-row">
            <a href="#projects" className="btn btn-primary">Explore my projects</a>
            <a href="#about" className="btn btn-outline">Learn more about me</a>
            <a href="#contact" className="btn btn-outline">Let's Connect</a>
            <a href={RESUME_URL} download className="btn btn-outline">
              <FileDown size={18} /> Download Resume
            </a>
          </div>
        </div>
        <div className="hero-photo">
          <div className="photo-frame">
            <img
              src="/images/profile-photo.webp"
              alt="Cheedella Varshitha speaking into a microphone at an event"
              width="600"
              height="750"
            />
          </div>
          <span className="photo-dot d1" aria-hidden="true" />
          <span className="photo-dot d2" aria-hidden="true" />
          <span className="photo-dot d3" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}

/* ---------- About ---------- */
function About() {
  return (
    <section id="about" className="section alt">
      <div className="container">
        <SectionHeading title="More than just code." />
        <div className="about-grid">
          <div className="about-text">
            {ABOUT_PARAGRAPHS.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="info-grid">
            {ABOUT_CARDS.map((c) => {
              const Icon = ICONS[c.icon]
              return (
                <div key={c.label} className="card info-card">
                  <span className={`icon-badge bg-${c.color}`}>
                    <Icon size={22} />
                  </span>
                  <p className="info-label">{c.label}</p>
                  <p className="info-value">{c.value}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Education ---------- */
function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeading title="Education" subtitle="Where I've studied and where I'm headed." />
        <div className="grid-3">
          {EDUCATION.map((e, i) => {
            const Icon = EDU_ICONS[i]
            return (
              <article key={e.level} className={`card edu-card top-${e.color}`}>
                <span className={`icon-badge bg-${e.color}`}>
                  <Icon size={22} />
                </span>
                <p className="edu-level">{e.level}</p>
                <h3>{e.title}</h3>
                <p className="edu-inst">{e.institution}</p>
                <dl className="detail-list">
                  {e.details.map((d) => (
                    <div key={d.label}>
                      <dt>{d.label}</dt>
                      <dd>{d.value}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------- Skills ---------- */
function Skills() {
  return (
    <section id="skills" className="section alt">
      <div className="container">
        <SectionHeading title="Skills" subtitle="The languages, concepts and tools I work with." />
        <div className="grid-3">
          {SKILLS.map((s) => {
            const Icon = ICONS[s.icon]
            return (
              <article key={s.category} className="card skill-card">
                <div className="skill-head">
                  <span className={`icon-badge bg-${s.color}`}>
                    <Icon size={22} />
                  </span>
                  <h3>{s.category}</h3>
                </div>
                <ul className="skill-list">
                  {s.items.map((item) => (
                    <li key={item} className={`pill pill-${s.color}`}>{item}</li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------- Projects ---------- */
function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading title="Projects" subtitle="Things I'm building and exploring." />
        <div className="grid-2">
          {PROJECTS.map((p) => (
            <article key={p.name} className={`card project-card top-${p.color}`}>
              <div className="project-top">
                <h3>{p.name}</h3>
                <span className={`status pill-${p.color}`}>{p.status}</span>
              </div>
              {p.tagline && <p className="tagline">{p.tagline}</p>}
              {p.title && <p className="project-title">{p.title}</p>}
              <p className="project-desc">{p.description}</p>
              <div className="problem-box">
                <h4>{p.problemLabel}</h4>
                <p>{p.problem}</p>
              </div>
              {p.tags.length > 0 && (
                <div className="tags">
                  {p.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              )}
              {p.link && (
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-small">
                  <ExternalLink size={16} /> View project
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Achievements + Certifications ---------- */
function CertificateCard({ cert, onOpen }) {
  const [failed, setFailed] = useState(false)
  const hasImage = cert.image && !failed

  return (
    <article className={`card cert-card top-${cert.color}`}>
      {hasImage ? (
        <button
          type="button"
          className="cert-thumb"
          onClick={() => onOpen(cert)}
          aria-label={`Open ${cert.title} certificate in a larger view`}
        >
          <img src={cert.image} alt={`${cert.title} certificate`} loading="lazy" onError={() => setFailed(true)} />
          <span className="zoom-hint"><ZoomIn size={16} /> View full certificate</span>
        </button>
      ) : (
        <div className="cert-thumb pending">
          <ImageOff size={30} />
          <p>Certificate image pending</p>
        </div>
      )}
      <div className="cert-body">
        <h4>{cert.title}</h4>
        <p className="cert-org">{cert.org}</p>
        <p className="cert-meta">{cert.date}</p>
        {cert.extra && <p className="cert-meta">{cert.extra}</p>}
        <span className={`status pill-${cert.color}`}>{cert.type}</span>
      </div>
    </article>
  )
}

function Lightbox({ cert, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${cert.title} certificate`} onClick={onClose}>
      <button className="lightbox-close" onClick={onClose} aria-label="Close certificate view">
        <X size={26} />
      </button>
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={cert.image} alt={`${cert.title} certificate, full view`} />
        <figcaption>{cert.title} · {cert.org}</figcaption>
      </figure>
    </div>
  )
}

function Achievements() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="achievements" className="section alt">
      <div className="container">
        <SectionHeading title="Achievements" subtitle="Milestones from hackathons and internships." />
        <div className="grid-2">
          {ACHIEVEMENTS.map((a) => {
            const Icon = ICONS[a.icon]
            return (
              <article key={a.title} className={`card achieve-card top-${a.color}`}>
                <div className="skill-head">
                  <span className={`icon-badge bg-${a.color}`}>
                    <Icon size={22} />
                  </span>
                  <h3>{a.title}</h3>
                </div>
                <dl className="detail-list stacked">
                  {a.lines.map((l) => (
                    <div key={l.label}>
                      <dt>{l.label}</dt>
                      <dd>{l.value}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            )
          })}
        </div>

        <div className="subhead">
          <Award size={26} color="var(--blue)" />
          <h3>Certifications &amp; Learning</h3>
        </div>
        <div className="cert-grid">
          {CERTIFICATES.map((c) => (
            <CertificateCard key={c.title} cert={c} onOpen={setSelected} />
          ))}
        </div>
      </div>
      {selected && <Lightbox cert={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}

/* ---------- Contact ---------- */
function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading title="Let's connect" subtitle="I'd love to hear from you. Say hello, share an idea, or let's learn something together." />
        <div className="contact-grid">
          {EMAIL ? (
            <a className="card contact-card" href={`mailto:${EMAIL}`}>
              <span className="icon-badge bg-red"><Mail size={24} /></span>
              <h3>Email</h3>
              <p>{EMAIL}</p>
            </a>
          ) : (
            <div className="card contact-card disabled">
              <span className="icon-badge bg-red"><Mail size={24} /></span>
              <h3>Email</h3>
              <p>Coming soon</p>
            </div>
          )}
          <a className="card contact-card" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            <span className="icon-badge bg-blue"><LinkedInIcon /></span>
            <h3>LinkedIn</h3>
            <p>Connect with me</p>
          </a>
          <a className="card contact-card" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            <span className="icon-badge bg-green"><GitHubIcon /></span>
            <h3>GitHub</h3>
            <p>See my code</p>
          </a>
        </div>
        <div className="resume-row">
          <a href={RESUME_URL} download className="btn btn-primary">
            <FileDown size={18} /> Download my resume
          </a>
        </div>
      </div>
    </section>
  )
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-name">Cheedella Varshitha</p>
          <p className="footer-tag">Curious, consistent, and always learning.</p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          {NAV_LINKS.map(({ id, label }) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
        </nav>
        <div className="footer-social">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <LinkedInIcon size={20} />
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <GitHubIcon size={20} />
          </a>
        </div>
      </div>
      <p className="copyright">© {new Date().getFullYear()} Cheedella Varshitha. All rights reserved.</p>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
