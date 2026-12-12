import Head from 'next/head';
import { useState } from 'react';

const PROJECTS = [
  {
    category: 'Leadership & Strategy',
    icon: 'fa-solid fa-rocket',
    tag: 'Leadership & Strategy',
    title: 'Personal Portfolio Website — GitHub & Vercel',
    desc: 'Designed, version-controlled on GitHub, and deployed on Vercel using Next.js with a dark yellow-accented UI, custom favicon, and resume download.',
    stack: ['Next.js', 'GitHub', 'Vercel'],
  },
  {
    category: 'CX & Operations',
    icon: 'fa-solid fa-gauge-high',
    tag: 'CX & Operations',
    title: 'High-Priority Escalation Playbook',
    desc: 'Standardized triage workflows and response templates for critical enterprise escalations, reducing average resolution time by 24% across shifts.',
    stack: ['SLA Triage', 'Root Cause', 'Playbooks'],
  },
  {
    category: 'Technical Support',
    icon: 'fa-solid fa-server',
    tag: 'Technical Support',
    title: 'SaaS Onboarding & API Diagnostics',
    desc: 'Built structured troubleshooting guides for authentication, webhook delivery, and CRM integrations to empower Tier-1 and Tier-2 support engineers.',
    stack: ['REST APIs', 'Webhooks', 'CRM'],
  },
  {
    category: 'CX & Operations',
    icon: 'fa-solid fa-chart-line',
    tag: 'CX & Operations',
    title: 'CSAT & QA Calibration Framework',
    desc: 'Partnered with quality analysts to audit customer interactions, identify recurring friction points, and lift quarterly CSAT scores above 94%.',
    stack: ['CSAT', 'QA Audits', 'Coaching'],
  },
  {
    category: 'Leadership & Strategy',
    icon: 'fa-solid fa-diagram-project',
    tag: 'Leadership & Strategy',
    title: 'McKinsey Forward Problem-Solving Case',
    desc: 'Applied structured MECE problem-solving and digital collaboration frameworks to model operational bottlenecks and stakeholder alignment.',
    stack: ['MECE', 'Strategy', 'Stakeholders'],
  },
  {
    category: 'Technical Support',
    icon: 'fa-solid fa-book-open',
    tag: 'Technical Support',
    title: 'Internal Knowledge Base Revamp',
    desc: 'Consolidated 60+ fragmented support articles into searchable runbooks, cutting repeat internal escalations and speeding up new-hire ramp.',
    stack: ['Knowledge Base', 'Runbooks', 'Enablement'],
  },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState('about');
  const [activeFilter, setActiveFilter] = useState('All');
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <>
      <Head>
        <title>Vishal Vyas | Customer Support &amp; Technical Specialist</title>
        <meta
          name="description"
          content="Portfolio of Vishal Vyas - Senior Associate at Tech Mahindra | Ex-Amazon | McKinsey Forward Alumni"
        />
        <meta property="og:title" content="Vishal Vyas | Customer Support & Technical Specialist" />
        <meta
          property="og:description"
          content="Portfolio of Vishal Vyas - Senior Associate at Tech Mahindra | Ex-Amazon | McKinsey Forward Alumni"
        />
        <meta
          property="og:image"
          content="https://vyasvishal6.vercel.app/3a10e8ef-177b-4674-a1cb-f24afbbe5152.webp"
        />
        <meta property="og:url" content="https://vyasvishal6.vercel.app/" />
        <meta property="og:type" content="website" />
        <link rel="icon" type="image/webp" href="/3a10e8ef-177b-4674-a1cb-f24afbbe5152.webp" />
        <link rel="apple-touch-icon" href="/3a10e8ef-177b-4674-a1cb-f24afbbe5152.webp" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </Head>

      <div className="site-shell">
        <header className="site-header">
          <div className="brand" onClick={() => setActiveTab('about')} role="button" tabIndex={0}>
            <span className="brand-badge">V</span>
            <span className="brand-name">
              <strong>Vishal</strong> <em>Vyas</em>
            </span>
          </div>
          <nav className="top-nav" aria-label="Primary Navigation">
            {['about', 'resume', 'portfolio', 'contact'].map((tab) => (
              <button
                key={tab}
                type="button"
                className={`nav-link ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </nav>
        </header>

        <main className="main-content">
          {activeTab === 'about' && (
            <section className="page-section">
              <div className="hero-grid">
                <div className="hero-avatar-wrap">
                  <div className="hero-avatar-ring">
                    <img
                      src="/3a10e8ef-177b-4674-a1cb-f24afbbe5152.webp"
                      alt="Vishal Vyas"
                      className="hero-avatar"
                    />
                  </div>
                </div>
                <div className="hero-copy">
                  <div className="role-pill">
                    Senior Associate at Tech Mahindra | Ex-Amazon | McKinsey Forward Alumni
                  </div>
                  <h1 className="hero-title">Vishal Vyas</h1>
                  <p className="hero-bio">
                    Customer-obsessed Senior Associate with 5+ years of experience across Tech Mahindra,
                    Amazon, and Sutherland. Specializing in high-impact escalation management, technical
                    troubleshooting, SLA optimization, and cross-functional stakeholder alignment to deliver
                    exceptional customer experiences.
                  </p>
                  <div className="hero-actions">
                    <a
                      href="/Vishal_Vyas_Resume.pdf"
                      download="Vishal_Vyas_Resume.pdf"
                      className="btn btn-primary"
                    >
                      <i className="fa-solid fa-download"></i> Download Resume
                    </a>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => setActiveTab('contact')}
                    >
                      <i className="fa-solid fa-paper-plane"></i> Contact Me
                    </button>
                  </div>
                </div>
              </div>

              <div className="section-block">
                <h2 className="section-title">What I Do</h2>
                <div className="cards-grid">
                  <div className="feature-card">
                    <div className="feature-icon">
                      <i className="fa-solid fa-headset"></i>
                    </div>
                    <div>
                      <h3>Escalation &amp; CX Management</h3>
                      <p>
                        Resolving complex, high-priority customer escalations with empathy, speed, and
                        strict adherence to enterprise SLAs.
                      </p>
                    </div>
                  </div>
                  <div className="feature-card">
                    <div className="feature-icon">
                      <i className="fa-solid fa-laptop-code"></i>
                    </div>
                    <div>
                      <h3>Technical Troubleshooting</h3>
                      <p>
                        Diagnosing SaaS, CRM, and cloud workflow issues through structured root-cause
                        analysis and clear technical documentation.
                      </p>
                    </div>
                  </div>
                  <div className="feature-card">
                    <div className="feature-icon">
                      <i className="fa-solid fa-chart-pie"></i>
                    </div>
                    <div>
                      <h3>Process &amp; CSAT Optimization</h3>
                      <p>
                        Identifying recurring customer friction points and refining operational playbooks to
                        elevate CSAT and first-contact resolution.
                      </p>
                    </div>
                  </div>
                  <div className="feature-card">
                    <div className="feature-icon">
                      <i className="fa-solid fa-users-gear"></i>
                    </div>
                    <div>
                      <h3>Stakeholder Alignment</h3>
                      <p>
                        Bridging customer feedback with engineering, product, and operations teams to drive
                        lasting product and service improvements.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {activeTab === 'resume' && (
            <section className="page-section">
              <div className="page-banner">
                <h1>Resume</h1>
                <div className="subtitle">5+ Years of Experience in CX &amp; Technical Operations</div>
              </div>

              <div className="resume-grid">
                <div>
                  <h2 className="section-title">Experience</h2>
                  <div className="timeline">
                    <div className="timeline-item">
                      <span className="timeline-badge">Jan 2024 – Present</span>
                      <h3>Senior Associate</h3>
                      <div className="timeline-org">Tech Mahindra · Hyderabad, India</div>
                      <p>
                        Lead high-priority customer escalations, mentor team associates on SLA compliance,
                        and collaborate with engineering stakeholders to resolve complex technical tickets.
                      </p>
                    </div>
                    <div className="timeline-item">
                      <span className="timeline-badge">Jun 2022 – Dec 2023</span>
                      <h3>Customer Service &amp; Technical Support Associate</h3>
                      <div className="timeline-org">Amazon · Hyderabad, India</div>
                      <p>
                        Delivered customer-obsessed support across high-volume queues, consistently
                        exceeding CSAT and quality benchmarks while identifying root causes for repeat contacts.
                      </p>
                    </div>
                    <div className="timeline-item">
                      <span className="timeline-badge">Aug 2020 – May 2022</span>
                      <h3>Technical Support Specialist</h3>
                      <div className="timeline-org">Sutherland Global Services · Hyderabad, India</div>
                      <p>
                        Provided end-to-end technical troubleshooting for enterprise software users and
                        maintained comprehensive CRM ticket documentation.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="section-title">Education</h2>
                  <div className="timeline">
                    <div className="timeline-item">
                      <span className="timeline-badge">2017 – 2020</span>
                      <h3>B.Com (Computer Applications)</h3>
                      <div className="timeline-org">Osmania University · Hyderabad</div>
                      <p>
                        Graduated with strong foundations in business operations, accounting systems, and
                        applied computing.
                      </p>
                    </div>
                    <div className="timeline-item">
                      <span className="timeline-badge">2015 – 2017</span>
                      <h3>Intermediate (CEC)</h3>
                      <div className="timeline-org">Sri Chaitanya Junior College · Hyderabad</div>
                      <p>Completed higher secondary education with focus on commerce and economics.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="resume-grid" style={{ marginTop: '2.5rem' }}>
                <div>
                  <h2 className="section-title">Core Skills</h2>
                  <div className="skills-list">
                    {[
                      ['Escalation & SLA Management', 95],
                      ['Technical Troubleshooting & Root Cause', 92],
                      ['CRM & Ticketing Systems', 90],
                      ['Process Optimization & QA', 88],
                      ['Cross-Functional Communication', 94],
                    ].map(([label, pct]) => (
                      <div key={label} className="skill-item">
                        <div className="skill-head">
                          <span>{label}</span>
                          <span>{pct}%</span>
                        </div>
                        <div className="skill-bar">
                          <div className="skill-fill" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="section-title">Certifications</h2>
                  <div className="cert-grid">
                    <div className="cert-card">
                      <i className="fa-solid fa-award"></i>
                      <div>
                        <h4>McKinsey.org Forward Program</h4>
                        <p>Leadership, adaptability &amp; structured problem solving</p>
                      </div>
                    </div>
                    <div className="cert-card">
                      <i className="fa-solid fa-certificate"></i>
                      <div>
                        <h4>Lean Six Sigma White Belt</h4>
                        <p>Process improvement &amp; operational excellence</p>
                      </div>
                    </div>
                    <div className="cert-card">
                      <i className="fa-solid fa-cloud"></i>
                      <div>
                        <h4>AWS Cloud Practitioner Essentials</h4>
                        <p>Cloud architecture &amp; core AWS services</p>
                      </div>
                    </div>
                    <div className="cert-card">
                      <i className="fa-solid fa-shield-halved"></i>
                      <div>
                        <h4>Google IT Support Fundamentals</h4>
                        <p>Networking, troubleshooting &amp; system administration</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {activeTab === 'portfolio' && (
            <section className="page-section">
              <div className="page-banner">
                <h1>Portfolio</h1>
                <div className="subtitle">Selected Projects &amp; Operational Initiatives</div>
              </div>

              <div className="filter-bar">
                {['All', 'Leadership & Strategy', 'CX & Operations', 'Technical Support'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
                    onClick={() => setActiveFilter(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="portfolio-grid">
                {filteredProjects.map((project) => (
                  <article key={project.title} className="project-card">
                    <div className="project-top">
                      <span className="project-icon">
                        <i className={project.icon}></i>
                      </span>
                      <span className="project-tag">{project.tag}</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.desc}</p>
                    <div className="project-stack">
                      {project.stack.map((tech) => (
                        <span key={tech} className="stack-pill">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {activeTab === 'contact' && (
            <section className="page-section">
              <div className="page-banner">
                <h1>Contact</h1>
                <div className="subtitle">Get In Touch</div>
              </div>

              <div className="contact-grid">
                <div className="contact-card">
                  <i className="fa-solid fa-location-dot"></i>
                  <h3>Hyderabad</h3>
                  <p>Telangana, India</p>
                </div>
                <a href="tel:+919885562230" className="contact-card">
                  <i className="fa-solid fa-phone"></i>
                  <h3>(+91) 98855 62230</h3>
                  <p>Call or WhatsApp</p>
                </a>
                <a href="mailto:vyasvishal6@gmail.com" className="contact-card">
                  <i className="fa-solid fa-envelope"></i>
                  <h3>vyasvishal6@gmail.com</h3>
                  <p>Mail me anytime</p>
                </a>
              </div>

              <form className="contact-form" onSubmit={handleFormSubmit}>
                <h2 className="section-title">Send a Message</h2>
                <div className="form-row">
                  <input
                    type="text"
                    placeholder="Full Name"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  />
                </div>
                <textarea
                  placeholder="Your Message..."
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                />
                <button type="submit" className="btn btn-primary">
                  <i className="fa-solid fa-paper-plane"></i> Send Message
                </button>
                {submitted && (
                  <p className="form-success">
                    Thank you for reaching out! Your message has been noted.
                  </p>
                )}
              </form>
            </section>
          )}
        </main>

        <footer className="site-footer">
          <div className="social-links">
            <a href="https://www.linkedin.com/in/vyasvishal6" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="mailto:vyasvishal6@gmail.com">Email</a>
            <a href="tel:+919885562230">Phone</a>
          </div>
          <div>&copy; 2026 All Rights Reserved Vishal Vyas.</div>
        </footer>
      </div>

      <style jsx global>{`
        :root {
          --bg-main: #111111;
          --bg-surface: #18181b;
          --bg-card: #222226;
          --bg-card-hover: #2a2a2f;
          --border-subtle: #333338;
          --accent-yellow: #f5c518;
          --accent-yellow-soft: rgba(245, 197, 24, 0.14);
          --text-primary: #ffffff;
          --text-secondary: #b8b8c0;
          --text-muted: #80808a;
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html,
        body {
          background-color: var(--bg-main);
          color: var(--text-primary);
          font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          line-height: 1.6;
          -webkit-font-smoothing: antialiased;
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        .site-shell {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: radial-gradient(circle at top right, rgba(245, 197, 24, 0.06), transparent 35%),
            var(--bg-main);
        }

        .site-header {
          max-width: 1120px;
          width: 100%;
          margin: 0 auto;
          padding: 1.5rem 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--border-subtle);
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
        }

        .brand-badge {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: var(--accent-yellow);
          color: #111111;
          font-weight: 700;
          font-size: 1.15rem;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .brand-name {
          font-size: 1.15rem;
          letter-spacing: 0.01em;
        }

        .brand-name em {
          font-style: normal;
          color: var(--accent-yellow);
        }

        .top-nav {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .nav-link {
          background: none;
          border: none;
          color: var(--text-secondary);
          font-family: inherit;
          font-size: 0.95rem;
          font-weight: 500;
          cursor: pointer;
          padding: 0.35rem 0;
          border-bottom: 2px solid transparent;
          transition: color 0.2s, border-color 0.2s;
        }

        .nav-link:hover,
        .nav-link.active {
          color: var(--accent-yellow);
          border-bottom-color: var(--accent-yellow);
        }

        .main-content {
          flex: 1;
          max-width: 1120px;
          width: 100%;
          margin: 0 auto;
          padding: 2.75rem 1.5rem 3.5rem;
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 260px 1fr;
          gap: 2.75rem;
          align-items: center;
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: 18px;
          padding: 2.5rem;
          margin-bottom: 3rem;
        }

        .hero-avatar-wrap {
          display: flex;
          justify-content: center;
        }

        .hero-avatar-ring {
          width: 220px;
          height: 220px;
          border-radius: 50%;
          padding: 6px;
          background: linear-gradient(135deg, var(--accent-yellow), #333338);
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
        }

        .hero-avatar {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
          display: block;
          background: #18181b;
        }

        .role-pill {
          display: inline-block;
          color: var(--accent-yellow);
          background: var(--accent-yellow-soft);
          border: 1px solid rgba(245, 197, 24, 0.3);
          padding: 0.35rem 0.85rem;
          border-radius: 999px;
          font-size: 0.84rem;
          font-weight: 500;
          margin-bottom: 0.9rem;
        }

        .hero-title {
          font-size: 2.6rem;
          font-weight: 700;
          line-height: 1.15;
          margin-bottom: 0.9rem;
        }

        .hero-bio {
          color: var(--text-secondary);
          font-size: 0.98rem;
          margin-bottom: 1.6rem;
          max-width: 650px;
        }

        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          padding: 0.72rem 1.45rem;
          border-radius: 999px;
          font-family: inherit;
          font-size: 0.92rem;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.15s, background-color 0.2s, border-color 0.2s;
        }

        .btn:hover {
          transform: translateY(-1px);
        }

        .btn-primary {
          background: var(--accent-yellow);
          color: #111111;
          border: 2px solid var(--accent-yellow);
        }

        .btn-primary:hover {
          background: #ffd43b;
          border-color: #ffd43b;
        }

        .btn-outline {
          background: transparent;
          color: var(--text-primary);
          border: 2px solid var(--border-subtle);
        }

        .btn-outline:hover {
          border-color: var(--accent-yellow);
          color: var(--accent-yellow);
        }

        .section-title {
          font-size: 1.45rem;
          font-weight: 600;
          margin-bottom: 1.4rem;
          position: relative;
          display: inline-block;
          padding-bottom: 0.4rem;
        }

        .section-title::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: 0;
          width: 44px;
          height: 3px;
          background: var(--accent-yellow);
          border-radius: 2px;
        }

        .cards-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.35rem;
        }

        .feature-card {
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: 14px;
          padding: 1.5rem;
          display: flex;
          gap: 1.15rem;
          transition: border-color 0.2s, background-color 0.2s;
        }

        .feature-card:hover {
          border-color: var(--accent-yellow);
          background: var(--bg-card);
        }

        .feature-icon {
          font-size: 1.55rem;
          color: var(--accent-yellow);
          flex-shrink: 0;
          margin-top: 0.15rem;
        }

        .feature-card h3 {
          font-size: 1.05rem;
          margin-bottom: 0.35rem;
        }

        .feature-card p {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .page-banner {
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: 14px;
          padding: 1.75rem 2rem;
          margin-bottom: 2.25rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .page-banner h1 {
          font-size: 2rem;
        }

        .subtitle {
          color: var(--accent-yellow);
          font-size: 0.95rem;
          font-weight: 500;
        }

        .resume-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 2rem;
        }

        .timeline {
          border-left: 2px solid var(--border-subtle);
          padding-left: 1.35rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .timeline-item {
          position: relative;
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: 12px;
          padding: 1.25rem;
        }

        .timeline-item::before {
          content: '';
          position: absolute;
          left: -1.78rem;
          top: 1.35rem;
          width: 11px;
          height: 11px;
          border-radius: 50%;
          background: var(--accent-yellow);
        }

        .timeline-badge {
          display: inline-block;
          font-size: 0.78rem;
          font-weight: 600;
          color: var(--accent-yellow);
          border: 1px solid rgba(245, 197, 24, 0.35);
          padding: 0.15rem 0.6rem;
          border-radius: 999px;
          margin-bottom: 0.5rem;
        }

        .timeline-item h3 {
          font-size: 1.05rem;
        }

        .timeline-org {
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: 0.45rem;
        }

        .timeline-item p {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .skills-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .skill-head {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
          margin-bottom: 0.35rem;
        }

        .skill-bar {
          height: 8px;
          background: var(--bg-card);
          border-radius: 999px;
          overflow: hidden;
        }

        .skill-fill {
          height: 100%;
          background: var(--accent-yellow);
          border-radius: 999px;
        }

        .cert-grid {
          display: flex;
          flex-direction: column;
          gap: 0.9rem;
        }

        .cert-card {
          display: flex;
          align-items: flex-start;
          gap: 0.9rem;
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: 12px;
          padding: 1rem 1.15rem;
        }

        .cert-card i {
          color: var(--accent-yellow);
          font-size: 1.2rem;
          margin-top: 0.2rem;
        }

        .cert-card h4 {
          font-size: 0.96rem;
        }

        .cert-card p {
          font-size: 0.84rem;
          color: var(--text-secondary);
        }

        .filter-bar {
          display: flex;
          flex-wrap: wrap;
          gap: 0.7rem;
          margin-bottom: 1.75rem;
        }

        .filter-btn {
          background: var(--bg-surface);
          color: var(--text-secondary);
          border: 1px solid var(--border-subtle);
          padding: 0.45rem 1rem;
          border-radius: 999px;
          font-family: inherit;
          font-size: 0.86rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .filter-btn.active,
        .filter-btn:hover {
          background: var(--accent-yellow);
          color: #111111;
          border-color: var(--accent-yellow);
          font-weight: 600;
        }

        .portfolio-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.35rem;
        }

        .project-card {
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: 14px;
          padding: 1.45rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          transition: border-color 0.2s, transform 0.2s;
        }

        .project-card:hover {
          border-color: var(--accent-yellow);
          transform: translateY(-2px);
        }

        .project-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .project-icon {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: var(--accent-yellow-soft);
          color: var(--accent-yellow);
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .project-tag {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .project-card h3 {
          font-size: 1.02rem;
        }

        .project-card p {
          font-size: 0.88rem;
          color: var(--text-secondary);
          flex: 1;
        }

        .project-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
        }

        .stack-pill {
          font-size: 0.74rem;
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          color: var(--accent-yellow);
          padding: 0.2rem 0.6rem;
          border-radius: 999px;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.25rem;
          margin-bottom: 2.25rem;
        }

        .contact-card {
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: 14px;
          padding: 1.5rem;
          text-align: center;
          transition: border-color 0.2s;
        }

        .contact-card:hover {
          border-color: var(--accent-yellow);
        }

        .contact-card i {
          font-size: 1.5rem;
          color: var(--accent-yellow);
          margin-bottom: 0.65rem;
        }

        .contact-card h3 {
          font-size: 1rem;
          margin-bottom: 0.2rem;
          word-break: break-word;
        }

        .contact-card p {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .contact-form {
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: 14px;
          padding: 1.75rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .contact-form input,
        .contact-form textarea {
          width: 100%;
          background: var(--bg-main);
          border: 1px solid var(--border-subtle);
          color: var(--text-primary);
          border-radius: 10px;
          padding: 0.8rem 1rem;
          font-family: inherit;
          font-size: 0.92rem;
        }

        .contact-form textarea {
          min-height: 130px;
          margin-bottom: 1.1rem;
          resize: vertical;
        }

        .contact-form input:focus,
        .contact-form textarea:focus {
          outline: none;
          border-color: var(--accent-yellow);
        }

        .form-success {
          margin-top: 0.9rem;
          color: var(--accent-yellow);
          font-size: 0.9rem;
        }

        .site-footer {
          max-width: 1120px;
          width: 100%;
          margin: 0 auto;
          padding: 1.5rem;
          border-top: 1px solid var(--border-subtle);
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .social-links {
          display: flex;
          gap: 1.25rem;
        }

        .social-links a:hover {
          color: var(--accent-yellow);
        }

        @media (max-width: 860px) {
          .hero-grid,
          .cards-grid,
          .resume-grid,
          .portfolio-grid,
          .contact-grid,
          .form-row {
            grid-template-columns: 1fr;
          }

          .hero-grid {
            text-align: center;
          }

          .hero-actions {
            justify-content: center;
          }

          .site-header {
            flex-direction: column;
            gap: 1rem;
          }
        }
      `}</style>
    </>
  );
}
