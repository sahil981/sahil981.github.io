import { useReveal } from '../hooks/useReveal';
import { certifications, education } from '../data/portfolio';

export default function Education() {
  const [ref, visible] = useReveal();

  return (
    <section id="education" ref={ref} className={`section reveal ${visible ? 'is-visible' : ''}`}>
      <div className="section-header">
        <h2 className="section-title">Education &amp; Certifications</h2>
      </div>

      <div className="edu-grid">
        <div className="edu-card">
          <h3 className="edu-title">{education.school}</h3>
          <p className="edu-sub">{education.degree}</p>
          <div className="edu-meta">{education.meta}</div>
        </div>

        <div className="edu-card">
          <h3 className="edu-title" style={{ marginBottom: '14px' }}>
            Certifications
          </h3>
          <ul className="cert-list">
            {certifications.map((cert) => (
              <li key={cert.name} className="cert-item">
                <span className="cert-name">{cert.name}</span>
                <span className="cert-issuer">{cert.issuer}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
