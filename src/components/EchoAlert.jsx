import { useMemo, useState } from 'react';
import { Button, Callout, Collapse } from '@blueprintjs/core';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { localized } from '../data/localized';
import { echoAlerts } from '../data/echoAlerts';
import { FacetShell, Meter, Panel, SectionHead } from './ui';
import GlossaryText from './GlossaryText';

const num = (value) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

const fmtDate = (value) => (typeof value === 'string' && value.length >= 10 ? value.slice(0, 10) : '—');

/**
 * Per-pass change series with the detected break marked. When the record is
 * insufficient the same measured points are plotted with no break line — the
 * data is real, we simply do not claim a date for it.
 */
function EchoChart({ series, onsetDate, eventDate, insufficient, label, eventLabel, breakLabel }) {
  const points = (series || [])
    .map((p) => ({ date: p?.date, change: num(p?.change), at: p?.date ? new Date(`${p.date}T00:00:00Z`).getTime() : NaN }))
    .filter((p) => Number.isFinite(p.change) && Number.isFinite(p.at))
    .sort((a, b) => a.at - b.at);
  if (points.length < 2) return null;

  const width = 720;
  const height = 240;
  const pad = { top: 18, right: 24, bottom: 34, left: 44 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;
  const values = points.map((p) => p.change);
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  const span = Math.max(0.1, hi - lo);
  const first = points[0].at;
  const last = points[points.length - 1].at;
  const x = (at) => pad.left + ((at - first) / Math.max(1, last - first)) * innerW;
  const y = (v) => pad.top + ((hi - v) / span) * innerH;

  const onsetAt = onsetDate ? new Date(`${onsetDate}T00:00:00Z`).getTime() : NaN;
  const eventAt = eventDate ? new Date(`${eventDate}T00:00:00Z`).getTime() : NaN;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="recovery-chart" role="img" aria-label={label} dir="ltr">
      <title>{label}</title>
      {[lo, (lo + hi) / 2, hi].map((v, i) => (
        <g key={i}>
          <line x1={pad.left} x2={width - pad.right} y1={y(v)} y2={y(v)} stroke="var(--bp-surface-border-color-default)" strokeWidth="1" strokeDasharray={i === 0 ? '' : '2 4'} />
          <text x={pad.left - 8} y={y(v) + 3} textAnchor="end" fontSize="9" fill="var(--bp-typography-color-muted)">{v.toFixed(2)}</text>
        </g>
      ))}
      {Number.isFinite(eventAt) ? (
        <g>
          <line x1={x(eventAt)} x2={x(eventAt)} y1={pad.top} y2={height - pad.bottom} stroke="var(--bp-intent-warning-color, #c58b3a)" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x={x(eventAt) + 4} y={pad.top + 8} fontSize="9" fill="var(--bp-typography-color-muted)">{eventLabel} {fmtDate(eventDate)}</text>
        </g>
      ) : null}
      {!insufficient && Number.isFinite(onsetAt) ? (
        <g>
          <line x1={x(onsetAt)} x2={x(onsetAt)} y1={pad.top} y2={height - pad.bottom} stroke="var(--bp-intent-success-color, #2d8a4e)" strokeWidth="1.8" />
          <text x={x(onsetAt) + 4} y={height - pad.bottom - 6} fontSize="9" fill="var(--bp-intent-success-color, #2d8a4e)">{breakLabel} {fmtDate(onsetDate)}</text>
        </g>
      ) : null}
      <polyline points={points.map((p) => `${x(p.at)},${y(p.change)}`).join(' ')} fill="none" stroke="var(--bp-intent-primary-color, #2d72d9)" strokeWidth="2" strokeLinejoin="round" />
      {points.map((p) => (
        <circle key={p.date} cx={x(p.at)} cy={y(p.change)} r="3.2" fill="var(--bp-intent-primary-color, #2d72d9)">
          <title>{`${p.date} · ${p.change}`}</title>
        </circle>
      ))}
      <text x={pad.left} y={height - 10} fontSize="9" fill="var(--bp-typography-color-muted)">{fmtDate(points[0].date)}</text>
      <text x={width - pad.right} y={height - 10} textAnchor="end" fontSize="9" fill="var(--bp-typography-color-muted)">{fmtDate(points[points.length - 1].date)}</text>
    </svg>
  );
}

export default function EchoAlert({ embedded = false, siteId: forcedSiteId }) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { sites } = useSiteData();
  const [localSiteId, setLocalSiteId] = useState(() => sites[0]?.id);
  const [infoOpen, setInfoOpen] = useState(false);
  const activeId = forcedSiteId ?? localSiteId;
  const site = sites.find((item) => item.id === activeId) ?? sites[0];

  const echo = useMemo(() => (site ? site.echo ?? echoAlerts[site.id] ?? null : null), [site]);

  if (!site || !echo) return null;

  const L = (value) => localized(value, language);
  const siteName = L(site.name);
  const insufficient = echo.insufficient === true;
  const lead = num(echo.leadDays);
  const conf = num(echo.confidence);
  const effect = num(echo.effectSize);
  const index = num(echo.echoIndex);

  return (
    <FacetShell embedded={embedded} id="alert" className="content-section chapter chapter--sky" labelledBy="echo-title">
      {!embedded ? <SectionHead title={t('echo.title')} subtitle={<GlossaryText text={t('echo.subtitle')} />} id="echo-title" /> : null}

      {!embedded ? (
        <div className="row site-choice-row" role="group" aria-label={t('common.sitePicker')}>
          <span className="site-choice-label">{t('common.sitePicker')}</span>
          <div className="site-choice">
            {sites.map((item) => (
              <Button
                key={item.id}
                active={item.id === site.id}
                variant={item.id === site.id ? 'solid' : 'outlined'}
                text={L(item.name)}
                aria-pressed={item.id === site.id}
                onClick={() => setLocalSiteId(item.id)}
              />
            ))}
          </div>
        </div>
      ) : null}

      <div className="recovery-grid">
        <Panel title={`${t('echo.indexLabel')} · ${siteName}`} bodyClassName="card-pad-lg">
          <p
            className={`recovery-value ${insufficient ? 'danger' : ''}`}
            aria-live="polite"
            data-testid="echo-index"
            dir="auto"
          >
            {insufficient ? t('echo.insufficientTitle') : `${index ?? '—'}${index != null ? '/100' : ''}`}
          </p>

          {!insufficient && conf != null ? (
            <p className="micro" style={{ margin: '2px 0 0' }} data-testid="echo-confidence">
              <span className="echo-confidence-badge">{t('echo.confidenceLine', { p: Math.round(conf * 100) })}</span>
            </p>
          ) : null}

          <div style={{ paddingTop: 12, borderTop: '1px solid var(--bp-surface-border-color-default)', marginTop: 12, display: insufficient ? 'none' : undefined }}>
            <div className="row-between" style={{ marginBottom: 6 }}>
              <span className="micro">{t('echo.onset')}</span>
              <span className="numeric small" dir="ltr">{fmtDate(echo.onsetDate)}</span>
            </div>
            <Meter value={(index ?? 0) / 100} label={t('echo.indexLabel')} />
            {echo.ciLow && echo.ciHigh ? (
              <p className="micro" style={{ margin: '6px 0 0' }}>
                {t('echo.ciLine', { lo: fmtDate(echo.ciLow), hi: fmtDate(echo.ciHigh) })}
              </p>
            ) : null}
          </div>

          {!insufficient && lead != null ? (
            <p className="micro" style={{ marginTop: 10, marginBottom: 0 }}>
              {t(echo.withinRevisit ? 'echo.leadWithin' : lead < 0 ? 'echo.leadLate' : 'echo.leadEarly', {
                n: Math.abs(lead),
                revisit: echo.revisitDays ?? 12,
              })}
            </p>
          ) : null}

          {!insufficient && effect != null ? (
            <p className="micro" style={{ marginTop: 4, marginBottom: 0, opacity: 0.8 }}>
              {t('echo.effectLine', { e: effect.toFixed(1) })}
            </p>
          ) : null}
        </Panel>

        <Panel title={t('echo.chartTitle')} bodyClassName="card-pad">
          {insufficient ? (
            <Callout intent="warning" icon="info-sign" data-testid="echo-insufficient" style={{ marginBottom: 10 }}>
              {echo.note && L(echo.note) ? L(echo.note) : t('echo.insufficientBody')}
            </Callout>
          ) : (
            <p className="micro" data-testid="echo-source" style={{ marginBottom: 8 }}>
              {t('echo.sourceLine', { n: echo.nPasses ?? (echo.series || []).length })}
            </p>
          )}

          <div className="chart-scroll">
            <EchoChart
              series={echo.series}
              onsetDate={echo.onsetDate}
              eventDate={echo.eventDate ?? site.eventDate}
              insufficient={insufficient}
              label={t('echo.chartTitle')}
              eventLabel={t('echo.eventLabel')}
              breakLabel={t('echo.breakLabel')}
            />
          </div>

          {!insufficient && echo.methodsTotal ? (
            <p className="micro" style={{ marginTop: 10, marginBottom: 0, opacity: 0.85 }}>
              {t(echo.consensus ? 'echo.consensusLine' : 'echo.consensusNo', {
                n: echo.methodsAgreeCount ?? 0,
                total: echo.methodsTotal ?? 0,
              })}
            </p>
          ) : null}

          {!insufficient && echo.methodErrorDays != null && echo.baselineMidpointErrorDays != null ? (
            <div className="echo-baseline" data-testid="echo-baseline">
              <p className="micro echo-baseline-title">{t('echo.baselineTitle')}</p>
              <table className="echo-baseline-table">
                <thead>
                  <tr>
                    <th>{t('echo.colMethod')}</th>
                    <th>{t('echo.colError')}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{t('echo.methodName')}</td>
                    <td dir="ltr">{echo.methodErrorDays} d</td>
                  </tr>
                  <tr>
                    <td>{t('echo.baselineThreshold')}</td>
                    <td dir="ltr">{echo.baselineThresholdErrorDays} d</td>
                  </tr>
                  <tr>
                    <td>{t('echo.baselineMidpoint')}</td>
                    <td dir="ltr">{echo.baselineMidpointErrorDays} d</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ) : null}

          <div className="recovery-method-block">
            <Button
              variant="minimal"
              small
              icon={infoOpen ? 'chevron-up' : 'info-sign'}
              text={t('echo.methodLabel')}
              className="recovery-info-button"
              aria-expanded={infoOpen}
              aria-controls="echo-method"
              data-testid="echo-info"
              onClick={() => setInfoOpen((open) => !open)}
            />
            <Collapse isOpen={infoOpen} transitionDuration={300}>
              <div className="recovery-method" id="echo-method">
                <p>{t('echo.methodBody', { site: siteName })}</p>
                <p>{t('echo.caveat')}</p>
              </div>
            </Collapse>
          </div>
        </Panel>
      </div>
    </FacetShell>
  );
}