/**
 * SARI — the team's anime-girl guide. Two transparent SVG states:
 * S.svg (mouth closed / idle) and T.svg (mouth open / talking).
 * The mouth swaps while she is "speaking" (loading/streaming).
 */
export default function SariAvatar({ talking = false, size = 48, className = '' }) {
  return (
    <img
      src={talking ? '/sari/T.svg' : '/sari/S.svg'}
      className={`sari-avatar ${className}`.trim()}
      style={{ width: size, height: size }}
      alt=""
      aria-hidden="true"
      draggable="false"
    />
  );
}