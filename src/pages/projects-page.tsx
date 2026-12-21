import { ProjectArt } from "@/components/project-art";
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
        <p className="tagline">
          Selected work, from AI experiments to everyday tools. There's more on
          my <a href={portfolio.meta.github} target="_blank" rel="noreferrer">GitHub</a>.
        </p>
      </header>

      <section className="content-section project-list" aria-label="Projects">
        {portfolio.projects.map((project, index) => (
          <details className="project" name="projects" open={index === 0} key={project.id}>
            <summary>
              <h3>{project.title}</h3>
              <p className="publication-summary">{project.tagline}</p>
              <p className="publication-kind">{project.language}</p>
              <svg className="project-toggle" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10" /><path d="M8 3v10" />
              </svg>
            </summary>
            <div className="project-body">
              <a className="blog-cover" href={project.repo} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`}>
                <ProjectArt id={project.id} />
              </a>
              <div>
                <p className="publication-summary">{project.detail}</p>
                <div className="publication-links">
                  <a href={project.repo} target="_blank" rel="noreferrer">Code ↗</a>
                  {project.links?.map((link) => (
                    <a href={link.href} target="_blank" rel="noreferrer" key={link.href}>{link.label} ↗</a>
                  ))}
                </div>
              </div>
            </div>
          </details>
        ))}
      </section>

      <section id="experience" className="content-section publications-section" aria-labelledby="experience-title">
        <div className="section-heading">
          <h2 id="experience-title">Experience</h2>
        </div>
        <div className="timeline">
          {portfolio.experience.map((job) => (
            <article key={job.company}>
              <p className="entry-date">{job.period}</p>
              <div className="timeline-entry">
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
