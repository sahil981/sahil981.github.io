import { useReveal } from '../hooks/useReveal';
import { ArrowUpRightIcon } from './Icons';
import { experiences } from '../data/portfolio';

export default function Experience() {
  const [ref, visible] = useReveal();

  return (
    <section id="experience" ref={ref} className={`section reveal ${visible ? 'is-visible' : ''}`}>
      <div className="section-header">
        <h2 className="section-title">Work Experience</h2>
      </div>

      <div className="timeline">
        {experiences.map((exp) => (
          <article key={`${exp.company}-${exp.period}`} className="exp-item">
            <div>
              <div className="exp-period">{exp.period}</div>
              <div className="exp-meta">{exp.location}</div>
            </div>
            <div>
              <h3 className="exp-role">{exp.role}</h3>

              {exp.subroles && (
                <div className="exp-subroles">
                  {exp.subroles.map((sub) => (
                    <div key={sub.title} className="exp-subrole">
                      <span className="exp-subrole-title">{sub.title}</span>
                      <span className="exp-subrole-dates">{sub.dates}</span>
                    </div>
                  ))}
                </div>
              )}

              {exp.url ? (
                <a href={exp.url} target="_blank" rel="noopener noreferrer" className="exp-company">
                  {exp.company}
                  <ArrowUpRightIcon />
                </a>
              ) : !exp.subroles ? (
                <span className="exp-company" style={{ color: 'var(--text-muted)', cursor: 'default' }}>
                  {exp.company}
                </span>
              ) : null}

              {exp.bullets ? (
                <ul className="exp-bullets">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              ) : (
                <p
                  className="exp-desc"
                  style={{
                    marginTop: exp.subroles ? '12px' : undefined,
                    marginBottom: exp.tags?.length ? undefined : 0,
                  }}
                >
                  {exp.description}
                </p>
              )}

              {exp.tags?.length > 0 && (
                <div className="tags">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
