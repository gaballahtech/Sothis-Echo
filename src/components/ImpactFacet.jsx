import { useTranslation } from 'react-i18next';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { localized } from '../data/localized';
import { echoAlerts } from '../data/echoAlerts';
import { FacetShell, Panel, SectionHead } from './ui';
import GlossaryText from './GlossaryText';

/**
 * "Impact & path to real use" + "Accessible by design".
 *
 * Judges explicitly ask: "What doesn't work yet? What would it take to make
 * it real?" This facet answers that honestly, and states the accessibility
 * choices (sonification, bilingual/RTL, honest insufficient states) that make
 * Sothis Echo usable by more people than a standard atlas.
 */
export default function ImpactFacet({ embedded = false, siteId }) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { sites } = useSiteData();
  const site = sites.find((s) => s.id === siteId) ?? sites[0];
  const siteName = site ? localized(site.name, language) : '';
  const echoList = Object.values(echoAlerts);
  // A site passes only when the change date is both confident and within one
  // revisit of the recorded event; kilauea lands inside ±12 d but is insufficient.
  const timingPass = echoList.filter((e) => e.withinRevisit === true && !e.insufficient).length;
  const echoTotal = echoList.length;
  const timingFail = echoTotal - timingPass;

  return (
    <FacetShell embedded={embedded} id="impact" className="content-section chapter chapter--earth" labelledBy="impact-title">
      {!embedded ? <SectionHead title={t('impact.title')} subtitle={<GlossaryText text={t('impact.subtitle')} />} id="impact-title" /> : null}

      <div className="impact-grid">
        <Panel title={t('impact.problemTitle')} bodyClassName="card-pad">
          <p className="body-copy">{t('impact.problemBody')}</p>
        </Panel>

        <Panel title={t('impact.whoTitle')} bodyClassName="card-pad">
          <p className="body-copy">{t('impact.whoBody')}</p>
        </Panel>

        <Panel title={t('impact.worksTitle')} bodyClassName="card-pad">
          <p className="body-copy">{t('impact.worksBody', { site: siteName })}</p>
        </Panel>

        <Panel title={t('impact.pathTitle')} bodyClassName="card-pad">
          <p className="body-copy">{t('impact.pathBody')}</p>
        </Panel>

        <Panel title={t('impact.breaksTitle')} bodyClassName="card-pad">
          <p className="body-copy">
            {t('impact.breaksBody', { passing: timingPass, total: echoTotal, failing: timingFail })}
          </p>
        </Panel>

        <Panel title={t('impact.businessTitle')} bodyClassName="card-pad">
          <p className="body-copy">{t('impact.businessBody')}</p>
        </Panel>

        <Panel title={t('impact.accessTitle')} bodyClassName="card-pad" className="impact-access">
          <ul className="impact-list">
            <li>{t('impact.accessSonify')}</li>
            <li>{t('impact.accessBilingual')}</li>
            <li>{t('impact.accessHonest')}</li>
          </ul>
        </Panel>
      </div>
    </FacetShell>
  );
}