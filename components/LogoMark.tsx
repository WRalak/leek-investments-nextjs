/** Leek Investments drum mark. */
const MARK = '<path d="M4 6c0-2.2 5.4-4 12-4s12 1.8 12 4v24c0 2.2-5.4 4-12 4S4 32.2 4 30z" fill="#ff5a1f"/><ellipse cx="16" cy="6" rx="12" ry="4" fill="#ff8a4c"/><ellipse cx="21.5" cy="5.6" rx="2.3" ry="1.05" fill="#7a2a0a"/><path d="M4 12.5c0 2.2 5.4 4 12 4s12-1.8 12-4M4 27c0 2.2 5.4 4 12 4s12-1.8 12-4" fill="none" stroke="#7a2a0a" stroke-width="1.5" stroke-linecap="round"/><path d="M16 17.2c-2 2.8-3.3 4.6-3.3 6.2a3.3 3.3 0 006.6 0c0-1.6-1.3-3.4-3.3-6.2z" fill="#061a1f"/>
';

export function LogoMark({ className = "lm", style }: { className?: string; style?: React.CSSProperties }) {
  return <svg className={className} style={style} viewBox="0 0 32 36" aria-hidden="true" dangerouslySetInnerHTML={{ __html: MARK }} />;
}
