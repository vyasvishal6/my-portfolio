import Head from 'next/head';
import Image from 'next/image';

export default function Home() {
  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', fontFamily: 'sans-serif', padding: '2rem', borderRadius: '18px', boxShadow: '0 6px 30px rgba(0,0,0,0.09)' }}>
      <Head>
        <title>Vishal Vyas | Customer Support &amp; Technical Specialist</title>
        <meta
          name="description"
          content="Portfolio of Vishal Vyas – Senior Associate at Tech Mahindra | Ex-Amazon | McKinsey Forward Alumni."
        />
        <meta property="og:title" content="Vishal Vyas | Customer Support & Technical Specialist" />
        <meta
          property="og:description"
          content="Portfolio of Vishal Vyas – Senior Associate at Tech Mahindra | Ex-Amazon | McKinsey Forward Alumni."
        />
        <meta property="og:image" content="https://vyasvishal6.vercel.app/3a10e8ef-177b-4674-a1cb-f24afbbe5152.webp" />
        <meta property="og:url" content="https://vyasvishal6.vercel.app/" />
        <meta property="og:type" content="website" />
        <link rel="icon" type="image/webp" href="/3a10e8ef-177b-4674-a1cb-f24afbbe5152.webp" />
        <link rel="apple-touch-icon" href="/3a10e8ef-177b-4674-a1cb-f24afbbe5152.webp" />
      </Head>
      <Image
        src="/3a10e8ef-177b-4674-a1cb-f24afbbe5152.webp"
        alt="Vishal Vyas"
        width={120}
        height={120}
        style={{
          borderRadius: '50%',
          objectFit: 'cover',
          marginBottom: '1rem'
        }}
      />
      <h1>Vishal Vyas</h1>
      <h3>Customer Support &amp; Technical Specialist</h3>
      <p style={{ marginTop: '1em', fontSize: '1.1em' }}>Delivering exceptional customer experiences from Warangal, India.</p>
      <hr />
      <h2>About Me</h2>
      <p>
        I'm a dedicated Customer Support and Tech Support specialist with experience at Amazon and expertise in phone, chat, and email support for domestic and international customers.<br />
        BBA graduate, currently pursuing an MBA at Masterji Degree &amp; PG College.<br />
        Always learning, problem-solving, and helping businesses grow.
      </p>
      <h2>Skills</h2>
      <ul>
        <li>Customer Service</li>
        <li>Phone Communication</li>
        <li>Technical Support</li>
        <li>Email Support</li>
        <li>Online Chat Support</li>
        <li>Troubleshooting</li>
        <li>Multilingual Translation</li>
        <li>Customer Satisfaction</li>
      </ul>
      <h2>Experience</h2>
      <strong>Amazon</strong>
      <div>Virtual Customer Support Associate</div>
      <ul>
        <li>Delivered exceptional customer experiences</li>
        <li>Managed customer support for e-commerce (email, chat, phone)</li>
      </ul>
      <h2>Education</h2>
      <div>MBA (Ongoing) &amp; BBA | Masterji Degree &amp; PG College</div>
        <h2>Licenses &amp; Certifications</h2>
      <div>
        <strong>be10X AI Tools Workshop Certificate</strong>
        <div>House Of Edtech · Issued Nov 2026</div>
        <div>Credential ID: deb8c1de-4acd-45a2-af23-45ce7b1a490f</div>
      </div>
      <div style={{ marginTop: '0.75rem' }}>
        <strong>McKinsey.org Forward Program</strong>
        <div>McKinsey &amp; Company · Issued Jul 2025</div>
      </div>

      <h2>Projects</h2>
      <div>
        <strong>Personal Portfolio &amp; Web Publishing Workflow (GitHub &amp; Vercel)</strong>
        <p>
          Built, version-controlled, and deployed a personal portfolio web app using Next.js, GitHub, and Vercel,
          including custom metadata, Open Graph preview tags, and favicon configuration.
        </p>
        <ul>
          <li>Managed source updates and commits on GitHub with automatic deployments via Vercel</li>
          <li>Hands-on exploration of web publishing workflows, metadata/favicon setup, and emerging tech tools</li>
        </ul>
        <p>
          <a href="https://github.com/vyasvishal6/my-portfolio" target="_blank" rel="noopener noreferrer">
            GitHub Repository
          </a>
          {' · '}
          <a href="https://vyasvishal6.vercel.app/" target="_blank" rel="noopener noreferrer">
            Live Portfolio
          </a>
        </p>
      </div>
    </div>
<h2>Contact</h2>
      <p>
        <a href="https://wa.me/919885562230" target="_blank" rel="noopener noreferrer">
          Chat on WhatsApp
        </a>
        {' · '}
        <a href="https://www.linkedin.com/in/vyasvishal6/" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
      </p>
  );
}
