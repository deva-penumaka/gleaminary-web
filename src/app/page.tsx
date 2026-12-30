import Image from "next/image";
import { Certifications, Education, Experience } from "@/components/Career";
import { Conveyor } from "@/components/Conveyor";
import Link from "next/link";
import { ForecastDiagram } from "@/components/ForecastDiagram";
import { repository } from "@/lib/forecast";

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}

function Brand() {
  return (
    <a className="brand" href="#top">
      <Image src="/gleaminary.svg" alt="" width={40} height={44} />
      <span>Gleaminary</span>
    </a>
  );
}

const profiles = {
  GitHub: "https://github.com/deva-penumaka",
  LinkedIn: "https://www.linkedin.com/in/deva-penumaka/",
};

function ProfileLink({ name }: { name: keyof typeof profiles }) {
  return (
    <a className="profile-link" href={profiles[name]}>
      {name} <Arrow />
    </a>
  );
}

function Header() {
  return (
    <header id="top" className="site-header">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="frame flex items-center justify-between">
        <Brand />
        <nav aria-label="Main" className="flex items-center">
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <ProfileLink name="GitHub" />
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero frame" aria-labelledby="hero-heading">
      <div className="hero-copy">
        <h1 id="hero-heading">Deva Penumaka</h1>
        <p>Data analytics and engineering for manufacturing and supply chains.</p>
        <a href="#projects" className="cta inline-flex items-center">
          Explore projects <Arrow />
        </a>
      </div>
      <Conveyor />
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="frame">
      <h2 id="projects-heading" className="section-title">
        Selected work
      </h2>
      <article className="project" aria-labelledby="project-name">
        <div className="project-copy">
          <p className="status font-mono">Featured project · Analytics engineering</p>
          <h3 id="project-name">Fresh Retail Demand Forecasting</h3>
          <p className="project-question">
            A historical backtest of four forecasting methods, with a dimensional
            model and five Power BI pages for investigating stockouts and forecast errors.
          </p>
          <ul className="project-results">
            <li><strong>4.85M</strong> historical observations</li>
            <li><strong>50,000</strong> store-product combinations</li>
            <li><strong>8.87%</strong> relative WAPE reduction versus the four-week average</li>
          </ul>
          <ul aria-label="Technologies" className="tags flex flex-wrap gap-2 font-mono">
            <li>Python</li>
            <li>SQL</li>
            <li>Machine learning</li>
            <li>Power BI</li>
            <li>DAX</li>
          </ul>
          <div className="project-links flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link className="cta inline-flex items-center" href="/projects/demand-forecasting">
              Explore application <Arrow />
            </Link>
            <a href={repository} className="profile-link">Forecasting source <Arrow /></a>
          </div>
        </div>
        <ForecastDiagram />
      </article>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="frame" aria-labelledby="about-heading">
      <div>
        <p className="eyebrow font-mono">About</p>
        <h2 id="about-heading">From the factory floor to data engineering.</h2>
      </div>
      <div className="bio">
        <p>
          After studying mechanical engineering, I led a cookie production line
          and tracked downtime and waste. When I moved into supply chain
          operations, I used SAP to manage orders and investigate discrepancies
          in pricing and deliveries.
        </p>
        <p>
          Running my own business, I used Python and Excel to find out which
          marketing campaigns were worth the investment. I went on to earn a
          master’s in Data Analytics Engineering.
        </p>
        <p>
          I’m based in Toronto, Canada. Today I reconcile shipments with
          invoices and investigate inventory discrepancies. I’m interested in how AI can help
          operations teams decide which discrepancies to investigate first.
        </p>
        <ProfileLink name="LinkedIn" />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Projects />
        <Experience />
        <div className="credentials frame">
          <Education />
          <Certifications />
        </div>
        <About />
      </main>
      <footer>
        <div className="frame flex flex-wrap items-center justify-between">
          <Brand />
          <small>© Deva Penumaka</small>
          <div className="flex flex-wrap gap-x-6">
            <ProfileLink name="GitHub" />
            <ProfileLink name="LinkedIn" />
          </div>
        </div>
      </footer>
    </>
  );
}
