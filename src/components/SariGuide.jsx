import { useTranslation } from 'react-i18next';
import { useLanguage } from '../context/LanguageContext';
import { SARI_LINES } from '../data/sari';
import { useTypewriter } from '../utils/useTypewriter';
import SariAvatar from './SariAvatar';

/**
 * SARI's in-window guide: a bar at the top of the case-file main pane with her
 * avatar + a speech bubble that typewriter-reveals the current section's plain
 * explanation (no numbers). Click the bubble to skip the reveal.
 */
export default function SariGuide({ section }) {
  const { language } = useLanguage();
  const line = SARI_LINES[section] || SARI_LINES.overview;
  const text = line[language] || line.en;
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const { displayed, isTyping, skip } = useTypewriter(text, { speed: 16, enabled: !reduced });

  return (
    <div className="sari-guide" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <SariAvatar talking={isTyping} size={56} />
      <div className="sari-bubble" onClick={skip} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); skip(); } }}>
        {displayed}
        {isTyping ? <span className="sari-caret" aria-hidden="true" /> : null}
      </div>
    </div>
  );
}