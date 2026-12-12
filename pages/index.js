import Head from 'next/head';

const EXPERIENCE = [
  {
    role: 'Senior Associate',
    company: 'Tech Mahindra',
    period: 'November 2025 – Present',
    location: 'Hyderabad, Telangana, India',
    points: [
      'Deliver multichannel technical and customer support, troubleshooting incidents and resolving escalated cases.',
      'Perform root-cause analysis and maintain strict adherence to SLA, quality, and CSAT standards.',
      'Collaborate with internal teams to streamline incident management and improve MTTR.',
    ],
  },
  {
    role: 'Virtual Customer Service Associate',
    company: 'Amazon',
    period: 'September 2024 – March 2025',
    location: 'India',
    points: [
      'Provided multichannel customer assistance across voice, chat, and email with a focus on first-contact resolution.',
      'Investigated order, account, and technical issues using CRM and ticketing systems while maintaining SLA compliance.',
    ],
  },
  {
    role: 'Associate Account Management',
    company: 'Sutherland',
    period: 'November 2023 – December 2023',
    location: 'India',
    points: [
      'Supported account management operations, client communications, and timely case resolution.',
      'Maintained accurate CRM documentation and followed quality assurance guidelines.',
    ],
  },
  {
    role: 'Senior Annotator',
    company: 'iMerit Technology',
    period: 'January 2023 – August 2023',
    location: 'India',
    points: [
      'Executed data annotation and AI quality control tasks to ensure high-precision training datasets.',
      'Reviewed annotated outputs for compliance with project guidelines and supported process optimization.',
    ],
  },
  {
    role: 'Customer Service Associate',
    company: 'Teleperformance',
    period: 'July 2021 – May 2022',
    location: 'India',
    points: [
      'Handled inbound customer inquiries, troubleshooting issues and delivering empathetic customer experience (CX).',
      'Logged cases in CRM tools and escalated complex issues according to defined SLA workflows.',
    ],
  },
];

const EDUCATION = [
  {
    school: 'Masterji Degree & PG College',
    degree: 'Bachelor of Business Administration – BBA',
  },
  {
    school: 'SR Junior College',
    degree: 'Intermediate (10+2), Maths Physics Chemistry',
  },
  {
    school: 'SPR School of Excellence',
    degree: 'SSC',
  },
];

const SKILLS = [
  'Technical Support & Troubleshooting',
  'Multichannel Support (Voice, Chat, Email)',
  'Customer Experience (CX)',
  'Root-Cause & Technical Analysis',
  'Incident Management & Case Resolution',
  'Quality Assurance (QA) & Compliance',
  'CRM & Ticketing Systems',
  'Data Annotation & AI Quality Control',
  'Process Optimization',
  'SLA Adherence & Escalations',
];

const CERTIFICATIONS = [
  {
    title: 'McKinsey.org Forward Program',
    issuer: 'McKinsey & Company',
  },
  {
    title: 'Foundations of Digital Marketing and E-commerce',
    issuer: 'Coursera',
  },
  {
    title: 'be10X AI Tools Workshop Certificate',
    issuer: 'House Of Edtech',
  },
];

const LANGUAGES = [
  { name: 'English', level: 'Professional Working' },
  { name: 'Hindi', level: 'Native or Bilingual' },
  { name: 'Telugu', level: 'Limited Working' },
  { name: 'Rajasthani', level: 'Native or Bilingual' },
];

const PROJECTS = [
  {
    title: 'Personal Portfolio Website',
    category: 'Web Development',
    description:
      'Minimal, single-column personal portfolio built with Next.js and React, hosted on GitHub and deployed via Vercel.',
    stack: ['Next.js', 'React', 'GitHub', 'Vercel'],
    repoUrl: 'https://github.com/vyasvishal6/my-portfolio',
    liveUrl: 'https://vyasvishal6.vercel.app/',
  },
];

export default function Home() {
  return (
    <>
      <Head>
        <title>Vishal Vyas — Customer Support &amp; Technical Specialist</title>
        <meta
          name="description"
          content="Portfolio of Vishal Vyas — Customer Support & Technical Specialist based in Hyderabad, Telangana, India."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link
          rel="icon"
          type="image/webp"
          href="/3a10e8ef-177b-4674-a1cb-f24afbbe5152.webp"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className="page">
        <header className="topbar">
          <a href="#top" className="brand">
            Vishal Vyas
          </a>
          <nav className="nav" aria-label="Primary">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <main id="top" className="container">
          <section className="hero">
            <div className="hero-header">
              <img
                src="/profile.jpg"
                alt="Vishal Vyas"
                className="avatar"
                width={72}
                height={72}
              />
              <div>
                <h1 className="name">Vishal Vyas</h1>
                <p className="role">Customer Support &amp; Technical Specialist</p>
                <p className="location">Hyderabad, Telangana, India</p>
              </div>
            </div>

            <p className="bio">
              Customer support and technical specialist experienced in multichannel
              support across voice, chat, and email, root-cause analysis, incident
              management, CRM workflows, and AI data quality control. Focused on
              dependable resolution, SLA compliance, and clear communication.
            </p>

            <div className="actions">
              <a
                href="/Vishal_Vyas_Resume.pdf"
                download="Vishal_Vyas_Resume.pdf"
                className="btn-primary"
              >
                Download Resume
              </a>
              <a href="mailto:vyasvishal6@gmail.com" className="btn-secondary">
                vyasvishal6@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/vyasvishal6"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-link"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://github.com/vyasvishal6"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-link"
              >
                GitHub ↗
              </a>
            </div>
          </section>

          <section id="experience" className="section">
            <h2 className="section-title">Experience</h2>
            <div className="list">
              {EXPERIENCE.map((item) => (
                <article key={`${item.company}-${item.period}`} className="item">
                  <div className="item-head">
                    <div>
                      <h3 className="item-title">{item.role}</h3>
                      <p className="item-sub">
                        {item.company} · {item.location}
                      </p>
                    </div>
                    <span className="item-meta">{item.period}</span>
                  </div>
                  <ul className="points">
                    {item.points.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section id="projects" className="section">
            <h2 className="section-title">Projects</h2>
            <div className="list">
              {PROJECTS.map((project) => (
                <article key={project.title} className="project-card">
                  <div className="item-head">
                    <div>
                      <h3 className="item-title">{project.title}</h3>
                      <p className="item-sub">{project.category}</p>
                    </div>
                    <div className="project-links">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-link"
                      >
                        GitHub ↗
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-link"
                      >
                        Live ↗
                      </a>
                    </div>
                  </div>
                  <p className="project-desc">{project.description}</p>
                  <div className="tags">
                    {project.stack.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="skills" className="section">
            <h2 className="section-title">Skills &amp; Credentials</h2>

            <div className="subsection">
              <h3 className="sub-label">Core Competencies</h3>
              <div className="tags">
                {SKILLS.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="subsection">
              <h3 className="sub-label">Certifications</h3>
              <div className="compact-list">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.title} className="compact-row">
                    <span className="compact-main">{cert.title}</span>
                    <span className="compact-meta">{cert.issuer}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="subsection">
              <h3 className="sub-label">Languages</h3>
              <div className="compact-list">
                {LANGUAGES.map((lang) => (
                  <div key={lang.name} className="compact-row">
                    <span className="compact-main">{lang.name}</span>
                    <span className="compact-meta">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="education" className="section">
            <h2 className="section-title">Education</h2>
            <div className="compact-list">
              {EDUCATION.map((edu) => (
                <div key={edu.school} className="compact-row">
                  <span className="compact-main">{edu.school}</span>
                  <span className="compact-meta">{edu.degree}</span>
                </div>
              ))}
            </div>
          </section>

          <section id="contact" className="section">
            <h2 className="section-title">Contact</h2>
            <div className="compact-list">
              <div className="compact-row">
                <span className="compact-meta">Email</span>
                <a href="mailto:vyasvishal6@gmail.com" className="contact-link">
                  vyasvishal6@gmail.com
                </a>
              </div>
              <div className="compact-row">
                <span className="compact-meta">Phone</span>
                <a href="tel:+919885562230" className="contact-link">
                  (+91) 98855 62230
                </a>
              </div>
              <div className="compact-row">
                <span className="compact-meta">Location</span>
                <span className="compact-main">Telangana, India</span>
              </div>
              <div className="compact-row">
                <span className="compact-meta">Resume</span>
                <a
                  href="/Vishal_Vyas_Resume.pdf"
                  download="Vishal_Vyas_Resume.pdf"
                  className="contact-link"
                >
                  Download PDF ↓
                </a>
              </div>
            </div>
          </section>
        </main>

        <footer className="footer">
          <div className="container footer-inner">
            <span>© {new Date().getFullYear()} Vishal Vyas</span>
            <span>Built with Next.js · Deployed on Vercel</span>
          </div>
        </footer>
      </div>

      <style jsx global>{`
        :root {
          --bg: #0b0b0d;
          --surface: #121216;
          --border: #232329;
          --text: #f4f4f5;
          --text-muted: #a1a1aa;
          --text-subtle: #71717a;
          --accent: #e4e4e7;
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html {
          scroll-behavior: smooth;
          background: var(--bg);
          color: var(--text);
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI',
            Roboto, sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        body {
          background: var(--bg);
          color: var(--text);
          line-height: 1.65;
          font-size: 15px;
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        .page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        .topbar {
          position: sticky;
          top: 0;
          z-index: 20;
          background: rgba(11, 11, 13, 0.85);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border);
          padding: 16px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }

        .brand {
          font-weight: 600;
          font-size: 15px;
          letter-spacing: -0.01em;
          color: var(--text);
        }

        .nav {
          display: flex;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
        }

        .nav a {
          font-size: 13.5px;
          color: var(--text-muted);
          transition: color 0.15s ease;
        }

        .nav a:hover {
          color: var(--text);
        }

        .container {
          width: 100%;
          max-width: 720px;
          margin: 0 auto;
          padding: 0 24px;
        }

        main.container {
          flex: 1;
          padding-top: 64px;
          padding-bottom: 72px;
        }

        .hero {
          padding-bottom: 48px;
          border-bottom: 1px solid var(--border);
        }

        .hero-header {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 24px;
        }

        .avatar {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          object-fit: cover;
          border: 1px solid var(--border);
          flex-shrink: 0;
        }

        .name {
          font-size: 28px;
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1.2;
          color: var(--text);
        }

        .role {
          font-size: 15px;
          color: var(--text-muted);
          margin-top: 4px;
        }

        .location {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12.5px;
          color: var(--text-subtle);
          margin-top: 4px;
        }

        .bio {
          color: var(--text-muted);
          font-size: 15.5px;
          line-height: 1.7;
          max-width: 64ch;
        }

        .actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 28px;
        }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 9px 16px;
          font-size: 13.5px;
          font-weight: 500;
          background: var(--text);
          color: var(--bg);
          border-radius: 6px;
          transition: opacity 0.15s ease;
        }

        .btn-primary:hover {
          opacity: 0.9;
        }

        .btn-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 8px 14px;
          font-size: 13.5px;
          color: var(--text);
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 6px;
          transition: border-color 0.15s ease;
        }

        .btn-secondary:hover {
          border-color: var(--text-subtle);
        }

        .btn-link {
          font-size: 13.5px;
          color: var(--text-muted);
          padding: 6px 4px;
          transition: color 0.15s ease;
        }

        .btn-link:hover {
          color: var(--text);
        }

        .section {
          padding: 48px 0;
          border-bottom: 1px solid var(--border);
        }

        .section:last-of-type {
          border-bottom: none;
          padding-bottom: 0;
        }

        .section-title {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text-subtle);
          margin-bottom: 28px;
        }

        .list {
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        .item-head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }

        .item-title {
          font-size: 16px;
          font-weight: 600;
          letter-spacing: -0.01em;
          color: var(--text);
        }

        .item-sub {
          font-size: 14px;
          color: var(--text-muted);
          margin-top: 2px;
        }

        .item-meta {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12.5px;
          color: var(--text-subtle);
          white-space: nowrap;
        }

        .points {
          margin-top: 12px;
          padding-left: 18px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          color: var(--text-muted);
          font-size: 14.5px;
        }

        .project-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 20px;
        }

        .project-links {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .project-desc {
          margin-top: 12px;
          font-size: 14.5px;
          color: var(--text-muted);
        }

        .tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 14px;
        }

        .tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          color: var(--text-muted);
          background: var(--surface);
          border: 1px solid var(--border);
          padding: 4px 10px;
          border-radius: 5px;
        }

        .subsection + .subsection {
          margin-top: 32px;
        }

        .sub-label {
          font-size: 14px;
          font-weight: 500;
          color: var(--text);
          margin-bottom: 12px;
        }

        .compact-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .compact-row {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
          padding-bottom: 12px;
          border-bottom: 1px solid rgba(35, 35, 41, 0.6);
        }

        .compact-row:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .compact-main {
          font-size: 14.5px;
          color: var(--text);
        }

        .compact-meta {
          font-size: 13.5px;
          color: var(--text-muted);
        }

        .contact-link {
          font-size: 14.5px;
          color: var(--text);
          border-bottom: 1px solid var(--border);
          transition: border-color 0.15s ease;
        }

        .contact-link:hover {
          border-color: var(--text);
        }

        .footer {
          border-top: 1px solid var(--border);
          padding: 24px 0;
        }

        .footer-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          font-size: 12.5px;
          color: var(--text-subtle);
        }

        @media (max-width: 640px) {
          .topbar {
            flex-direction: column;
            align-items: flex-start;
          }

          main.container {
            padding-top: 40px;
          }

          .name {
            font-size: 24px;
          }
        }
      `}</style>
    </>
  );
}
