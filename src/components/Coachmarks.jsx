import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Button, Card } from '@blueprintjs/core';
import { useTranslation } from 'react-i18next';
import SariAvatar from './SariAvatar';
import { useTypewriter } from '../utils/useTypewriter';
import { useCaseFile } from '../context/CaseFileContext';
import { useTour } from '../context/TourContext';

const STORAGE_KEY = 'sothis-guide:v1';

// Contextual, opt-in tips (pull, not push). Each = one idea, anchored to a real
// element, shown the first time the visitor reaches that section.
const TIPS = [
  { id: 'atlas', section: 'atlas', target: '#atlas .atlas-cards', title: 'guide.atlasTitle', body: 'guide.atlasBody' },
  { id: 'see', section: 'see-through', target: '#see-through .compare-frame', title: 'guide.seeTitle', body: 'guide.seeBody' },
  { id: 'game', section: 'game', target: '#game .app-panel', title: 'guide.gameTitle', body: 'guide.gameBody' },
];

const GuideContext = createContext(null);
export function useGuide() {
  return useContext(GuideContext);
}

function readSeen() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

export function CoachmarksProvider({ children }) {
  const [seen, setSeen] = useState(readSeen);
  const [active, setActive] = useState(null);

  const dismiss = useCallback((id) => {
    setSeen((prev) => {
      const next = { ...prev, [id]: true };
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* optional */ }
      return next;
    });
    setActive(null);
  }, []);

  const replay = useCallback(() => {
    setSeen({});
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* optional */ }
    setActive(TIPS[0].id);
  }, []);

  // Show a tip the first time its section is reached (pull, non-blocking).
  const seenRef = useRef(seen);
  useEffect(() => { seenRef.current = seen; }, [seen]);
  const show = useCallback((id) => {
    if (seenRef.current[id]) return;
    setActive(id);
  }, []);

  const value = useMemo(() => ({ seen, active, dismiss, replay, show }), [seen, active, dismiss, replay, show]);
  return <GuideContext.Provider value={value}>{children}</GuideContext.Provider>;
}

/** Observes the key sections and surfaces each tip once, in context. */
export function CoachmarkTriggers() {
  const { show } = useGuide();
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const tip = TIPS.find((t) => t.section === entry.target.id);
          if (tip) show(tip.id);
        }
      },
      { threshold: 0.15 },
    );
    const observed = new Set();
    const scan = () => {
      for (const tip of TIPS) {
        const el = document.getElementById(tip.section);
        if (el && !observed.has(el)) {
          observed.add(el);
          observer.observe(el);
        }
      }
    };
    scan();
    // Sections below the fold now arrive in their own chunks, so the first scan
    // can run before they are in the DOM. Watch for them instead of giving up.
    const mutations = new MutationObserver(scan);
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => {
      mutations.disconnect();
      observer.disconnect();
    };
  }, [show]);
  return null;
}

/** The anchored coachmark card + highlight ring (non-blocking). */
export function Coachmark() {
  const { t } = useTranslation();
  const { active, dismiss } = useGuide();
  const { isOpen } = useCaseFile();
  const { tourOpen } = useTour();
  // Keep the contextual SARI tips from stacking on top of the guided tour.
  const tourSeen = (() => {
    try { return localStorage.getItem('sothis-echo-tour-seen') === '1'; }
    catch { return true; }
  })();
  const [rect, setRect] = useState(null);
  const tip = TIPS.find((x) => x.id === active);
  const bodyText = tip ? t(tip.body) : '';
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const { displayed, isTyping, skip } = useTypewriter(bodyText, { speed: 32, enabled: !reduced });

  useEffect(() => {
    if (!tip) { setRect(null); return undefined; }
    let el = document.querySelector(tip.target) || document.getElementById(tip.section);
    const place = () => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      setRect({ left: r.left, top: r.top, width: r.width, height: r.height, bottom: r.bottom });
    };
    const attach = () => {
      place();
      window.addEventListener('resize', place);
      window.addEventListener('scroll', place, { passive: true });
    };
    let mutations;
    if (el) {
      attach();
    } else {
      // Sections below the fold arrive in their own chunks, so the anchor can
      // still be missing when the guide opens. Place the card when it lands.
      setRect(null);
      mutations = new MutationObserver(() => {
        el = document.querySelector(tip.target) || document.getElementById(tip.section);
        if (!el) return;
        mutations.disconnect();
        attach();
      });
      mutations.observe(document.body, { childList: true, subtree: true });
    }
    return () => {
      mutations?.disconnect();
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place);
    };
  }, [tip]);

  if (!tip || !rect) return null;
  // Never overlay an open case file (the dossier is z900; the coachmark is z2000).
  if (isOpen) return null;
  // Step aside while the guided tour (or its prompt) is on screen, and on a
  // first visit before the visitor has finished/dismissed the tour.
  if (tourOpen) return null;
  if (!tourSeen) return null;
  // Keep the whole card on-screen: clamp the top so the actions row (Got it)
  // never falls below the viewport on short/phone screens.
  const cardTop = Math.max(12, Math.min(rect.bottom + 12, window.innerHeight - 240 - 12));
  // In RTL the card should extend from the target's right edge (reading side),
  // not its left edge — otherwise it lands on the wrong side of the section.
  const isRtl = typeof document !== 'undefined' && document.documentElement.dir === 'rtl';
  const cardLeft = isRtl
    ? Math.max(12, Math.min(rect.right - 360, window.innerWidth - 372))
    : Math.max(12, Math.min(rect.left, window.innerWidth - 372));

  return (
    <>
      <div className="coachmark-ring" style={{ left: rect.left - 6, top: rect.top - 6, width: rect.width + 12, height: rect.height + 12 }} aria-hidden="true" />
      <Card className="coachmark" elevation={4} style={{ left: cardLeft, top: cardTop }} role="dialog" aria-label={t('guide.tour')}>
        <div className="coachmark-head">
          <SariAvatar talking={isTyping} size={72} />
          <div className="coachmark-title">{t(tip.title)}</div>
        </div>
        <p className="coachmark-body" onClick={skip}>
          {displayed}
          {isTyping ? <span className="sari-caret" aria-hidden="true" /> : null}
        </p>
        <div className="coachmark-actions">
          <Button small variant="outlined" text={t('guide.skip')} onClick={() => dismiss(tip.id)} />
          <Button small intent="primary" text={t('guide.gotIt')} onClick={() => dismiss(tip.id)} />
        </div>
      </Card>
    </>
  );
}

/** Small opt-in beacon to start/replay the guidance. */
export function TourBeacon() {
  const { t } = useTranslation();
  const { replay } = useGuide();
  const { isOpen } = useCaseFile();
  if (isOpen) return null;
  return (
    <button type="button" className="tour-beacon" onClick={replay} aria-label={t('guide.tour')} title={t('guide.tour')} data-testid="tour-beacon">
      ?
    </button>
  );
}