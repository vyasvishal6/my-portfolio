import { useState } from 'react';
import Head from 'next/head';

const EXPERIENCE = [
  {
    role: 'Senior Associate',
    company: 'Tech Mahindra',
    period: 'November 2025 - Present',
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
    period: 'September 2024 - March 2025',
    location: 'India',
    points: [
      'Provided multichannel customer assistance across voice, chat, and email with a focus on first-contact resolution.',
      'Investigated order, account, and technical issues using CRM and ticketing systems while maintaining SLA compliance.',
    ],
  },
  {
    role: 'Associate Account Management',
    company: 'Sutherland',
    period: 'November 2023 - December 2023',
    location: 'India',
    points: [
      'Supported account management operations, client communications, and timely case resolution.',
      'Maintained accurate CRM documentation and followed quality assurance guidelines.',
    ],
  },
  {
    role: 'Senior Annotator',
    company: 'iMerit Technology',
    period: 'January 2023 - August 2023',
    location: 'India',
    points: [
      'Executed data annotation and AI quality control tasks to ensure high-precision training datasets.',
      'Reviewed annotated outputs for compliance with project guidelines and supported process optimization.',
    ],
  },
  {
    role: 'Customer Service Associate',
    company: 'Teleperformance',
    period: 'July 2021 - May 2022',
    location: 'India',
    points: [
      'Handled inbound customer inquiries, troubleshooting issues and delivering empathetic customer experience (CX).',
      'Logged cases in CRM tools and escalated complex issues according to defined SLA workflows.',
    ],
  },
];

const EDUCATION = [
  {
    level: 'Undergraduate',
    institution: 'Masterji Degree & PG College',
    degree: 'Bachelor of Business Administration - BBA',
  },
  {
    level: '10+2',
    institution: 'SR Junior College',
    degree: 'Intermediate (10+2), Maths Physics Chemistry',
  },
  {
    level: 'Secondary',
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
  'English (Professional Working)',
  'Hindi (Native or Bilingual)',
  'Telugu (Limited Working)',
  'Rajasthani (Native or Bilingual)',
];

const SERVICES = [
  {
    title: 'Technical Support & Troubleshooting',
    description:
      'End-to-end technical diagnostics, log analysis, and root-cause resolution across voice, chat, and email channels to maximize First-Contact Resolution (FCR).',
    icon: 'support',
  },
  {
    title: 'Incident & Escalation Management',
    description:
      'Handling high-priority account security events, subscription billing anomalies, order lifecycles, and cross-functional vendor SLA tracking.',
    icon: 'incident',
  },
  {
    title: 'AI Data Annotation & Quality Control',
    description:
      'Quality assurance, compliance audits, and dataset validation for computer vision and machine learning pipelines to improve AI model accuracy.',
    icon: 'ai',
  },
  {
    title: 'CX Strategy & Process Optimization',
    description:
      'Streamlining CRM workflows and enforcing data integrity standards to consistently elevate Customer Satisfaction (CSAT) and reduce MTTR.',
    icon: 'cx',
  },
];

const PORTFOLIO_ITEMS = [
  {
    category: 'Web Development',
    eyebrow: 'WEB DEVELOPMENT • PERSONAL PROJECT',
    title: 'Personal Portfolio Website',
    description:
      'Responsive personal portfolio built with Next.js and React, hosted on GitHub and deployed via Vercel.',
    tags: ['Next.js', 'React', 'GitHub', 'Vercel'],
    year: '2026',
    repoUrl: 'https://github.com/vyasvishal6/my-portfolio',
    liveUrl: 'https://vyasvishal6.vercel.app/',
  },
  {
    category: 'Technical Support',
    eyebrow: 'TECHNICAL SUPPORT • TECH MAHINDRA',
    title: 'Multichannel Technical & Escalation Support',
    description:
      'Delivering multichannel technical and customer support, performing root-cause analysis, and collaborating with internal teams to improve MTTR.',
    tags: ['Root-Cause Analysis', 'SLA & CSAT', 'Escalations'],
    year: '2025 - Present',
  },
  {
    category: 'Technical Support',
    eyebrow: 'CUSTOMER EXPERIENCE • AMAZON',
    title: 'High-Volume CRM & Order Lifecycle Resolution',
    description:
      'Provided multichannel customer assistance across voice, chat, and email with a focus on first-contact resolution and SLA compliance.',
    tags: ['Voice / Chat / Email', 'CRM & Ticketing', 'FCR'],
    year: '2024 - 2025',
  },
  {
    category: 'AI & Data QA',
    eyebrow: 'AI & DATA QA • IMERIT TECHNOLOGY',
    title: 'AI Training Dataset Annotation & Quality Control',
    description:
      'Executed data annotation and AI quality control tasks, reviewing outputs for guideline compliance and supporting process optimization.',
    tags: ['Data Annotation', 'AI Quality Control', 'QA Audits'],
    year: '2023',
  },
  {
    category: 'Leadership & Programs',
    eyebrow: 'LEADERSHIP & PROGRAMS • MCKINSEY & COMPANY',
    title: 'McKinsey.org Forward Program',
    description:
      'Completed McKinsey & Company leadership and problem-solving program focused on structured thinking, adaptability, and digital collaboration.',
    tags: ['Problem Solving', 'Leadership', 'Communication'],
    year: 'Alumni',
  },
];

function ServiceIcon({ type }) {
  if (type === 'support') {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </svg>
    );
  }
  if (type === 'incident') {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    );
  }
  if (type === 'ai') {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
      </svg>
    );
  }
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v18h18" />
      <path d="M7 14l4-4 4 4 5-5" />
    </svg>
  );
}

export default function Home() {
  const [activeTab, setActiveTab] = useState('About');
  const [portfolioFilter, setPortfolioFilter] = useState('All');
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [formSent, setFormSent] = useState(false);

  const navItems = ['About', 'Resume', 'Portfolio', 'Contact'];
  const portfolioCategories = ['All', 'Web Development', 'Technical Support', 'AI & Data QA', 'Leadership & Programs'];

  const filteredPortfolio =
    portfolioFilter === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === portfolioFilter);

  const handleNavClick = (tab) => {
    setActiveTab(tab);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${contactForm.name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\n${contactForm.message}`
    );
    if (typeof window !== 'undefined') {
      window.location.href = `mailto:vyasvishal6@gmail.com?subject=${subject}&body=${body}`;
    }
    setFormSent(true);
  };

  return (
    <>
      <Head>
        <title>Vishal Vyas | Portfolio</title>
        <meta
          name="description"
          content="Vishal Vyas — Senior Associate at Tech Mahindra | Ex-Amazon | McKinsey Forward Alumni"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/webp" href="/3a10e8ef-177b-4674-a1cb-f24afbbe5152.webp" />
      </Head>

      <div className="page-shell">
        <header className="site-header">
          <div className="container header-inner">
            <button
              type="button"
              className="brand-btn"
              onClick={() => handleNavClick('About')}
              aria-label="Go to About section"
            >
              <img src="/3a10e8ef-177b-4674-a1cb-f24afbbe5152.webp" alt="Vishal Vyas" className="brand-badge" style={{ objectFit: 'cover' }} />
              <span className="brand-name">
                <strong>Vishal</strong> <span>Vyas</span>
              </span>
            </button>

            <nav className="nav-links" aria-label="Primary navigation">
              {navItems.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`nav-btn ${activeTab === item ? 'active' : ''}`}
                  onClick={() => handleNavClick(item)}
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>
        </header>

        <main className="main-content">
          {activeTab === 'About' && (
            <div className="container">
              <section className="hero-section">
                <div className="hero-avatar-wrap">
                  <img
                    src="/Img_2026_12_12_21_37_05.jpeg"
                    alt="Vishal Vyas"
                    className="hero-avatar"
                  />
                </div>
                <div className="hero-text">
                  <p className="hero-subtitle">
                    Senior Associate at Tech Mahindra | Ex-Amazon | McKinsey Forward Alumni
                  </p>
                  <h1 className="hero-title">Vishal Vyas</h1>
                  <p className="hero-bio">
                    Dynamic and results-driven Customer Support and Technical Specialist based in Hyderabad, India,
                    with extensive experience in multichannel assistance, complex incident troubleshooting, and AI data
                    annotation quality control. Proven track record of elevating CSAT scores, reducing Mean Time to
                    Resolution (MTTR), and upholding rigorous SLA standards across high-volume enterprise environments.
                  </p>
                  <div className="hero-actions">
                    <a
                      href="/Vishal_Vyas_Resume.pdf"
                      download
                      className="btn-primary-outline"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="7 10 12 15 17 10" />
                        <line x1="12" y1="15" x2="12" y2="3" />
                      </svg>
                      <span>Download Resume</span>
                    </a>
                    <button
                      type="button"
                      className="btn-secondary-dark"
                      onClick={() => handleNavClick('Contact')}
                    >
                      Contact Me
                    </button>
                  </div>
                </div>
              </section>

              <section className="what-i-do-section">
                <h2 className="section-heading">What I Do</h2>
                <div className="services-grid">
                  {SERVICES.map((service) => (
                    <div key={service.title} className="service-card">
                      <div className="service-icon">
                        <ServiceIcon type={service.icon} />
                      </div>
                      <div className="service-body">
                        <h3 className="service-title">{service.title}</h3>
                        <p className="service-desc">{service.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {activeTab === 'Resume' && (
            <div className="container">
              <div className="page-banner">
                <div>
                  <h1 className="page-title">Resume</h1>
                  <p className="page-subtitle">
                    Experience, Education, Skills &amp; Certifications
                  </p>
                </div>
                <a href="/Vishal_Vyas_Resume.pdf" download className="btn-primary-outline">
                  Download PDF
                </a>
              </div>

              <div className="resume-grid">
                <div className="resume-left">
                  <div className="resume-block">
                    <h2 className="section-heading">Experience</h2>
                    <div className="timeline">
                      {EXPERIENCE.map((item) => (
                        <div key={`${item.company}-${item.role}`} className="timeline-item">
                          <span className="timeline-dot" />
                          <div className="timeline-meta">
                            <span className="date-pill">{item.period}</span>
                            <span className="meta-org">
                              {item.company} &bull; {item.location}
                            </span>
                          </div>
                          <h3 className="timeline-role">{item.role}</h3>
                          <ul className="timeline-points">
                            {item.points.map((pt, idx) => (
                              <li key={idx}>{pt}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="resume-block">
                    <h2 className="section-heading">Education</h2>
                    <div className="timeline">
                      {EDUCATION.map((edu) => (
                        <div key={edu.institution} className="timeline-item">
                          <span className="timeline-dot" />
                          <div className="timeline-meta">
                            <span className="date-pill">{edu.level}</span>
                            <span className="meta-org">{edu.institution}</span>
                          </div>
                          <h3 className="timeline-role">{edu.degree}</h3>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="resume-right">
                  <div className="sidebar-card">
                    <h2 className="section-heading">Core Skills</h2>
                    <div className="pill-wrap">
                      {SKILLS.map((skill) => (
                        <span key={skill} className="tag-pill">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="sidebar-card">
                    <h2 className="section-heading">Courses &amp; Certifications</h2>
                    <div className="cert-list">
                      {CERTIFICATIONS.map((cert) => (
                        <div key={cert.title} className="cert-item">
                          <p className="cert-title">{cert.title}</p>
                          <p className="cert-issuer">{cert.issuer}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="sidebar-card">
                    <h2 className="section-heading">Languages</h2>
                    <div className="pill-wrap">
                      {LANGUAGES.map((lang) => (
                        <span key={lang} className="tag-pill">
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Portfolio' && (
            <div className="container">
              <div className="page-banner">
                <div>
                  <h1 className="page-title">Portfolio</h1>
                  <p className="page-subtitle">
                    Projects, Domain Expertise &amp; Certifications
                  </p>
                </div>
              </div>

              <div className="filter-row">
                {portfolioCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`filter-btn ${portfolioFilter === cat ? 'active' : ''}`}
                    onClick={() => setPortfolioFilter(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="portfolio-grid">
                {filteredPortfolio.map((item) => (
                  <article key={item.title} className="portfolio-card">
                    <div>
                      <p className="portfolio-eyebrow">{item.eyebrow}</p>
                      <h3 className="portfolio-title">{item.title}</h3>
                      <p className="portfolio-desc">{item.description}</p>
                      {(item.repoUrl || item.liveUrl) && (
                        <div className="portfolio-links">
                          {item.liveUrl && (
                            <a href={item.liveUrl} target="_blank" rel="noopener noreferrer" className="portfolio-link">
                              Live Site
                            </a>
                          )}
                          {item.repoUrl && (
                            <a href={item.repoUrl} target="_blank" rel="noopener noreferrer" className="portfolio-link">
                              GitHub Repo
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="portfolio-footer">
                      <div className="portfolio-tags">
                        {item.tags.map((tag) => (
                          <span key={tag} className="mini-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="portfolio-year">{item.year}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'Contact' && (
            <div className="container">
              <div className="page-banner">
                <div>
                  <h1 className="page-title">Contact</h1>
                  <p className="page-subtitle">Get In Touch</p>
                </div>
              </div>

              <div className="contact-cards-grid">
                <div className="contact-info-card">
                  <div className="contact-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="contact-card-title">Hyderabad</h3>
                    <p className="contact-card-sub">Telangana, India</p>
                  </div>
                </div>

                <a href="tel:+919885562230" className="contact-info-card">
                  <div className="contact-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="contact-card-title">(+91) 98855 62230</h3>
                    <p className="contact-card-sub">Call or WhatsApp</p>
                  </div>
                </a>

                <a href="mailto:vyasvishal6@gmail.com" className="contact-info-card">
                  <div className="contact-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="contact-card-title">vyasvishal6@gmail.com</h3>
                    <p className="contact-card-sub">Mail me anytime</p>
                  </div>
                </a>
              </div>

              <div className="contact-form-wrap">
                <div className="contact-form-card">
                  <h2 className="section-heading">Send a Message</h2>
                  <form onSubmit={handleContactSubmit} className="contact-form">
                    <div className="form-row">
                      <input
                        type="text"
                        placeholder="Full Name"
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        className="form-input"
                      />
                      <input
                        type="email"
                        placeholder="Email Address"
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        className="form-input"
                      />
                    </div>
                    <textarea
                      placeholder="Your Message..."
                      rows={5}
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="form-textarea"
                    />
                    <div className="form-actions">
                      <button type="submit" className="btn-primary-outline">
                        Send Message
                      </button>
                      {formSent && (
                        <span className="form-sent-note">
                          Email client opened for vyasvishal6@gmail.com
                        </span>
                      )}
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}
        </main>

        <footer className="site-footer">
          <div className="container footer-inner">
            <div className="footer-links">
              <a
                href="https://www.linkedin.com/in/vyasvishal6"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a href="mailto:vyasvishal6@gmail.com">Email</a>
              <a href="tel:+919885562230">Phone</a>
            </div>
            <p className="footer-copy">&copy; 2026 All Rights Reserved Vishal Vyas.</p>
          </div>
        </footer>
      </div>

      <style jsx global>{`
        *,
        *::before,
        *::after {
          box-sizing: border-box;
        }
        html,
        body {
          margin: 0;
          padding: 0;
          background-color: #111111;
          color: #f5f5f5;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
          -webkit-font-smoothing: antialiased;
        }
        a {
          color: inherit;
          text-decoration: none;
        }
        button {
          font-family: inherit;
        }
        .page-shell {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: #111111;
        }
        .container {
          width: 100%;
          max-width: 1120px;
          margin: 0 auto;
          padding: 0 24px;
        }
        .site-header {
          position: sticky;
          top: 0;
          z-index: 30;
          background: rgba(17, 17, 17, 0.94);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid #222222;
        }
        .header-inner {
          height: 76px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }
        .brand-btn {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background: transparent;
          border: none;
          padding: 0;
          cursor: pointer;
          color: #ffffff;
        }
        .brand-badge {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #f5c518;
          color: #111111;
          font-weight: 800;
          font-size: 18px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .brand-name {
          font-size: 18px;
          letter-spacing: -0.01em;
        }
        .brand-name strong {
          color: #ffffff;
          font-weight: 700;
        }
        .brand-name span {
          color: #d4d4d4;
          font-weight: 400;
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 28px;
        }
        .nav-btn {
          background: transparent;
          border: none;
          border-bottom: 2px solid transparent;
          padding: 8px 2px;
          font-size: 14px;
          font-weight: 500;
          color: #9e9e9e;
          cursor: pointer;
          transition: color 0.2s ease, border-color 0.2s ease;
        }
        .nav-btn:hover {
          color: #ffffff;
        }
        .nav-btn.active {
          color: #ffffff;
          border-bottom-color: #f5c518;
        }
        .main-content {
          flex: 1;
          padding: 56px 0 72px;
        }
        .hero-section {
          display: flex;
          align-items: center;
          gap: 56px;
          padding: 20px 0 64px;
        }
        .hero-avatar-wrap {
          flex-shrink: 0;
          width: 280px;
          height: 280px;
          border-radius: 50%;
          padding: 10px;
          background: #1a1a1a;
          border: 1px solid #2b2b2b;
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.55);
          overflow: hidden;
        }
        .hero-avatar {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover; object-position: center 15%;
          display: block;
        }
        .hero-text {
          flex: 1;
        }
        .hero-subtitle {
          margin: 0 0 10px;
          font-size: 14px;
          font-weight: 500;
          color: #a3a3a3;
        }
        .hero-title {
          margin: 0 0 18px;
          font-size: 46px;
          line-height: 1.15;
          font-weight: 700;
          color: #ffffff;
          letter-spacing: -0.02em;
        }
        .hero-bio {
          margin: 0 0 28px;
          font-size: 15px;
          line-height: 1.75;
          color: #b5b5b5;
          max-width: 640px;
        }
        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
        }
        .btn-primary-outline {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 11px 24px;
          border-radius: 999px;
          border: 1.5px solid #f5c518;
          background: transparent;
          color: #ffffff;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s ease, color 0.2s ease;
        }
        .btn-primary-outline:hover {
          background: #f5c518;
          color: #111111;
        }
        .btn-secondary-dark {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 11px 26px;
          border-radius: 999px;
          border: 1.5px solid #3a3a3a;
          background: #1d1d1d;
          color: #ffffff;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: border-color 0.2s ease, background 0.2s ease;
        }
        .btn-secondary-dark:hover {
          border-color: #666666;
          background: #262626;
        }
        .what-i-do-section {
          padding-top: 16px;
        }
        .section-heading {
          position: relative;
          display: inline-block;
          margin: 0 0 28px;
          font-size: 22px;
          font-weight: 700;
          color: #ffffff;
          padding-bottom: 10px;
        }
        .section-heading::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: 0;
          width: 44px;
          height: 2px;
          background: #f5c518;
        }
        .services-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 24px;
        }
        .service-card {
          display: flex;
          align-items: flex-start;
          gap: 18px;
          padding: 26px;
          border-radius: 14px;
          background: #181818;
          border: 1px solid #262626;
        }
        .service-icon {
          flex-shrink: 0;
          color: #f5c518;
          margin-top: 2px;
        }
        .service-title {
          margin: 0 0 8px;
          font-size: 17px;
          font-weight: 700;
          color: #ffffff;
        }
        .service-desc {
          margin: 0;
          font-size: 14px;
          line-height: 1.65;
          color: #a3a3a3;
        }
        .page-banner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
          padding-bottom: 24px;
          margin-bottom: 36px;
          border-bottom: 1px solid #242424;
        }
        .page-title {
          margin: 0 0 6px;
          font-size: 34px;
          font-weight: 700;
          color: #ffffff;
        }
        .page-subtitle {
          margin: 0;
          font-size: 14px;
          color: #a3a3a3;
        }
        .resume-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr);
          gap: 40px;
          align-items: start;
        }
        .resume-block {
          margin-bottom: 44px;
        }
        .timeline {
          position: relative;
          border-left: 1px solid #2b2b2b;
          padding-left: 26px;
          margin-left: 8px;
        }
        .timeline-item {
          position: relative;
          margin-bottom: 32px;
        }
        .timeline-item:last-child {
          margin-bottom: 0;
        }
        .timeline-dot {
          position: absolute;
          left: -32px;
          top: 5px;
          width: 11px;
          height: 11px;
          border-radius: 50%;
          background: #111111;
          border: 2px solid #f5c518;
        }
        .timeline-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px;
          margin-bottom: 8px;
        }
        .date-pill {
          display: inline-block;
          padding: 3px 10px;
          border-radius: 999px;
          background: rgba(245, 197, 24, 0.14);
          border: 1px solid rgba(245, 197, 24, 0.35);
          color: #f5c518;
          font-size: 12px;
          font-weight: 600;
        }
        .meta-org {
          font-size: 13px;
          color: #9e9e9e;
        }
        .timeline-role {
          margin: 0 0 8px;
          font-size: 17px;
          font-weight: 700;
          color: #ffffff;
        }
        .timeline-points {
          margin: 0;
          padding-left: 18px;
          color: #b0b0b0;
          font-size: 14px;
          line-height: 1.65;
        }
        .timeline-points li {
          margin-bottom: 6px;
        }
        .resume-right {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .sidebar-card {
          padding: 24px;
          border-radius: 14px;
          background: #181818;
          border: 1px solid #262626;
        }
        .pill-wrap {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .tag-pill {
          display: inline-block;
          padding: 6px 12px;
          border-radius: 8px;
          background: #222222;
          border: 1px solid #2f2f2f;
          color: #dcdcdc;
          font-size: 12.5px;
        }
        .cert-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .cert-title {
          margin: 0 0 3px;
          font-size: 14px;
          font-weight: 600;
          color: #ffffff;
        }
        .cert-issuer {
          margin: 0;
          font-size: 13px;
          color: #f5c518;
        }
        .filter-row {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 28px;
        }
        .filter-btn {
          padding: 8px 18px;
          border-radius: 999px;
          border: 1px solid #2c2c2c;
          background: #181818;
          color: #b5b5b5;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .filter-btn:hover {
          color: #ffffff;
          border-color: #4a4a4a;
        }
        .filter-btn.active {
          border-color: #f5c518;
          color: #f5c518;
          background: rgba(245, 197, 24, 0.1);
        }
        .portfolio-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
        }
        .portfolio-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 24px;
          border-radius: 14px;
          background: #181818;
          border: 1px solid #262626;
        }
        .portfolio-eyebrow {
          margin: 0 0 10px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.06em;
          color: #f5c518;
          text-transform: uppercase;
        }
        .portfolio-title {
          margin: 0 0 10px;
          font-size: 18px;
          font-weight: 700;
          color: #ffffff;
          line-height: 1.35;
        }
        .portfolio-desc {
          margin: 0 0 16px;
          font-size: 14px;
          line-height: 1.6;
          color: #a3a3a3;
        }
        .portfolio-links {
          display: flex;
          gap: 12px;
          margin-bottom: 16px;
        }
        .portfolio-link {
          font-size: 13px;
          font-weight: 600;
          color: #f5c518;
          text-decoration: underline;
        }
        .portfolio-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding-top: 14px;
          border-top: 1px solid #262626;
        }
        .portfolio-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .mini-tag {
          padding: 3px 8px;
          border-radius: 6px;
          background: #232323;
          color: #c9c9c9;
          font-size: 11px;
        }
        .portfolio-year {
          font-size: 12px;
          color: #8f8f8f;
          white-space: nowrap;
        }
        .contact-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
          margin-bottom: 32px;
        }
        .contact-info-card {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 22px;
          border-radius: 14px;
          background: #181818;
          border: 1px solid #262626;
          transition: border-color 0.2s ease;
        }
        .contact-info-card:hover {
          border-color: #3f3f3f;
        }
        .contact-icon {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          background: rgba(245, 197, 24, 0.12);
          color: #f5c518;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .contact-card-title {
          margin: 0 0 4px;
          font-size: 16px;
          font-weight: 700;
          color: #ffffff;
        }
        .contact-card-sub {
          margin: 0;
          font-size: 13px;
          color: #9e9e9e;
        }
        .contact-form-wrap {
          max-width: 740px;
        }
        .contact-form-card {
          padding: 28px;
          border-radius: 14px;
          background: #181818;
          border: 1px solid #262626;
        }
        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .form-row {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }
        .form-input,
        .form-textarea {
          width: 100%;
          padding: 12px 14px;
          border-radius: 8px;
          border: 1px solid #2e2e2e;
          background: #111111;
          color: #ffffff;
          font-size: 14px;
          font-family: inherit;
          outline: none;
        }
        .form-input:focus,
        .form-textarea:focus {
          border-color: #f5c518;
        }
        .form-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 14px;
        }
        .form-sent-note {
          font-size: 13px;
          color: #f5c518;
        }
        .site-footer {
          border-top: 1px solid #222222;
          padding: 24px 0;
          background: #111111;
        }
        .footer-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
        }
        .footer-links {
          display: flex;
          align-items: center;
          gap: 22px;
          font-size: 13.5px;
          color: #a3a3a3;
        }
        .footer-links a:hover {
          color: #f5c518;
        }
        .footer-copy {
          margin: 0;
          font-size: 13px;
          color: #7d7d7d;
        }
        @media (max-width: 900px) {
          .hero-section {
            flex-direction: column;
            text-align: center;
            gap: 32px;
          }
          .hero-actions {
            justify-content: center;
          }
          .services-grid,
          .resume-grid,
          .portfolio-grid,
          .contact-cards-grid,
          .form-row {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 600px) {
          .header-inner {
            height: auto;
            padding: 14px 0;
            flex-direction: column;
          }
          .nav-links {
            gap: 18px;
          }
          .hero-avatar-wrap {
            width: 210px;
            height: 210px;
          }
          .hero-title {
            font-size: 34px;
          }
        }
      `}</style>
    </>
  );
}
