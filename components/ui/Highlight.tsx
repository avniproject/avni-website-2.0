/**
 * Highlight
 * The site's yellow marker behind a word or phrase, as in the homepage hero. "marker" sits
 * behind the lower half of dark text; "underline" sits just below the letters, for white
 * text on a photo where a marker behind it would be hard to read.
 */

export default function Highlight({ children, variant = 'marker' }: { children: React.ReactNode; variant?: 'marker' | 'underline' }) {
  const bar = variant === 'marker' ? 'bottom-[0.1em] h-[0.32em]' : '-bottom-[0.04em] h-[0.14em]';
  return (
    <span className="relative z-0 inline-block">
      {children}
      <span aria-hidden className={`absolute left-0 right-0 -z-10 bg-[#FFD84D] ${bar}`} />
    </span>
  );
}
