import React from 'react';
import { Header } from '../components/Header';
import { PageHero } from '../components/PageHero';
import { Footer } from '../components/Footer';
import { BlogCard } from '../components/BlogCard';
import { ReadingProgress } from '../components/ReadingProgress';
import { RichText, SmartLink } from '../components/RichText';
import { isExternal } from '@/lib/links';
import { Link } from '../router';
import type { Article } from '@/content/blog';
import { getRelatedArticles, formatArticleDate, readingTime } from '@/content/blog';
import { cities } from '@/content/locations';
import { APP_DOWNLOAD_URL } from '@/constants';

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

/**
 * Single article view. Server component on purpose - the body copy must be in the
 * initial HTML so crawlers see it without executing JavaScript.
 */
export const ArticlePage: React.FC<{ article: Article }> = ({ article }) => {
  const related = getRelatedArticles(article.id);

  return (
    <div className="about-page-wrapper">
      <Header variant="overlay" />

      <ReadingProgress targetSelector=".post-body" />

      <PageHero
        kicker={article.tag}
        title={<>{article.title}</>}
        subtitle={article.description}
        focal="center 25%"
        tint="rgba(83,153,135,0.20)"
      />

      <article className="blog-listing-section post">
        <div className="post-column">
          {/* Breadcrumb - mirrors the BreadcrumbList JSON-LD on this page */}
          <nav className="post-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/blog">Blog</Link>
            <span aria-hidden="true">/</span>
            <span>{article.category}</span>
          </nav>

          {/* Dateline. Visible dates match datePublished / dateModified in the Article JSON-LD.
              A named writer is credited at the end of the post instead of here. */}
          <div className="post-byline">
            {!article.author && (
              <span className="post-avatar" aria-hidden="true">
                <img src="/favicon.svg" alt="" width={22} height={22} />
              </span>
            )}
            <div>
              {!article.author && (
                <p className="post-byline-name">The USTART team, Gurugram</p>
              )}
              <p className="post-byline-meta">
                <time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt)}</time>
                {article.updatedAt !== article.publishedAt && (
                  <>
                    <span aria-hidden="true"> · </span>
                    Updated{' '}
                    <time dateTime={article.updatedAt}>{formatArticleDate(article.updatedAt)}</time>
                  </>
                )}
                <span aria-hidden="true"> · </span>
                {readingTime(article)} min read
              </p>
            </div>
          </div>

          <div className="post-body">
            {/* The short answer, set as a pull quote rather than a boxed callout. */}
            <section className="post-answer" aria-labelledby="post-answer-label">
              <p id="post-answer-label" className="post-label">The short answer</p>
              <p className="post-answer-text">{article.directAnswer}</p>
            </section>

            <section className="post-prose">
              {article.introduction.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </section>

            {article.keyTakeaways.length > 0 && (
              <section className="post-takeaways" aria-labelledby="post-takeaways-heading">
                <h2 id="post-takeaways-heading" className="post-heading">
                  Worth remembering
                </h2>
                <ol>
                  {article.keyTakeaways.map((takeaway, idx) => (
                    <li key={idx}>
                      <span className="post-takeaway-num" aria-hidden="true">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {article.sections?.map((section, sIdx) => (
              <section key={sIdx} className="post-section">
                <h2 className="post-heading">{section.heading}</h2>
                {section.blocks.map((block, bIdx) => {
                  if (block.type === 'p') {
                    return (
                      <p key={bIdx} className="post-p">
                        <RichText text={block.text} />
                      </p>
                    );
                  }
                  if (block.type === 'table') {
                    return (
                      <div key={bIdx} className="post-table-wrap">
                        <table className="post-table">
                          {block.caption && <caption className="vh">{block.caption}</caption>}
                          <thead>
                            <tr>
                              {block.head.map((cell) => (
                                <th key={cell} scope="col">{cell}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {block.rows.map((row) => (
                              <tr key={row[0]}>
                                {row.map((cell, cIdx) =>
                                  cIdx === 0 ? (
                                    <th key={cIdx} scope="row">{cell}</th>
                                  ) : (
                                    <td key={cIdx} data-label={block.head[cIdx]}>{cell}</td>
                                  )
                                )}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );
                  }
                  const List = block.type;
                  return (
                    <List key={bIdx} className={`post-list post-list-${block.type}`}>
                      {block.items.map((item, iIdx) => (
                        <li key={iIdx}>
                          <RichText text={item} />
                        </li>
                      ))}
                    </List>
                  );
                })}
              </section>
            ))}

            {article.faq && article.faq.length > 0 && (
              <section className="post-faq" aria-labelledby="post-faq-heading">
                <h2 id="post-faq-heading" className="post-heading">
                  Questions people ask us
                </h2>
                {article.faq.map((faqItem, idx) => (
                  <div key={idx} className="post-faq-item">
                    <h3 className="post-faq-q">{faqItem.q}</h3>
                    <p className="post-faq-a">{faqItem.a}</p>
                  </div>
                ))}
              </section>
            )}

            {article.elsewhere && article.elsewhere.length > 0 && (
              <section className="post-elsewhere" aria-labelledby="post-elsewhere-heading">
                <h2 id="post-elsewhere-heading" className="post-heading">
                  Find USTART online
                </h2>
                {article.elsewhere.map((group) => (
                  <div key={group.label} className="post-elsewhere-group">
                    <h3>{group.label}</h3>
                    <ul>
                      {group.links.map((link) => (
                        <li key={link.href}>
                          <SmartLink href={link.href} className="post-elsewhere-link">
                            {link.label}
                            <span aria-hidden="true">{isExternal(link.href) ? ' ↗' : ' →'}</span>
                          </SmartLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>
            )}

            {article.author ? (
              <div className="post-byline post-byline-end">
                <span className="post-avatar" aria-hidden="true">
                  <span className="post-avatar-initials">{initials(article.author.name)}</span>
                </span>
                <div>
                  <p className="post-byline-meta">Written by</p>
                  <p className="post-byline-name">
                    {article.author.name}
                    <span className="post-byline-org"> · USTART, Gurugram</span>
                  </p>
                </div>
              </div>
            ) : (
              <p className="post-signoff">
                <span aria-hidden="true">— </span>Written in Gurugram by the people building USTART.
              </p>
            )}
          </div>

          {/* Conversion path out of an informational page */}
          <aside className="article-cta post-cta">
            <h2>Ordering in Delhi NCR?</h2>
            <p>
              USTART shows the real menu price with no surge pricing and nothing added at the last
              step, in{' '}
              {cities.map((city, idx) => (
                <React.Fragment key={city.slug}>
                  {idx > 0 && (idx === cities.length - 1 ? ' and ' : ', ')}
                  <Link to={`/food-delivery/${city.slug}`}>{city.name}</Link>
                </React.Fragment>
              ))}
              .
            </p>
            <div className="article-cta-links">
              <a href={APP_DOWNLOAD_URL} className="btn btn-primary">
                Get the App
              </a>
              <Link to="/food-delivery" className="btn btn-outline">
                Food Delivery in Delhi NCR
              </Link>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="post-related">
            <h2 className="post-heading">Keep reading</h2>
            <div className="blog-grid">
              {related.map((rel) => (
                <BlogCard key={rel.id} article={rel} />
              ))}
            </div>
          </section>
        )}
      </article>

      <Footer />
    </div>
  );
};
