import Image from "next/image";
import { Conveyor } from "@/components/Conveyor";
import { ReconciliationDiagram } from "@/components/ReconciliationDiagram";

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
      Gleaminary
    </a>
  );
}

function GitHubLink() {
  return (
    <a className="github-link" href="https://github.com/deva-penumaka">
      GitHub <Arrow />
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
          <a href="#about">About</a>
          <GitHubLink />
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
          <p className="status font-mono">Planned — Synthetic Data</p>
          <h3 id="project-name">Shipment &amp; Invoice Reconciliation</h3>
          <p className="project-question">
            Which shipments were missed, billed twice or priced incorrectly?
          </p>
          <ul aria-label="Technologies" className="flex gap-2 font-mono">
            <li>Python</li>
            <li>SQL</li>
          </ul>
        </div>
        <ReconciliationDiagram />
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
          I’m based in Toronto, Canada. Working with ERP systems in manufacturing
          and supply chain operations shaped the questions I ask about data.
          When a shipment leaves the dock, how do we know the invoice matches?
        </p>
        <p>
          I hold a master’s in Data Analytics Engineering and a bachelor’s in
          Mechanical Engineering. I’m interested in how applied AI can help
          operations teams spot discrepancies and decide what to investigate.
        </p>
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
        <About />
      </main>
      <footer>
        <div className="frame flex flex-wrap items-center justify-between">
          <Brand />
          <small>© Deva Penumaka</small>
          <GitHubLink />
        </div>
      </footer>
    </>
  );
}
