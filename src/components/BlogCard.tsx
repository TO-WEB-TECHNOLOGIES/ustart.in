import React from 'react';
import { Link } from '../router';
import type { Article } from '@/content/blog';
import { formatArticleDate, readingTime } from '@/content/blog';

/**
 * One article card, shared by the blog index, article "Keep Reading", and the
 * city / NCR hub pages.
 *
 * The whole card is clickable, but there is still exactly one real <a> (the
 * "Read article" link) - its ::after is stretched over the card in CSS. That
 * keeps the markup valid (no block content nested in an anchor) and gives
 * crawlers a single, clean link per article.
 */
export const BlogCard: React.FC<{
  article: Article;
  /** Collapsed behind "View more" - stays in the DOM so the link is crawlable. */
  hidden?: boolean;
  /** Position in the grid, used only for a short reveal stagger. */
  index?: number;
}> = ({ article, hidden = false, index = 0 }) => {
  const minutes = readingTime(article);

  return (
    <article
      className={`blog-card${hidden ? ' blog-card-hidden' : ''}`}
      data-cat={article.category}
      style={{ '--i': index % 3 } as React.CSSProperties}
    >
      <div className="blog-card-meta">
        <span className="blog-card-chip">{article.category}</span>
        <span className="blog-card-date">
          <time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt)}</time>
          <span aria-hidden="true"> · </span>
          {minutes} min read
        </span>
      </div>
      <h3 className="blog-card-title">{article.title}</h3>
      <p className="blog-card-excerpt">{article.directAnswer}</p>
      <Link to={`/blog/${article.id}`} className="blog-card-link">
        Read article<span className="vh">: {article.title}</span>
        <span className="blog-card-arrow" aria-hidden="true">→</span>
      </Link>
    </article>
  );
};
