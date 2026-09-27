import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Project, projects } from "@/lib/portfolio-data";

export default function CaseStudyPage({ project }: { project: Project }) {
  return (
    <main className="case-page">
      <Navbar />
      <article>
        <header className="case-masthead">
          <div className="gar-container">
            <div className="case-masthead-top">
              <Link href="/#work" className="gar-back-link">
                <ArrowLeft aria-hidden="true" width={16} height={16} /> Selected work
              </Link>
              <span>{project.number} / 03</span>
            </div>
            <div className="case-masthead-copy">
              <div>
                <p className="gar-overline">{project.category} · {project.year}</p>
                <h1>{project.name}</h1>
              </div>
              <div className="case-masthead-intro">
                <p>{project.tagline}</p>
                <span>{project.status}</span>
              </div>
            </div>
            <figure className="case-hero-media">
              <img src={project.hero} alt={`${project.name} visual study — abstract project image`} />
            </figure>
          </div>
        </header>

        <section className="case-overview">
          <div className="gar-container case-overview-grid">
            <p className="gar-overline">The project</p>
            <p className="case-summary">{project.summary}</p>
          </div>
        </section>

        <section className="case-narrative">
          <div className="gar-container case-narrative-grid">
            <div>
              <span className="case-step">01</span>
              <h2>The hard part</h2>
            </div>
            <p>{project.challenge}</p>
          </div>
          <div className="gar-container case-narrative-grid">
            <div>
              <span className="case-step">02</span>
              <h2>The response</h2>
            </div>
            <p>{project.approach}</p>
          </div>
        </section>

        <section className="case-evidence">
          <div className="gar-container">
            <div className="case-metrics">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="case-architecture">
          <div className="gar-container case-architecture-grid">
            <div>
              <p className="gar-overline">System architecture</p>
              <h2>Built to make the decision legible.</h2>
            </div>
            <ol>
              {project.architecture.map((item, index) => (
                <li key={item}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{item}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="case-gallery">
          <div className="gar-container case-gallery-grid">
            {project.gallery.map((image, index) => (
              <figure key={image} className={index === 1 ? "case-gallery-secondary" : ""}>
                <img src={image} alt={`${project.name} supporting abstract visual ${index + 1}`} loading="lazy" />
              </figure>
            ))}
          </div>
        </section>

        <section className="case-outcomes">
          <div className="gar-container case-outcomes-grid">
            <div>
              <p className="gar-overline">What the system is meant to deliver</p>
              <h2>Outcomes and operating constraints.</h2>
            </div>
            <ul>
              {project.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
            <div className="case-stack">
              <span>Implementation</span>
              <p>{project.stack.join(" · ")}</p>
            </div>
          </div>
        </section>

        <nav className="case-next" aria-label="Project navigation">
          <Link href={`/${project.next.slug}`}>
            <span>Next project</span>
            <strong>{project.next.name}</strong>
            <ArrowUpRight aria-hidden="true" width={28} height={28} />
          </Link>
        </nav>
      </article>
      <Footer />
    </main>
  );
}

export function ProjectRoute({ slug }: { slug: keyof typeof projects }) {
  return <CaseStudyPage project={projects[slug]} />;
}
