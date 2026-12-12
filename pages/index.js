import Head from 'next/head';
import Image from 'next/image';

export default function Home() {
  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', fontFamily: 'sans-serif', padding: '2rem', borderRadius: '18px', boxShadow: '0 6px 30px rgba(0,0,0,0.09)' }}>
      <Head>
        <title>Vishal Vyas | Customer Support &amp; Technical Specialist</title>
        <meta
          name="description"
          content="Portfolio of Vishal Vyas - Senior Associate at Tech Mahindra | Ex-Amazon | McKinsey Forward Alumni."
        />
        <meta property="og:title" content="Vishal Vyas | Customer Support & Technical Specialist" />
        <meta
          property="og:description"
          content="Portfolio of Vishal Vyas - Senior Associate at Tech Mahindra | Ex-Amazon | McKinsey Forward Alumni."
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
      <a href="/Vishal_Vyas_Resume.pdf" download="Vishal_Vyas_Resume.pdf" style={{ display: 'inline-block', marginTop: '1em', padding: '0.6em 1.2em', backgroundColor: '#0070f3', color: '#fff', borderRadius: '5px', textDecoration: 'none', fontWeight: 'bold' }}>Download Resume</a>
      <hr />
      <h2>About Me</h2>
      <p>
        I'm a dedicated Customer Support and Tech Support specialist with experience at Amazon and expertise in phone, chat, and email support for domestic and international customers.<br />
        BBA graduate, currently pursuing an MBA at Masterji Degree &amp; PG College.<br />
        Always learning, problem-solving, and helping businesses grow.
      </p>
      <h2>Experience</h2>
      <ul>
        <li>
          <strong>Senior Associate</strong> – Tech Mahindra (May 2025 – Present)<br />
          Delivering high-impact customer service and technical solutions.
        </li>
        <li>
          <strong>Customer Support Specialist</strong> – Amazon (Mar 2023 – Feb 2025)<br />
          Resolved complex issues across voice, email, and chat channels.
        </li>
      </ul>
      <h2>Education</h2>
      <ul>
        <li>
          <strong>MBA</strong> – Masterji Degree &amp; PG College (2024 – 2026)
        </li>
        <li>
          <strong>BBA</strong> – Kakatiya University (2020 – 2023)
        </li>
      </ul>
      <h2>Skills</h2>
      <p>
        Customer Support, Technical Support, Communication, Problem Solving, Empathy, Microsoft Office, Negotiation, Time Management, Leadership, Strategy
      </p>
      <h2>Certifications</h2>
      <ul>
        <li>McKinsey Forward Program – McKinsey &amp; Company (Jul 2025)</li>
        <li>Developing Effective Communication &amp; Soft Skills – TCS iON (Oct 2024)</li>
      </ul>
      <h2>Contact</h2>
      <p>
        <a href="mailto:vishalvyas692@gmail.com">vishalvyas692@gmail.com</a> |{' '}
        <a href="https://www.linkedin.com/in/vyasvishal6/" target="_blank" rel="noopener noreferrer">LinkedIn</a> |{' '}
        <a href="https://github.com/vyasvishal6" target="_blank" rel="noopener noreferrer">GitHub</a>
      </p>
    </div>
  );
}
