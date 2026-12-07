import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { profile } from '../data/portfolio';

export default function Contact() {
  const [ref, visible] = useReveal();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="contact" ref={ref} className={`section reveal ${visible ? 'is-visible' : ''}`}>
      <div className="contact-box">
        <div>
          <h2 className="contact-heading">Let&apos;s connect.</h2>
          <p className="contact-text">
            Whether it&apos;s about engineering, product ideas, or just to say hello — my inbox is always open.
          </p>
        </div>
        <div className="contact-actions">
          <a href={`mailto:${profile.email}`} className="btn btn-primary">
            Send Email
          </a>
          <button type="button" className="btn btn-secondary" onClick={handleCopy}>
            {copied ? 'Copied!' : 'Copy email'}
          </button>
        </div>
      </div>
    </section>
  );
}
