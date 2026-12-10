import { useEffect, useMemo, useState } from 'react';
import { AnchorButton, Button } from '@blueprintjs/core';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { loadMissionStatus, isApiConfigured } from '../services/sarApi';
import GlossaryText from './GlossaryText';
import GitHubMark from './GitHubMark';

const GITHUB_URL = 'https://github.com/gaballahtech/Sothis-Echo';

export default function Hero() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { sites, source, apiReady } = useSiteData();
  const [status, setStatus] = useState(null);

  // The API base is resolved at runtime by a same-origin /api/health probe, so
  // this must re-run once the probe settles. Depending on [] alone left the
  // hero permanently on "LOCAL" for every fresh production visit.
  useEffect(() => {
    let cancelled = false;
    if (!apiReady || !isApiConfigured()) {
      setStatus(null);
      return undefined;
    }
    loadMissionStatus().then((result) => {
      if (cancelled) return;
      setStatus(result);
    });
    return () => {
      cancelled = true;
    };
  }, [apiReady, source]);

  // Lazy sections (the atlas) mount after their chunk loads, so retry briefly
  // until the target exists before scrolling.
  const go = (id, tries = 40) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (tries > 0) setTimeout(() => go(id, tries - 1), 50);
  };

  const playDemo = () => {
    go('demo');
    window.dispatchEvent(new CustomEvent('sothis:play-demo'));
  };

  const formatDate = (value) => {
    if (!value) return null;
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return new Intl.DateTimeFormat(language === 'ar' ? 'ar-EG' : 'en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      numberingSystem: 'latn',
    }).format(date);
  };

  const live = Boolean(status);

  const latestPass = useMemo(() => {
    if (!live || source !== 'api') return null;
    const dates = sites
      .flatMap((site) => (site.series ?? []).map((pass) => pass.date))
      .filter(Boolean)
      .sort();
    return dates.at(-1) ?? null;
  }, [live, source, sites]);

  return (
    <section id="home" className="content-section hero-section" aria-labelledby="home-title">
      <div className="hero-media" aria-hidden="true">
        <img
          className="hero-video"
          src="/Video-poster.webp"
          alt=""
          tabIndex={-1}
          fetchPriority="high"
          decoding="async"
        />
      </div>

      <div className="section-inner hero-grid">
        <div>
          <h1 id="home-title" className="hero-title">
            {t('hero.title')}
          </h1>
          <p className="hero-copy">
            <GlossaryText text={t('hero.subtitle')} />
          </p>

          <p className="hero-why">{t('hero.why')}</p>

          <div className="hero-actions">
            <Button intent="primary" icon="layers" text={t('hero.ctaSee')} onClick={() => go('atlas')} />
            <Button variant="outlined" icon="play" text={t('hero.ctaDemo')} onClick={playDemo} />
            <AnchorButton
              variant="outlined"
              icon={<GitHubMark size={16} />}
              text={t('hero.ctaGithub')}
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-github-btn"
              data-testid="hero-github"
            />
          </div>

          <p className="hero-prov">{t('hero.trust')}</p>

          {isApiConfigured() ? (
            <div className="hero-status" data-testid="hero-status" style={{ marginTop: 14 }}>
              <span className="micro">
                {live ? t('hero.statusLive') : t('hero.statusLocal')} ·{' '}
                {latestPass
                  ? `${t('hero.lastPass')}: ${formatDate(latestPass)}`
                  : live
                    ? t('hero.liveData')
                    : t('method.statusLabel')}
              </span>
            </div>
          ) : null}
        </div>
      </div>

    </section>
  );
}