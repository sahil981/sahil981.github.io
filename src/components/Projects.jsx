import { useReveal } from '../hooks/useReveal';
import { ExternalLinkIcon, GitHubIcon } from './Icons';
import { projects } from '../data/portfolio';

export default function Projects() {
  const [ref, visible] = useReveal();

  return (
    <section id="projects" ref={ref} className={`section reveal ${visible ? 'is-visible' : ''}`}>
      <div className="section-header">
        <h2 className="section-title">Selected Projects</h2>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article key={project.title} className="card">
            <div>
              <div className="card-top">
                <h3 className="card-title">{project.title}</h3>
                <div className="card-links">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-link"
                      aria-label={`Visit ${project.title}`}
                    >
                      <ExternalLinkIcon />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-link"
                      aria-label={`${project.title} on GitHub`}
                    >
                      <GitHubIcon />
                    </a>
                  )}
                </div>
              </div>
              <p className="card-desc">{project.description}</p>
            </div>
            <div className="tags">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
