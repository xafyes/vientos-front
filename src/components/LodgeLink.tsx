import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { LodgeId } from '../content/lodges';
import { lodgeHomeHref } from '../lib/lodgeSite';

interface LodgeLinkProps {
  lodge: LodgeId;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/** Link to a lodge's home page: a router link on this host, a plain link to the lodge's own domain otherwise. */
export function LodgeLink({ lodge, className, style, children }: LodgeLinkProps) {
  const href = lodgeHomeHref(lodge);
  if (href.startsWith('https://')) return <a href={href} className={className} style={style}>{children}</a>;
  return <Link to={href} onClick={() => window.scrollTo(0, 0)} className={className} style={style}>{children}</Link>;
}
