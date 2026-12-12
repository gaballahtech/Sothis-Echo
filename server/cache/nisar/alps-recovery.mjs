/**
 * Real NISAR L-band (GCOV HH gamma-0) recovery series for alps.
 *
 * Generated from calibrated ASF DAAC GCOV granules. Every dB value is measured;
 * the `model` block is a parametric fit (AIC-selected) of those measured points.
 * Do not edit by hand.
 */
export const alpsRecovery = {
  "site": "alps",
  "computedAt": "2026-12-12",
  "source": "nisar-gcov-asf-h5",
  "calibrated": true,
  "kind": "glacier",
  "eventDate": "2026-08-15",
  "track": 72,
  "baseline": {
    "date": "2026-07-13",
    "hhDb": -5.9
  },
  "event": {
    "date": "2026-12-04",
    "hhDb": -8.4
  },
  "thresholdDefault": 80,
  "estimateDays": 33,
  "points": [
    {
      "day": 3,
      "month": 0.1,
      "pct": 60,
      "projected": false
    },
    {
      "day": 15,
      "month": 0.49,
      "pct": 60,
      "projected": false
    },
    {
      "day": 27,
      "month": 0.89,
      "pct": 60,
      "projected": false
    },
    {
      "day": 39,
      "month": 1.28,
      "pct": 100,
      "projected": false
    },
    {
      "day": 51,
      "month": 1.68,
      "pct": 100,
      "projected": false
    },
    {
      "day": 63,
      "month": 2.07,
      "pct": 100,
      "projected": false
    },
    {
      "day": 75,
      "month": 2.46,
      "pct": 100,
      "projected": false
    },
    {
      "day": 87,
      "month": 2.86,
      "pct": 100,
      "projected": false
    },
    {
      "day": 111,
      "month": 3.65,
      "pct": 100,
      "projected": false
    }
  ],
  "passes": [
    {
      "date": "2026-07-01",
      "vv": -7.5,
      "vh": -13.8
    },
    {
      "date": "2026-07-13",
      "vv": -5.9,
      "vh": -12.1
    },
    {
      "date": "2026-08-18",
      "vv": -6.9,
      "vh": -13.7
    },
    {
      "date": "2026-08-30",
      "vv": -7.1,
      "vh": -13.9
    },
    {
      "date": "2026-09-11",
      "vv": -7.3,
      "vh": -13.9
    },
    {
      "date": "2026-09-23",
      "vv": 1.9,
      "vh": -5.1
    },
    {
      "date": "2026-10-05",
      "vv": -7.5,
      "vh": -14.1
    },
    {
      "date": "2026-10-17",
      "vv": -7.2,
      "vh": -13.8
    },
    {
      "date": "2026-10-29",
      "vv": -8.0,
      "vh": -14.1
    },
    {
      "date": "2026-11-10",
      "vv": -8.2,
      "vh": -14.3
    },
    {
      "date": "2026-12-04",
      "vv": -8.4,
      "vh": -14.6
    }
  ],
  "series": [
    {
      "date": "2026-07-01",
      "vv": -7.5,
      "vh": -13.8,
      "change": 0.13
    },
    {
      "date": "2026-07-13",
      "vv": -5.9,
      "vh": -12.1,
      "change": 0.0
    },
    {
      "date": "2026-08-18",
      "vv": -6.9,
      "vh": -13.7,
      "change": 0.08
    },
    {
      "date": "2026-08-30",
      "vv": -7.1,
      "vh": -13.9,
      "change": 0.1
    },
    {
      "date": "2026-09-11",
      "vv": -7.3,
      "vh": -13.9,
      "change": 0.12
    },
    {
      "date": "2026-09-23",
      "vv": 1.9,
      "vh": -5.1,
      "change": 0.65
    },
    {
      "date": "2026-10-05",
      "vv": -7.5,
      "vh": -14.1,
      "change": 0.13
    },
    {
      "date": "2026-10-17",
      "vv": -7.2,
      "vh": -13.8,
      "change": 0.11
    },
    {
      "date": "2026-10-29",
      "vv": -8.0,
      "vh": -14.1,
      "change": 0.17
    },
    {
      "date": "2026-11-10",
      "vv": -8.2,
      "vh": -14.3,
      "change": 0.19
    },
    {
      "date": "2026-12-04",
      "vv": -8.4,
      "vh": -14.6,
      "change": 0.21
    }
  ],
  "measurements": {
    "vv": {
      "before": -5.9,
      "after": -6.9
    },
    "vh": {
      "before": -12.1,
      "after": -13.7
    },
    "crossPol": {
      "before": -6.2,
      "after": -6.8
    },
    "dateBefore": "2026-07-13",
    "dateAfter": "2026-08-18",
    "source": "nisar-gcov-asf-h5",
    "bands": "HH/HV",
    "unit": "gamma0_power_db",
    "calibration": "10\u00b7log10(gamma-0 power), calibrated NISAR GCOV",
    "calibrated": true,
    "validPct": 100.0
  },
  "pulse": [
    0.13,
    0.043,
    0.027,
    0.08,
    0.093,
    0.107,
    0.12,
    0.473,
    0.477,
    0.13,
    0.117,
    0.13,
    0.17,
    0.183,
    0.197,
    0.21
  ],
  "stablePulse": [
    0.13,
    0.095,
    0.061,
    0.026,
    0.005,
    0.027,
    0.048,
    0.069,
    0.083,
    0.088,
    0.093,
    0.099,
    0.104,
    0.109,
    0.115,
    0.12
  ],
  "note": {
    "en": "Recovery measured from the calibrated NISAR L-band time series (HH gamma-0, 11 passes on track 72) over the 2.5 km study window. The HH backscatter fell to -8.4 dB on 2026-12-04 (pre-event baseline -5.9 dB on 2026-07-13); the curve is the share of that drop that has returned to baseline (cumulative, so later seasonal drift is not counted as re-flooding).",
    "ar": "\u0627\u0644\u062a\u0639\u0627\u0641\u064a \u0645\u0642\u0627\u0633 \u0645\u0646 \u0633\u0644\u0633\u0644\u0629 NISAR \u0627\u0644\u0632\u0645\u0646\u064a\u0629 \u0644\u0645\u0648\u062c\u0629 L (HH\u060c \u063a\u0627\u0645\u0627-0\u060c 11 \u0645\u0631\u0648\u0631\u0627\u064b \u0639\u0644\u0649 \u0627\u0644\u0645\u0633\u0627\u0631 72) \u0641\u0648\u0642 \u0646\u0627\u0641\u0630\u0629 2.5 \u0643\u0645. \u0647\u0628\u0637\u062a \u0627\u0644\u0627\u0633\u062a\u0637\u0627\u0639\u0629 HH \u0625\u0644\u0649 -8.4 \u062f\u064a\u0633\u064a\u0628\u0644 \u0641\u064a 2026-12-04 (\u062e\u0637 \u0627\u0644\u0623\u0633\u0627\u0633 \u0642\u0628\u0644 \u0627\u0644\u062d\u062f\u062b -5.9 \u062f\u064a\u0633\u064a\u0628\u0644 \u0641\u064a 2026-07-13)\u061b \u0648\u0627\u0644\u0645\u0646\u062d\u0646\u0649 \u0647\u0648 \u0646\u0633\u0628\u0629 \u0630\u0644\u0643 \u0627\u0644\u0627\u0646\u062e\u0641\u0627\u0636 \u0627\u0644\u062a\u064a \u0639\u0627\u062f\u062a \u0625\u0644\u0649 \u062e\u0637 \u0627\u0644\u0623\u0633\u0627\u0633 (\u062a\u0631\u0627\u0643\u0645\u064a\u060c \u0641\u0644\u0627 \u064a\u064f\u062d\u0633\u0628 \u0627\u0644\u0627\u0646\u062c\u0631\u0627\u0641 \u0627\u0644\u0645\u0648\u0633\u0645\u064a \u0627\u0644\u0644\u0627\u062d\u0642 \u0641\u064a\u0636\u0627\u0646\u0627\u064b \u062c\u062f\u064a\u062f\u0627\u064b)."
  },
  "model": {
    "name": "logistic",
    "params": [
      104.7391,
      1.3596,
      0.1202
    ],
    "aic": 44.46,
    "bic": 45.05,
    "r2": 0.798,
    "sigma": 10.374,
    "recoveryMonth": 0.98,
    "recoveryDay": 30,
    "ci95Days": 24,
    "target": 80
  },
  "validation": {
    "modelRmsePct": 8.5,
    "nPasses": 11,
    "hhHvR": 0.996
  }
};
