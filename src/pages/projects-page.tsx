import { portfolio } from "@/lib/portfolio-data";
import { usePageMetadata } from "@/lib/seo";

export function ProjectsPage() {
  usePageMetadata({
    title: `Projects | ${portfolio.meta.name}`,
    description: "Projects and work experience by Toheeb Ogunade, from AI reasoning engines and model compression to developer tools.",
    pathname: "/projects"
  });

  return (
    <main id="main-content" className="page-content">
      <header className="intro-section page-heading">
        <h1>Projects</h1>
      </header>

      <section className="content-section" aria-label="Projects">
        <div className="publication-list">
          {portfolio.projects.map((project) => (
            <article className="publication text-only" key={project.repo}>
              <div>
                <p className="publication-kind">{project.kind} <span> / </span> {project.language}</p>
                <h3><a href={project.repo} target="_blank" rel="noreferrer">{project.title}</a></h3>
                <p className="publication-summary">{project.summary}</p>
                <div className="publication-links">
                  <a href={project.repo} target="_blank" rel="noreferrer">Code ↗</a>
                  {project.links?.map((link) => (
                    <a href={link.href} target="_blank" rel="noreferrer" key={link.href}>{link.label} ↗</a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="content-section publications-section" aria-labelledby="experience-title">
        <div className="section-heading">
          <h2 id="experience-title">Experience</h2>
        </div>
        <div className="publication-list">
          {portfolio.experience.map((job) => (
            <article className="publication text-only" key={job.company}>
              <div>
                <p className="publication-kind">{job.period}</p>
                <h3>{job.role}</h3>
                <p className="publication-authors">{job.company}</p>
                <p className="publication-summary">{job.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default ProjectsPage;
