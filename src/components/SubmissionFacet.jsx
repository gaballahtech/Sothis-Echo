import { Callout } from '@blueprintjs/core';
import { useTranslation } from 'react-i18next';
import { FacetShell, Panel, SectionHead } from './ui';
import GlossaryText from './GlossaryText';
import { echoAlerts } from '../data/echoAlerts';

const README_URL = 'https://github.com/gaballahtech/Sothis-Echo/blob/main/README.md';

const CRITERIA = [
  { key: 'impact' },
  { key: 'creativity' },
  { key: 'validity' },
  { key: 'relevance' },
  { key: 'presentation' },
];

/**
 * Submission — an explicit, judge-facing map of Sothis Echo to the five
 * equal-weighted criteria, plus category fit, breadth/accessibility/honesty,
 * and the eligibility checklist. Judges reward projects that visibly balance
 * all criteria; most teams never state it. This section states it.
 */
export default function SubmissionFacet({ embedded = false }) {
  const { t } = useTranslation();
  const echoList = Object.values(echoAlerts);
  // A site passes only when the change date is both confident and within one
  // revisit of the recorded event; kilauea lands inside ±12 d but is insufficient.
  const timingPass = echoList.filter((e) => e.withinRevisit === true && !e.insufficient).length;
  const echoTotal = echoList.length;
  const timingFail = echoTotal - timingPass;

  return (
    <FacetShell embedded={embedded} id="submission" className="content-section chapter chapter--sky" labelledBy="submission-title">
      {!embedded ? (
        <SectionHead title={t('submission.title')} subtitle={<GlossaryText text={t('submission.subtitle')} />} id="submission-title" />
      ) : null}

      <Callout
        intent="primary"
        icon="info-sign"
        title={t('submission.advancedTitle')}
        className="submission-advanced"
        data-testid="submission-advanced"
      >
        <p className="submission-advanced-body">{t('submission.advancedBody')}</p>
        <a
          className="submission-advanced-link"
          href={README_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t('submission.advancedLink')}
        </a>
      </Callout>

      <Panel title={t('submission.whyTitle')} bodyClassName="card-pad" className="submission-why">
        <p className="submission-lead">{t('submission.why')}</p>
      </Panel>

      <Panel title={t('submission.criteriaTitle')} bodyClassName="card-pad">
        <table className="submission-table">
          <tbody>
            {CRITERIA.map(({ key }) => (
              <tr key={key}>
                <th>{t(`submission.c_${key}`)}</th>
                <td>{t(`submission.w_${key}`)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>

      <div className="impact-grid">
        <Panel title={t('submission.categoryTitle')} bodyClassName="card-pad">
          <p className="body-copy">{t('submission.categoryBody')}</p>
        </Panel>
        <Panel title={t('submission.breadthTitle')} bodyClassName="card-pad">
          <p className="body-copy">
            {t('submission.breadthBody', { passing: timingPass, total: echoTotal, failing: timingFail })}
          </p>
        </Panel>
        <Panel title={t('submission.accessTitle')} bodyClassName="card-pad">
          <p className="body-copy">{t('submission.accessBody')}</p>
        </Panel>
        <Panel title={t('submission.honestTitle')} bodyClassName="card-pad">
          <p className="body-copy">{t('submission.honestBody')}</p>
        </Panel>
        <Panel title={t('submission.eligTitle')} bodyClassName="card-pad">
          <p className="body-copy">{t('submission.eligBody')}</p>
        </Panel>
      </div>

      <p className="micro submission-live">{t('submission.live')}</p>
    </FacetShell>
  );
}