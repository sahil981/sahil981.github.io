import { useReveal } from '../hooks/useReveal';
import { ArrowUpRightIcon } from './Icons';
import { articles } from '../data/portfolio';

export default function Articles() {
  const [ref, visible] = useReveal();

  return (
    <section id="articles" ref={ref} className={`section reveal ${visible ? 'is-visible' : ''}`}>
      <div className="section-header">
        <h2 className="section-title">Writing</h2>
      </div>

      <div className="articles-list">
        {articles.map((article) => (
          <a
            key={article.title}
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="article-row"
          >
            <div>
              <h3 className="article-title">{article.title}</h3>
              <p className="article-excerpt">{article.excerpt}</p>
            </div>
            <ArrowUpRightIcon size={18} className="article-arrow" />
          </a>
        ))}
      </div>
    </section>
  );
}
