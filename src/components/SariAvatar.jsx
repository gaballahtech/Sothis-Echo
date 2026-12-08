import { useEffect, useState } from 'react';

/**
 * SARI — the team's anime-girl guide. Two transparent SVG states:
 * S.svg (mouth closed) and T.svg (mouth open). While `talking`, the mouth
 * alternates S↔T so she visibly speaks; idle = closed (S).
 */
export default function SariAvatar({ talking = false, size = 48, className = '' }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!talking) {
      setOpen(false);
      return undefined;
    }
    const id = setInterval(() => setOpen((value) => !value), 220);
    return () => clearInterval(id);
  }, [talking]);

  const source = talking && open ? '/sari/T.webp' : '/sari/S.webp';

  return (
    <img
      src={source}
      className={`sari-avatar ${className}`.trim()}
      style={{ width: size, height: size, objectFit: 'contain' }}
      alt=""
      aria-hidden="true"
      draggable="false"
    />
  );
}