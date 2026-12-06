import { SITE } from '../config'

/**
 * Advocate mark: the collar, lapels, and neck bands of an advocate's robe,
 * set inside a fine seal ring. Pure SVG so it inherits size and stays crisp.
 */
export function AdvocateMark({ className = '', title }) {
  return <svg className={`advocate-mark ${className}`} viewBox="0 0 48 48" fill="none" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} aria-label={title}>
    <circle className="am-ring" cx="24" cy="24" r="22.5" />
    <path className="am-robe" d="M13.5 9.5Q24 13.4 34.5 9.5L41 16.5Q42.6 30 37.6 40.4M13.5 9.5L7 16.5Q5.4 30 10.4 40.4" />
    <path className="am-lapel" d="M13.5 9.5L24 23.5L34.5 9.5" />
    <path className="am-band" d="M19.6 23.2H23.4L23.1 37.2Q21.5 38.6 19.9 37.2Z" />
    <path className="am-band" d="M24.6 23.2H28.4L28.1 37.2Q26.5 38.6 24.9 37.2Z" />
  </svg>
}

/** "First & Last" wordmark built from config so every branch only edits config.js. */
export function BrandName({ className = '' }) {
  const { first, last } = SITE.brand
  return <span className={`brand-name ${className}`}><span>{first}</span><i>&amp;</i><span>{last}</span></span>
}
