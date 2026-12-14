import React from 'react';
import { Link } from '../router';
import { isExternal } from '@/lib/links';

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** One link: root-relative hrefs stay in-app, absolute ones open a new tab. */
export const SmartLink: React.FC<{ href: string; children: React.ReactNode; className?: string }> = ({
  href,
  children,
  className,
}) =>
  isExternal(href) ? (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ) : (
    <Link to={href} className={className}>
      {children}
    </Link>
  );

/**
 * Renders blog copy with [text](href) inline links. Deliberately tiny - only
 * links, no other markdown - so content stays plain strings in src/content.
 */
export const RichText: React.FC<{ text: string }> = ({ text }) => {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    const index = match.index ?? 0;
    if (index > last) parts.push(text.slice(last, index));
    parts.push(
      <SmartLink key={index} href={match[2]}>
        {match[1]}
      </SmartLink>
    );
    last = index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
};
