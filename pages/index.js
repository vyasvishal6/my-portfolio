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
      <a href="/Vishal_Vyas_Resume.pdf" download="Vishal_Vyas_Resume.pdf" style={{ display: 'inline-block', marginTop: '1em', padding: '0.6em 1.2em', backgroundColor: '#0070f3', color: '#fff', borderRadius: '5px', textDecoration: 'none', fontWeight: 'bold' }}>Download Resume</a>
      <hr />
      <h2>About Me</h2>
      <p>
        I'm a dedicated Customer Support and Tech Support specialist with experience at Amazon and expertise in phone, chat, and email support for domestic and international customers.<br />
        BBA graduate, currently pursuing an MBA at Masterji Degree &amp; PG College.<br />
        Always learning, problem-solving, and helping businesses grow.
      </p>
      <hr />
      <h2>Skills</h2>
      <ul>
        <li>Customer &amp; Technical Support</li>
        <li>Microsoft Office (Excel, Word, PowerPoint)</li>
        <li>Data Analytics (McKinsey Forward Program)</li>
        <li>CRM &amp; Ticketing Systems</li>
        <li>Multilingual: English, Hindi, Telugu</li>
      </ul>
      <hr />
      <h2>Experience</h2>
      <ul>
        <li>
          <strong>Senior Associate – Tech Mahindra</strong> (May 2025 – Present)<br />
          Delivering customer support and technical assistance for leading business processes.
        </li>
        <li>
          <strong>Customer Support Specialist – Amazon</strong> (Mar 2023 – Feb 2025)<br />
          Solved complex customer inquiries across voice, email, and chat channels.
        </li>
        <li>
          <strong>Process Executive – Teleperformance</strong> (Aug 2021 – Dec 2021)<br />
          Managed international client queries and maintained high CSAT scores.
        </li>
        <li>
          <strong>Customer Support Executive – Concentrix</strong> (Aug 2020 – Mar 2021)<br />
          Provided frontline technical and order support for global users.
        </li>
      </ul>
      <hr />
      <h2>Education</h2>
      <ul>
        <li>
          <strong>MBA – Masterji Degree &amp; PG College</strong> (Pursuing)
        </li>
        <li>
          <strong>BBA – Masterji Degree &amp; PG College</strong> (2018 – 2021)
        </li>
      </ul>
      <hr />
      <h2>Licenses &amp; Certifications</h2>
      <ul>
        <li>
          <strong>McKinsey.org Forward Program</strong> – McKinsey &amp; Company (Issued Dec 2025)
        </li>
      </ul>
      <hr />
      <h2>Projects</h2>
      <ul>
        <li>
          <strong>Portfolio Website:</strong> Built using Next.js and deployed on Vercel.
        </li>
        <li>
          <strong>Data Analytics Case Study:</strong> Applied structured problem solving from McKinsey Forward Program.
        </li>
      </ul>
      <hr />
      <h2>Contact</h2>
      <p>
        Email: <a href="mailto:vishalvyas1997@gmail.com">vishalvyas1997@gmail.com</a><br />
        LinkedIn: <a href="https://linkedin.com/in/vyasvishal6" target="_blank" rel="noopener noreferrer">linkedin.com/in/vyasvishal6</a><br />
        GitHub: <a href="https://github.com/vyasvishal6" target="_blank" rel="noopener noreferrer">github.com/vyasvishal6</a>
      </p>
    </div>
  );
}
