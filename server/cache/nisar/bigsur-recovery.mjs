/**
 * Real NISAR L-band (GCOV HH gamma-0) recovery series for bigsur.
 *
 * Generated from calibrated ASF DAAC GCOV granules. Every dB value is measured;
 * the `model` block is a parametric fit (AIC-selected) of those measured points.
 * Do not edit by hand.
 */
export const bigsurRecovery = {
  "site": "bigsur",
  "computedAt": "2026-12-10",
  "source": "nisar-gcov-asf-h5",
  "calibrated": true,
  "kind": "wildfire",
  "eventDate": "2026-08-25",
  "track": 135,
  "baseline": {
    "date": "2026-08-22",
    "hhDb": -16.0
  },
  "event": {
    "date": "2026-09-03",
    "hhDb": -16.4
  },
  "thresholdDefault": 80,
  "estimateDays": 19,
  "points": [
    {
      "day": 9,
      "month": 0.3,
      "pct": 0,
      "projected": false
    },
    {
      "day": 21,
      "month": 0.69,
      "pct": 100,
      "projected": false
    },
    {
      "day": 33,
      "month": 1.08,
      "pct": 100,
      "projected": false
    },
    {
      "day": 45,
      "month": 1.48,
      "pct": 100,
      "projected": false
    },
    {
      "day": 57,
      "month": 1.87,
      "pct": 100,
      "projected": false
    },
    {
      "day": 69,
      "month": 2.27,
      "pct": 100,
      "projected": false
    },
    {
      "day": 81,
      "month": 2.66,
      "pct": 100,
      "projected": false
    },
    {
      "day": 93,
      "month": 3.06,
      "pct": 100,
      "projected": false
    },
    {
      "day": 105,
      "month": 3.45,
      "pct": 100,
      "projected": false
    }
  ],
  "passes": [
    {
      "date": "2026-08-10",
      "vv": -15.6,
      "vh": -20.6
    },
    {
      "date": "2026-08-22",
      "vv": -16.0,
      "vh": -20.6
    },
    {
      "date": "2026-09-03",
      "vv": -16.4,
      "vh": -20.7
    },
    {
      "date": "2026-09-15",
      "vv": -15.0,
      "vh": -20.5
    },
    {
      "date": "2026-09-27",
      "vv": -15.8,
      "vh": -20.6
    },
    {
      "date": "2026-10-09",
      "vv": -15.7,
      "vh": -20.7
    },
    {
      "date": "2026-10-21",
      "vv": -16.4,
      "vh": -20.6
    },
    {
      "date": "2026-11-02",
      "vv": -14.9,
      "vh": -20.3
    },
    {
      "date": "2026-11-14",
      "vv": -13.8,
      "vh": -19.2
    },
    {
      "date": "2026-11-26",
      "vv": -14.0,
      "vh": -19.5
    },
    {
      "date": "2026-12-08",
      "vv": -14.0,
      "vh": -19.7
    }
  ],
  "series": [
    {
      "date": "2026-08-10",
      "vv": -15.6,
      "vh": -20.6,
      "change": 0.03
    },
    {
      "date": "2026-08-22",
      "vv": -16.0,
      "vh": -20.6,
      "change": 0.0
    },
    {
      "date": "2026-09-03",
      "vv": -16.4,
      "vh": -20.7,
      "change": 0.03
    },
    {
      "date": "2026-09-15",
      "vv": -15.0,
      "vh": -20.5,
      "change": 0.08
    },
    {
      "date": "2026-09-27",
      "vv": -15.8,
      "vh": -20.6,
      "change": 0.02
    },
    {
      "date": "2026-10-09",
      "vv": -15.7,
      "vh": -20.7,
      "change": 0.03
    },
    {
      "date": "2026-10-21",
      "vv": -16.4,
      "vh": -20.6,
      "change": 0.03
    },
    {
      "date": "2026-11-02",
      "vv": -14.9,
      "vh": -20.3,
      "change": 0.09
    },
    {
      "date": "2026-11-14",
      "vv": -13.8,
      "vh": -19.2,
      "change": 0.18
    },
    {
      "date": "2026-11-26",
      "vv": -14.0,
      "vh": -19.5,
      "change": 0.17
    },
    {
      "date": "2026-12-08",
      "vv": -14.0,
      "vh": -19.7,
      "change": 0.17
    }
  ],
  "measurements": {
    "vv": {
      "before": -16.0,
      "after": -16.4
    },
    "vh": {
      "before": -20.6,
      "after": -20.7
    },
    "crossPol": {
      "before": -4.6,
      "after": -4.3
    },
    "dateBefore": "2026-08-22",
    "dateAfter": "2026-09-03",
    "source": "nisar-gcov-asf-h5",
    "bands": "HH/HV",
    "unit": "gamma0_power_db",
    "calibration": "10\u00b7log10(gamma-0 power), calibrated NISAR GCOV",
    "calibrated": true,
    "validPct": 100.0
  },
  "pulse": [
    0.03,
    0.01,
    0.01,
    0.03,
    0.063,
    0.06,
    0.02,
    0.027,
    0.03,
    0.03,
    0.07,
    0.12,
    0.18,
    0.173,
    0.17,
    0.17
  ],
  "stablePulse": [
    0.03,
    0.022,
    0.014,
    0.006,
    0.002,
    0.01,
    0.018,
    0.026,
    0.037,
    0.05,
    0.063,
    0.077,
    0.068,
    0.052,
    0.036,
    0.02
  ],
  "note": {
    "en": "Recovery measured from the calibrated NISAR L-band time series (HH gamma-0, 11 passes on track 135) over the 2.5 km study window. The HH backscatter fell to -16.4 dB on 2026-09-03 (pre-event baseline -16.0 dB on 2026-08-22); the curve is the share of that drop that has returned to baseline (cumulative, so later seasonal drift is not counted as re-flooding).",
    "ar": "\u0627\u0644\u062a\u0639\u0627\u0641\u064a \u0645\u0642\u0627\u0633 \u0645\u0646 \u0633\u0644\u0633\u0644\u0629 NISAR \u0627\u0644\u0632\u0645\u0646\u064a\u0629 \u0644\u0645\u0648\u062c\u0629 L (HH\u060c \u063a\u0627\u0645\u0627-0\u060c 11 \u0645\u0631\u0648\u0631\u0627\u064b \u0639\u0644\u0649 \u0627\u0644\u0645\u0633\u0627\u0631 135) \u0641\u0648\u0642 \u0646\u0627\u0641\u0630\u0629 2.5 \u0643\u0645. \u0647\u0628\u0637\u062a \u0627\u0644\u0627\u0633\u062a\u0637\u0627\u0639\u0629 HH \u0625\u0644\u0649 -16.4 \u062f\u064a\u0633\u064a\u0628\u0644 \u0641\u064a 2026-09-03 (\u062e\u0637 \u0627\u0644\u0623\u0633\u0627\u0633 \u0642\u0628\u0644 \u0627\u0644\u062d\u062f\u062b -16.0 \u062f\u064a\u0633\u064a\u0628\u0644 \u0641\u064a 2026-08-22)\u061b \u0648\u0627\u0644\u0645\u0646\u062d\u0646\u0649 \u0647\u0648 \u0646\u0633\u0628\u0629 \u0630\u0644\u0643 \u0627\u0644\u0627\u0646\u062e\u0641\u0627\u0636 \u0627\u0644\u062a\u064a \u0639\u0627\u062f\u062a \u0625\u0644\u0649 \u062e\u0637 \u0627\u0644\u0623\u0633\u0627\u0633 (\u062a\u0631\u0627\u0643\u0645\u064a\u060c \u0641\u0644\u0627 \u064a\u064f\u062d\u0633\u0628 \u0627\u0644\u0627\u0646\u062c\u0631\u0627\u0641 \u0627\u0644\u0645\u0648\u0633\u0645\u064a \u0627\u0644\u0644\u0627\u062d\u0642 \u0641\u064a\u0636\u0627\u0646\u0627\u064b \u062c\u062f\u064a\u062f\u0627\u064b)."
  },
  "model": {
    "name": "gompertz",
    "params": [
      104.4524,
      3.0,
      0.3998
    ],
    "aic": 54.01,
    "bic": 54.6,
    "r2": 0.79,
    "sigma": 17.638,
    "recoveryMonth": 0.84,
    "recoveryDay": 26,
    "ci95Days": 16,
    "target": 80
  },
  "validation": {
    "modelRmsePct": 14.4,
    "nPasses": 11,
    "hhHvR": 0.918
  }
};
