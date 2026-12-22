/**
 * Real NISAR L-band (GCOV HH gamma-0) recovery series for brazil.
 *
 * Generated from calibrated ASF DAAC GCOV granules. Every dB value is measured;
 * the `model` block is a parametric fit (AIC-selected) of those measured points.
 * Do not edit by hand.
 */
export const brazilRecovery = {
  "site": "brazil",
  "computedAt": "2026-12-22",
  "source": "nisar-gcov-asf-h5",
  "calibrated": true,
  "kind": "deforestation",
  "eventDate": "2026-09-01",
  "track": 140,
  "baseline": {
    "date": "2026-07-05",
    "hhDb": -5.7
  },
  "event": {
    "date": "2026-11-26",
    "hhDb": -6.1
  },
  "thresholdDefault": 80,
  "estimateDays": 0,
  "points": [
    {
      "day": 14,
      "month": 0.46,
      "pct": 100,
      "projected": false
    },
    {
      "day": 38,
      "month": 1.25,
      "pct": 100,
      "projected": false
    },
    {
      "day": 62,
      "month": 2.04,
      "pct": 100,
      "projected": false
    },
    {
      "day": 86,
      "month": 2.83,
      "pct": 100,
      "projected": false
    },
    {
      "day": 110,
      "month": 3.61,
      "pct": 100,
      "projected": false
    }
  ],
  "passes": [
    {
      "date": "2026-07-05",
      "vv": -5.7,
      "vh": -10.3
    },
    {
      "date": "2026-09-15",
      "vv": -5.5,
      "vh": -10.3
    },
    {
      "date": "2026-10-09",
      "vv": -5.5,
      "vh": -10.3
    },
    {
      "date": "2026-11-02",
      "vv": -6.0,
      "vh": -10.5
    },
    {
      "date": "2026-11-26",
      "vv": -6.1,
      "vh": -10.6
    },
    {
      "date": "2026-12-20",
      "vv": -5.9,
      "vh": -10.4
    }
  ],
  "series": [
    {
      "date": "2026-07-05",
      "vv": -5.7,
      "vh": -10.3,
      "change": 0.0
    },
    {
      "date": "2026-09-15",
      "vv": -5.5,
      "vh": -10.3,
      "change": 0.02
    },
    {
      "date": "2026-10-09",
      "vv": -5.5,
      "vh": -10.3,
      "change": 0.02
    },
    {
      "date": "2026-11-02",
      "vv": -6.0,
      "vh": -10.5,
      "change": 0.02
    },
    {
      "date": "2026-11-26",
      "vv": -6.1,
      "vh": -10.6,
      "change": 0.03
    },
    {
      "date": "2026-12-20",
      "vv": -5.9,
      "vh": -10.4,
      "change": 0.02
    }
  ],
  "measurements": {
    "vv": {
      "before": -5.7,
      "after": -5.5
    },
    "vh": {
      "before": -10.3,
      "after": -10.3
    },
    "crossPol": {
      "before": -4.6,
      "after": -4.8
    },
    "dateBefore": "2026-07-05",
    "dateAfter": "2026-09-15",
    "source": "nisar-gcov-asf-h5",
    "bands": "HH/HV",
    "unit": "gamma0_power_db",
    "calibration": "10\u00b7log10(gamma-0 power), calibrated NISAR GCOV",
    "calibrated": true,
    "validPct": 100.0
  },
  "pulse": [
    0.0,
    0.007,
    0.013,
    0.02,
    0.02,
    0.02,
    0.02,
    0.02,
    0.02,
    0.02,
    0.023,
    0.027,
    0.03,
    0.027,
    0.023,
    0.02
  ],
  "stablePulse": [
    0.0,
    0.003,
    0.005,
    0.008,
    0.011,
    0.013,
    0.016,
    0.019,
    0.02,
    0.02,
    0.02,
    0.02,
    0.02,
    0.02,
    0.02,
    0.02
  ],
  "note": {
    "en": "Recovery measured from the calibrated NISAR L-band time series (HH gamma-0, 6 passes on track 140) over the 2.5 km study window. The HH backscatter fell to -6.1 dB on 2026-11-26 (pre-event baseline -5.7 dB on 2026-07-05); the curve is the share of that drop that has returned to baseline (cumulative, so later seasonal drift is not counted as re-flooding).",
    "ar": "\u0627\u0644\u062a\u0639\u0627\u0641\u064a \u0645\u0642\u0627\u0633 \u0645\u0646 \u0633\u0644\u0633\u0644\u0629 NISAR \u0627\u0644\u0632\u0645\u0646\u064a\u0629 \u0644\u0645\u0648\u062c\u0629 L (HH\u060c \u063a\u0627\u0645\u0627-0\u060c 6 \u0645\u0631\u0648\u0631\u0627\u064b \u0639\u0644\u0649 \u0627\u0644\u0645\u0633\u0627\u0631 140) \u0641\u0648\u0642 \u0646\u0627\u0641\u0630\u0629 2.5 \u0643\u0645. \u0647\u0628\u0637\u062a \u0627\u0644\u0627\u0633\u062a\u0637\u0627\u0639\u0629 HH \u0625\u0644\u0649 -6.1 \u062f\u064a\u0633\u064a\u0628\u0644 \u0641\u064a 2026-11-26 (\u062e\u0637 \u0627\u0644\u0623\u0633\u0627\u0633 \u0642\u0628\u0644 \u0627\u0644\u062d\u062f\u062b -5.7 \u062f\u064a\u0633\u064a\u0628\u0644 \u0641\u064a 2026-07-05)\u061b \u0648\u0627\u0644\u0645\u0646\u062d\u0646\u0649 \u0647\u0648 \u0646\u0633\u0628\u0629 \u0630\u0644\u0643 \u0627\u0644\u0627\u0646\u062e\u0641\u0627\u0636 \u0627\u0644\u062a\u064a \u0639\u0627\u062f\u062a \u0625\u0644\u0649 \u062e\u0637 \u0627\u0644\u0623\u0633\u0627\u0633 (\u062a\u0631\u0627\u0643\u0645\u064a\u060c \u0641\u0644\u0627 \u064a\u064f\u062d\u0633\u0628 \u0627\u0644\u0627\u0646\u062c\u0631\u0627\u0641 \u0627\u0644\u0645\u0648\u0633\u0645\u064a \u0627\u0644\u0644\u0627\u062d\u0642 \u0641\u064a\u0636\u0627\u0646\u0627\u064b \u062c\u062f\u064a\u062f\u0627\u064b)."
  },
  "model": {
    "name": "gompertz",
    "params": [
      100.0138,
      3.0,
      -2.0
    ],
    "aic": -31.13,
    "bic": -32.31,
    "r2": 0.0,
    "sigma": 0.039,
    "recoveryMonth": 0.0,
    "recoveryDay": 0,
    "ci95Days": 3,
    "target": 80
  },
  "validation": {
    "modelRmsePct": 0.0,
    "nPasses": 6,
    "hhHvR": 0.926
  }
};
