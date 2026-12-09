import { Popover, Position } from '@blueprintjs/core';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../context/LanguageContext';
import { decodeGranule } from '../services/granule';

/**
 * Clickable NISAR Granule ID. Decodes the filename fields (track/frame/
 * direction/relative orbit/bandwidth code/polarisation code/ISO times/
 * processing version) into a small Blueprint popover, following the exact
 * Term.jsx pattern (click interaction, viewport boundary, portal class).
 *
 * Honesty rules:
 *  - IDs that fail the strict template (Sentinel-1 fallback names, free text)
 *    render as plain text — no popover, no invented fields.
 *  - Polarisation is shown as the printed code plus what it means for this
 *    dual-pol product: HH (co-pol) + HV (cross-pol) layers.
 *  - Bandwidth is shown as the raw printed frequency code, never converted.
 */
export default function GranuleId({ id, testId }) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const decoded = decodeGranule(id);
  if (!decoded) return <>{id}</>;

  const dir = language === 'ar' ? 'rtl' : 'ltr';
  const rows = [
    [t('granule.product'), `${decoded.level} ${decoded.product} (${decoded.maturity === 'PR' ? t('granule.preliminary') : decoded.maturity})`],
    [t('granule.track'), decoded.track],
    [t('granule.frame'), decoded.frame],
    [t('granule.direction'), decoded.ascending ? t('granule.ascending') : t('granule.descending')],
    [t('granule.relOrbit'), decoded.relOrbit],
    [t('granule.polarisation'), `${decoded.polCode} — ${t('granule.dualPol')}`],
    [t('granule.bandwidth'), decoded.bandwidth],
    [t('granule.acquired'), `${decoded.startISO} → ${decoded.endISO}`],
    [t('granule.processing'), `${decoded.processing} · J_${decoded.version}`],
  ];

  const content = (
    <div className="granule-pop" dir={dir} data-testid={testId ? `${testId}-popover` : undefined}>
      <div className="granule-pop-title">{t('granule.title')}</div>
      <p className="granule-pop-id" dir="ltr">{decoded.id}</p>
      <dl className="granule-pop-rows">
        {rows.map(([k, v]) => (
          <div key={k} className="granule-pop-row">
            <dt>{k}</dt>
            <dd dir="ltr">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="micro granule-pop-note">{t('granule.note')}</p>
    </div>
  );

  return (
    <Popover
      interactionKind="click"
      position={Position.BOTTOM}
      boundary="viewport"
      portalClassName="term-pop-portal"
      content={content}
    >
      <button
        type="button"
        className="granule-id-btn"
        data-testid={testId}
        aria-haspopup="dialog"
        aria-label={`${t('granule.title')}: ${decoded.id}`}
      >
        {decoded.id}
      </button>
    </Popover>
  );
}
