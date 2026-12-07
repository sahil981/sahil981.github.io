import { useReveal } from '../hooks/useReveal';
import { ArrowRightIcon, GitHubIcon } from './Icons';
import { profile } from '../data/portfolio';

export default function Hero() {
  const [ref, visible] = useReveal();

  return (
    <section id="about" ref={ref} className={`hero reveal ${visible ? 'is-visible' : ''}`}>
      <div className="hero-top">
        <img src={profile.avatar} alt={profile.name} className="avatar" />
        <div className="hero-meta">
          <h1 className="hero-name">{profile.name}</h1>
          <p className="hero-role">{profile.role}</p>
        </div>
      </div>

      <h2 className="hero-headline">
        Engineering <em>scalable web applications</em> with precision from UI to API.
      </h2>

      <p className="hero-bio">{profile.bio}</p>

      <div className="hero-cta">
        <a href="#contact" className="btn btn-primary">
          Get in touch
          <ArrowRightIcon />
        </a>
        <a
          href={profile.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary"
        >
          <GitHubIcon />
          GitHub
        </a>
        <a
          href={profile.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}
