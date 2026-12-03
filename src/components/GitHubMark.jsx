/**
 * Real GitHub mark (inline SVG, `currentColor`) — crisp in both light and dark.
 * Uses the official GitHub logo path (simple-icons), scaled to `size` px.
 */
export default function GitHubMark({ size = 16, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
      style={{ display: 'inline-block', verticalAlign: '-0.15em', flex: '0 0 auto' }}
    >
      <path d="M12 .5C5.73.5.75 5.48.75 11.75c0 4.98 3.23 9.2 7.71 10.69.56.1.77-.24.77-.54 0-.27-.01-1.15-.01-2.09-3.14.68-3.8-1.33-3.8-1.33-.51-1.31-1.26-1.66-1.26-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.65 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.51-.29-5.15-1.26-5.15-5.59 0-1.23.44-2.24 1.17-3.03-.12-.29-.51-1.43.11-2.98 0 0 .95-.31 3.12 1.16a10.9 10.9 0 0 1 5.68 0c2.17-1.47 3.12-1.16 3.12-1.16.62 1.55.23 2.69.11 2.98.73.79 1.17 1.8 1.17 3.03 0 4.34-2.64 5.3-5.16 5.58.4.35.76 1.04.76 2.1 0 1.51-.01 2.73-.01 3.1 0 .3.2.65.78.54 4.48-1.49 7.7-5.71 7.7-10.69C23.25 5.48 18.27.5 12 .5z" />
    </svg>
  );
}