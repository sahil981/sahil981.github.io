import { useReveal } from '../hooks/useReveal';
import { skillGroups } from '../data/portfolio';

export default function Skills() {
  const [ref, visible] = useReveal();

  return (
    <section id="skills" ref={ref} className={`section reveal ${visible ? 'is-visible' : ''}`}>
      <div className="section-header">
        <h2 className="section-title">Skills &amp; Stack</h2>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div key={group.title} className="skill-group">
            <h3 className="skill-group-title">{group.title}</h3>
            <div className="tags">
              {group.items.map((item) => (
                <span key={item} className="tag">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
