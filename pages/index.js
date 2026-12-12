import Head from 'next/head';
import { useState } from 'react';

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
    institution: 'Masterji Degree & PG College',
    degree: 'Bachelor of Business Administration - BBA',
  },
  {
    institution: 'SR Junior College',
    degree: 'Intermediate (10+2), Maths Physics Chemistry',
  },
  {
    institution: 'SPR School of Excellence',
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

const LANGUAGES = [
  { name: 'English', level: 'Professional Working' },
  { name: 'Hindi', level: 'Native or Bilingual' },
  { name: 'Telugu', level: 'Limited Working' },
  { name: 'Rajasthani', level: 'Native or Bilingual' },
];

const CERTIFICATIONS = [
  'McKinsey.org Forward Program - McKinsey & Company',
  'Foundations of Digital Marketing and E-commerce - Coursera',
  'be10X AI Tools Workshop Certificate - House Of Edtech',
];

const PROJECTS = [
  {
    title: 'Personal Portfolio Website',
    category: 'Web Development',
    desc: 'Designed, version-controlled on GitHub, and deployed on Vercel using Next.js with a dark yellow-accented responsive layout and downloadable resume.',
    stack: ['Next.js', 'React', 'GitHub', 'Vercel'],
    link: 'https://github.com/vyasvishal6/my-portfolio',
    liveLink: 'https://vyasvishal6.vercel.app/',
  },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState('about');
  const [showContacts, setShowContacts] = useState(false);

  return (
    <>
      <Head>
        <title>Vishal Vyas — Customer Support &amp; Technical Specialist</title>
        <meta
          name="description"
          content="Portfolio of Vishal Vyas, Customer Support & Technical Specialist based in Telangana, India."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link
          rel="icon"
          type="image/webp"
          href="/3a10e8ef-177b-4674-a1cb-f24afbbe5152.webp"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className="page-shell">
        <aside className={`sidebar ${showContacts ? 'active' : ''}`}>
          <div className="sidebar-info">
            <figure className="avatar-box">
              <img src="/profile.jpg" alt="Vishal Vyas" width="88" height="88" />
            </figure>

            <div className="info-content">
              <h1 className="name">Vishal Vyas</h1>
              <p className="title">Customer Support &amp; Technical Specialist</p>
            </div>

            <button
              type="button"
              className="info-more-btn"
              onClick={() => setShowContacts((prev) => !prev)}
            >
              <span>{showContacts ? 'Hide Contacts' : 'Show Contacts'}</span>
              <i className={`fa-solid fa-chevron-${showContacts ? 'up' : 'down'}`} />
            </button>
          </div>

          <div className="sidebar-info-more">
            <div className="separator" />

            <ul className="contacts-list">
              <li className="contact-item">
                <div className="icon-box">
                  <i className="fa-regular fa-envelope" />
                </div>
                <div className="contact-info">
                  <p className="contact-title">Email</p>
                  <a href="mailto:vyasvishal6@gmail.com" className="contact-link">
                    vyasvishal6@gmail.com
                  </a>
                </div>
              </li>

              <li className="contact-item">
                <div className="icon-box">
                  <i className="fa-solid fa-phone" />
                </div>
                <div className="contact-info">
                  <p className="contact-title">Phone</p>
                  <a href="tel:+919885562230" className="contact-link">
                    (+91) 98855 62230
                  </a>
                </div>
              </li>

              <li className="contact-item">
                <div className="icon-box">
                  <i className="fa-solid fa-location-dot" />
                </div>
                <div className="contact-info">
                  <p className="contact-title">Location</p>
                  <span className="contact-text">Telangana, India</span>
                </div>
              </li>
            </ul>

            <div className="separator" />

            <div className="sidebar-actions">
              <a
                href="/Vishal_Vyas_Resume.pdf"
                download="Vishal_Vyas_Resume.pdf"
                className="btn btn-primary full-width"
              >
                <i className="fa-solid fa-file-arrow-down" />
                <span>Download Resume</span>
              </a>
            </div>

            <ul className="social-list">
              <li>
                <a
                  href="https://www.linkedin.com/in/vyasvishal6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="LinkedIn"
                >
                  <i className="fa-brands fa-linkedin" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/vyasvishal6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="GitHub"
                >
                  <i className="fa-brands fa-github" />
                </a>
              </li>
              <li>
                <a
                  href="mailto:vyasvishal6@gmail.com"
                  className="social-link"
                  aria-label="Email"
                >
                  <i className="fa-solid fa-envelope" />
                </a>
              </li>
            </ul>
          </div>
        </aside>

        <div className="main-content">
          <nav className="navbar" aria-label="Primary Navigation">
            <ul className="navbar-list">
              {[
                { id: 'about', label: 'About' },
                { id: 'resume', label: 'Resume' },
                { id: 'portfolio', label: 'Portfolio' },
                { id: 'contact', label: 'Contact' },
              ].map((tab) => (
                <li key={tab.id}>
                  <button
                    type="button"
                    className={`navbar-link ${activeTab === tab.id ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {activeTab === 'about' && (
            <article className="content-card">
              <header>
                <h2 className="h2 article-title">About Me</h2>
              </header>

              <section className="about-text">
                <p>
                  Customer Support and Technical Specialist experienced in multichannel assistance,
                  incident troubleshooting, and data annotation quality control, focused on CSAT,
                  MTTR, quality, and SLA standards.
                </p>
                <p>
                  Currently working as a Senior Associate at Tech Mahindra in Hyderabad, Telangana,
                  India, bringing hands-on experience across customer experience (CX), root-cause
                  analysis, CRM &amp; ticketing systems, and AI data quality control.
                </p>
              </section>

              <div className="cta-row">
                <a
                  href="/Vishal_Vyas_Resume.pdf"
                  download="Vishal_Vyas_Resume.pdf"
                  className="btn btn-primary"
                >
                  <i className="fa-solid fa-file-arrow-down" />
                  <span>Download Resume</span>
                </a>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setActiveTab('resume')}
                >
                  <span>View Experience</span>
                  <i className="fa-solid fa-arrow-right" />
                </button>
              </div>

              <section className="service">
                <h3 className="h3 service-title">Core Focus Areas</h3>
                <ul className="service-list">
                  <li className="service-item">
                    <div className="service-icon-box">
                      <i className="fa-solid fa-headset" />
                    </div>
                    <div className="service-content-box">
                      <h4 className="h4 service-item-title">Multichannel Support</h4>
                      <p className="service-item-text">
                        Delivering clear, empathetic support across voice, chat, and email while
                        maintaining high CSAT and SLA adherence.
                      </p>
                    </div>
                  </li>

                  <li className="service-item">
                    <div className="service-icon-box">
                      <i className="fa-solid fa-screwdriver-wrench" />
                    </div>
                    <div className="service-content-box">
                      <h4 className="h4 service-item-title">Incident Troubleshooting</h4>
                      <p className="service-item-text">
                        Performing root-cause and technical analysis to resolve cases efficiently
                        and reduce mean time to resolution (MTTR).
                      </p>
                    </div>
                  </li>

                  <li className="service-item">
                    <div className="service-icon-box">
                      <i className="fa-solid fa-clipboard-check" />
                    </div>
                    <div className="service-content-box">
                      <h4 className="h4 service-item-title">Data Annotation &amp; QA</h4>
                      <p className="service-item-text">
                        Ensuring data annotation accuracy, AI quality control, and compliance with
                        established quality assurance standards.
                      </p>
                    </div>
                  </li>

                  <li className="service-item">
                    <div className="service-icon-box">
                      <i className="fa-solid fa-diagram-project" />
                    </div>
                    <div className="service-content-box">
                      <h4 className="h4 service-item-title">Escalations &amp; Process</h4>
                      <p className="service-item-text">
                        Managing CRM &amp; ticketing workflows, structured escalations, and
                        continuous process optimization.
                      </p>
                    </div>
                  </li>
                </ul>
              </section>
            </article>
          )}

          {activeTab === 'resume' && (
            <article className="content-card">
              <header className="resume-header">
                <h2 className="h2 article-title">Resume</h2>
                <a
                  href="/Vishal_Vyas_Resume.pdf"
                  download="Vishal_Vyas_Resume.pdf"
                  className="btn btn-primary"
                >
                  <i className="fa-solid fa-file-arrow-down" />
                  <span>Download Resume</span>
                </a>
              </header>

              <section className="timeline">
                <div className="title-wrapper">
                  <div className="icon-box">
                    <i className="fa-solid fa-briefcase" />
                  </div>
                  <h3 className="h3">Experience</h3>
                </div>

                <ol className="timeline-list">
                  {EXPERIENCE.map((item) => (
                    <li key={`${item.company}-${item.period}`} className="timeline-item">
                      <h4 className="h4 timeline-item-title">
                        {item.role} — {item.company}
                      </h4>
                      <span className="timeline-meta">
                        {item.period} | {item.location}
                      </span>
                      <ul className="timeline-points">
                        {item.points.map((pt, idx) => (
                          <li key={idx}>{pt}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="timeline">
                <div className="title-wrapper">
                  <div className="icon-box">
                    <i className="fa-solid fa-graduation-cap" />
                  </div>
                  <h3 className="h3">Education</h3>
                </div>

                <ol className="timeline-list">
                  {EDUCATION.map((edu) => (
                    <li key={edu.institution} className="timeline-item">
                      <h4 className="h4 timeline-item-title">{edu.institution}</h4>
                      <p className="timeline-text">{edu.degree}</p>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="resume-sub-section">
                <h3 className="h3 section-heading">Skills</h3>
                <div className="pill-grid">
                  {SKILLS.map((skill) => (
                    <span key={skill} className="accent-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </section>

              <section className="resume-sub-section">
                <h3 className="h3 section-heading">Languages</h3>
                <div className="two-col-grid">
                  {LANGUAGES.map((lang) => (
                    <div key={lang.name} className="info-card">
                      <strong>{lang.name}</strong>
                      <span>{lang.level}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="resume-sub-section">
                <h3 className="h3 section-heading">Courses &amp; Certifications</h3>
                <ul className="cert-list">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert} className="cert-item">
                      <i className="fa-solid fa-certificate" />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </article>
          )}

          {activeTab === 'portfolio' && (
            <article className="content-card">
              <header>
                <h2 className="h2 article-title">Portfolio</h2>
              </header>

              <section className="projects">
                <ul className="project-list">
                  {PROJECTS.map((project) => (
                    <li key={project.title} className="project-card">
                      <div className="project-top">
                        <span className="project-category">{project.category}</span>
                        <h3 className="h3 project-title">{project.title}</h3>
                        <p className="project-desc">{project.desc}</p>
                      </div>
                      <div className="pill-grid">
                        {project.stack.map((tech) => (
                          <span key={tech} className="stack-pill">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="project-links">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary"
                        >
                          <i className="fa-brands fa-github" />
                          <span>Source Code</span>
                        </a>
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary"
                        >
                          <i className="fa-solid fa-arrow-up-right-from-square" />
                          <span>Live Site</span>
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            </article>
          )}

          {activeTab === 'contact' && (
            <article className="content-card">
              <header>
                <h2 className="h2 article-title">Contact</h2>
              </header>

              <section className="contact-cards">
                <div className="info-card">
                  <strong>Email</strong>
                  <a href="mailto:vyasvishal6@gmail.com">vyasvishal6@gmail.com</a>
                </div>
                <div className="info-card">
                  <strong>Phone</strong>
                  <a href="tel:+919885562230">(+91) 98855 62230</a>
                </div>
                <div className="info-card">
                  <strong>Location</strong>
                  <span>Telangana, India</span>
                </div>
                <div className="info-card">
                  <strong>LinkedIn</strong>
                  <a
                    href="https://www.linkedin.com/in/vyasvishal6"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    linkedin.com/in/vyasvishal6
                  </a>
                </div>
                <div className="info-card">
                  <strong>GitHub</strong>
                  <a
                    href="https://github.com/vyasvishal6"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    github.com/vyasvishal6
                  </a>
                </div>
              </section>
            </article>
          )}
        </div>
      </main>

      <style jsx global>{`
        :root {
          --bg-dark: #121212;
          --surface: #1e1e1f;
          --surface-2: #2b2b2c;
          --border: #383838;
          --text: #fafafa;
          --text-muted: #d6d6d6;
          --accent: #ffdb70;
          --accent-2: #ffbc5e;
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          background: var(--bg-dark);
          color: var(--text);
          font-family: 'Poppins', -apple-system, BlinkMacSystemFont, sans-serif;
          line-height: 1.6;
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        ul,
        ol {
          list-style: none;
        }

        .page-shell {
          max-width: 1200px;
          margin: 40px auto;
          padding: 0 20px;
          display: grid;
          grid-template-columns: 300px 1fr;
          gap: 24px;
          align-items: start;
        }

        .sidebar,
        .content-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 28px;
          box-shadow: 0 16px 32px rgba(0, 0, 0, 0.28);
        }

        .sidebar {
          position: sticky;
          top: 24px;
        }

        .sidebar-info {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 14px;
        }

        .avatar-box {
          width: 112px;
          height: 112px;
          border-radius: 24px;
          overflow: hidden;
          background: var(--surface-2);
          border: 2px solid var(--border);
        }

        .avatar-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .name {
          font-size: 1.45rem;
          font-weight: 600;
        }

        .title {
          display: inline-block;
          margin-top: 6px;
          padding: 5px 12px;
          border-radius: 8px;
          background: var(--surface-2);
          color: var(--accent);
          font-size: 0.78rem;
          font-weight: 500;
        }

        .info-more-btn {
          display: none;
          align-items: center;
          gap: 8px;
          background: var(--surface-2);
          color: var(--accent);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 6px 12px;
          cursor: pointer;
          font-size: 0.8rem;
        }

        .separator {
          height: 1px;
          background: var(--border);
          margin: 20px 0;
        }

        .contacts-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .icon-box {
          width: 40px;
          height: 40px;
          min-width: 40px;
          border-radius: 12px;
          background: var(--surface-2);
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent);
        }

        .contact-title {
          font-size: 0.72rem;
          text-transform: uppercase;
          color: #9f9f9f;
        }

        .contact-link,
        .contact-text {
          font-size: 0.85rem;
          color: var(--text);
          word-break: break-word;
        }

        .contact-link:hover {
          color: var(--accent);
        }

        .sidebar-actions {
          margin-bottom: 18px;
        }

        .social-list {
          display: flex;
          justify-content: center;
          gap: 14px;
        }

        .social-link {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: var(--surface-2);
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
          transition: color 0.2s, border-color 0.2s;
        }

        .social-link:hover {
          color: var(--accent);
          border-color: var(--accent);
        }

        .main-content {
          position: relative;
        }

        .navbar {
          background: rgba(43, 43, 44, 0.85);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 8px 16px;
          margin-bottom: 18px;
        }

        .navbar-list {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .navbar-link {
          background: transparent;
          border: none;
          color: var(--text-muted);
          font-family: inherit;
          font-size: 0.92rem;
          font-weight: 500;
          padding: 8px 14px;
          border-radius: 10px;
          cursor: pointer;
          transition: color 0.2s, background 0.2s;
        }

        .navbar-link:hover,
        .navbar-link.active {
          color: var(--accent);
          background: var(--surface-2);
        }

        .article-title {
          font-size: 1.75rem;
          font-weight: 600;
          margin-bottom: 20px;
          padding-bottom: 12px;
          border-bottom: 3px solid var(--accent);
          display: inline-block;
        }

        .about-text p {
          color: var(--text-muted);
          margin-bottom: 14px;
          font-size: 0.95rem;
        }

        .cta-row {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin: 22px 0 30px;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 10px 18px;
          border-radius: 12px;
          font-family: inherit;
          font-size: 0.88rem;
          font-weight: 500;
          cursor: pointer;
          border: 1px solid transparent;
          transition: transform 0.15s, opacity 0.15s;
        }

        .btn:hover {
          transform: translateY(-1px);
        }

        .btn-primary {
          background: linear-gradient(135deg, var(--accent), var(--accent-2));
          color: #121212;
          font-weight: 600;
        }

        .btn-secondary {
          background: var(--surface-2);
          border-color: var(--border);
          color: var(--accent);
        }

        .full-width {
          width: 100%;
        }

        .service-title,
        .section-heading {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 16px;
        }

        .service-list {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        .service-item {
          display: flex;
          gap: 14px;
          background: var(--surface-2);
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 18px;
        }

        .service-icon-box {
          font-size: 1.35rem;
          color: var(--accent);
          padding-top: 2px;
        }

        .service-item-title {
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: 6px;
        }

        .service-item-text {
          font-size: 0.86rem;
          color: var(--text-muted);
        }

        .resume-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 12px;
        }

        .timeline {
          margin-bottom: 30px;
        }

        .title-wrapper {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 18px;
        }

        .timeline-list {
          border-left: 2px solid var(--border);
          margin-left: 19px;
          padding-left: 22px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .timeline-item {
          position: relative;
        }

        .timeline-item::before {
          content: '';
          position: absolute;
          left: -29px;
          top: 6px;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 0 4px var(--surface-2);
        }

        .timeline-item-title {
          font-size: 1rem;
          font-weight: 600;
        }

        .timeline-meta {
          display: inline-block;
          color: var(--accent);
          font-size: 0.84rem;
          margin: 4px 0 8px;
        }

        .timeline-text {
          color: var(--text-muted);
          font-size: 0.9rem;
        }

        .timeline-points {
          display: flex;
          flex-direction: column;
          gap: 6px;
          color: var(--text-muted);
          font-size: 0.88rem;
          padding-left: 16px;
          list-style: disc;
        }

        .resume-sub-section {
          margin-top: 26px;
        }

        .pill-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .accent-pill,
        .stack-pill {
          background: var(--surface-2);
          border: 1px solid var(--border);
          color: var(--text);
          padding: 7px 13px;
          border-radius: 10px;
          font-size: 0.84rem;
        }

        .accent-pill:hover {
          border-color: var(--accent);
          color: var(--accent);
        }

        .two-col-grid,
        .contact-cards {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
        }

        .info-card {
          background: var(--surface-2);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 14px 16px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          font-size: 0.88rem;
        }

        .info-card strong {
          color: var(--accent);
          font-size: 0.82rem;
          text-transform: uppercase;
        }

        .info-card a:hover {
          color: var(--accent);
        }

        .cert-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .cert-item {
          display: flex;
          align-items: center;
          gap: 12px;
          background: var(--surface-2);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 12px 16px;
          font-size: 0.9rem;
        }

        .cert-item i {
          color: var(--accent);
        }

        .project-list {
          display: grid;
          grid-template-columns: 1fr;
          gap: 18px;
        }

        .project-card {
          background: var(--surface-2);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 22px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .project-category {
          color: var(--accent);
          font-size: 0.78rem;
          font-weight: 600;
          text-transform: uppercase;
        }

        .project-title {
          font-size: 1.2rem;
          margin: 4px 0 8px;
        }

        .project-desc {
          color: var(--text-muted);
          font-size: 0.9rem;
        }

        .project-links {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        @media (max-width: 900px) {
          .page-shell {
            grid-template-columns: 1fr;
          }

          .sidebar {
            position: static;
          }

          .info-more-btn {
            display: inline-flex;
          }

          .sidebar-info-more {
            display: none;
          }

          .sidebar.active .sidebar-info-more {
            display: block;
          }

          .service-list,
          .two-col-grid,
          .contact-cards {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
