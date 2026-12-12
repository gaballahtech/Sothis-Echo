/**
 * Real NISAR L-band (GCOV HH gamma-0) recovery series for cantzama.
 *
 * Generated from calibrated ASF DAAC GCOV granules. Every dB value is measured;
 * the `model` block is a parametric fit (AIC-selected) of those measured points.
 * Do not edit by hand.
 */
export const cantzamaRecovery = {
  "site": "cantzama",
  "computedAt": "2026-12-12",
  "source": "nisar-gcov-asf-h5",
  "calibrated": true,
  "kind": "landslide",
  "eventDate": "2026-07-04",
  "track": 11,
  "baseline": {
    "date": "2026-06-26",
    "hhDb": -5.5
  },
  "event": {
    "date": "2026-09-06",
    "hhDb": -7.2
  },
  "thresholdDefault": 80,
  "estimateDays": 0,
  "points": [
    {
      "day": 4,
      "month": 0.13,
      "pct": 100,
      "projected": false
    },
    {
      "day": 16,
      "month": 0.53,
      "pct": 100,
      "projected": false
    },
    {
      "day": 40,
      "month": 1.31,
      "pct": 100,
      "projected": false
    },
    {
      "day": 52,
      "month": 1.71,
      "pct": 100,
      "projected": false
    },
    {
      "day": 64,
      "month": 2.1,
      "pct": 100,
      "projected": false
    },
    {
      "day": 76,
      "month": 2.5,
      "pct": 100,
      "projected": false
    },
    {
      "day": 88,
      "month": 2.89,
      "pct": 100,
      "projected": false
    },
    {
      "day": 100,
      "month": 3.29,
      "pct": 100,
      "projected": false
    },
    {
      "day": 148,
      "month": 4.86,
      "pct": 100,
      "projected": false
    }
  ],
  "passes": [
    {
      "date": "2026-01-09",
      "vv": -6.6,
      "vh": -11.9
    },
    {
      "date": "2026-06-26",
      "vv": -5.5,
      "vh": -9.8
    },
    {
      "date": "2026-07-08",
      "vv": -5.4,
      "vh": -9.7
    },
    {
      "date": "2026-07-20",
      "vv": -6.2,
      "vh": -10.5
    },
    {
      "date": "2026-08-13",
      "vv": -5.6,
      "vh": -9.9
    },
    {
      "date": "2026-08-25",
      "vv": -5.1,
      "vh": -9.4
    },
    {
      "date": "2026-09-06",
      "vv": -7.2,
      "vh": -11.6
    },
    {
      "date": "2026-09-18",
      "vv": -5.1,
      "vh": -9.4
    },
    {
      "date": "2026-09-30",
      "vv": -6.0,
      "vh": -10.3
    },
    {
      "date": "2026-10-12",
      "vv": -6.0,
      "vh": -10.4
    },
    {
      "date": "2026-11-29",
      "vv": -6.2,
      "vh": -10.1
    }
  ],
  "series": [
    {
      "date": "2026-01-09",
      "vv": -6.6,
      "vh": -11.9,
      "change": 0.09
    },
    {
      "date": "2026-06-26",
      "vv": -5.5,
      "vh": -9.8,
      "change": 0.0
    },
    {
      "date": "2026-07-08",
      "vv": -5.4,
      "vh": -9.7,
      "change": 0.01
    },
    {
      "date": "2026-07-20",
      "vv": -6.2,
      "vh": -10.5,
      "change": 0.06
    },
    {
      "date": "2026-08-13",
      "vv": -5.6,
      "vh": -9.9,
      "change": 0.01
    },
    {
      "date": "2026-08-25",
      "vv": -5.1,
      "vh": -9.4,
      "change": 0.03
    },
    {
      "date": "2026-09-06",
      "vv": -7.2,
      "vh": -11.6,
      "change": 0.14
    },
    {
      "date": "2026-09-18",
      "vv": -5.1,
      "vh": -9.4,
      "change": 0.03
    },
    {
      "date": "2026-09-30",
      "vv": -6.0,
      "vh": -10.3,
      "change": 0.04
    },
    {
      "date": "2026-10-12",
      "vv": -6.0,
      "vh": -10.4,
      "change": 0.04
    },
    {
      "date": "2026-11-29",
      "vv": -6.2,
      "vh": -10.1,
      "change": 0.06
    }
  ],
  "measurements": {
    "vv": {
      "before": -5.5,
      "after": -5.4
    },
    "vh": {
      "before": -9.8,
      "after": -9.7
    },
    "crossPol": {
      "before": -4.3,
      "after": -4.3
    },
    "dateBefore": "2026-06-26",
    "dateAfter": "2026-07-08",
    "source": "nisar-gcov-asf-h5",
    "bands": "HH/HV",
    "unit": "gamma0_power_db",
    "calibration": "10\u00b7log10(gamma-0 power), calibrated NISAR GCOV",
    "calibrated": true,
    "validPct": 100.0
  },
  "pulse": [
    0.09,
    0.03,
    0.003,
    0.01,
    0.043,
    0.043,
    0.01,
    0.023,
    0.067,
    0.14,
    0.067,
    0.033,
    0.04,
    0.04,
    0.047,
    0.06
  ],
  "stablePulse": [
    0.09,
    0.066,
    0.042,
    0.018,
    0.001,
    0.003,
    0.006,
    0.009,
    0.017,
    0.03,
    0.043,
    0.057,
    0.05,
    0.037,
    0.023,
    0.01
  ],
  "note": {
    "en": "Recovery measured from the calibrated NISAR L-band time series (HH gamma-0, 11 passes on track 11) over the 2.5 km study window. The HH backscatter fell to -7.2 dB on 2026-09-06 (pre-event baseline -5.5 dB on 2026-06-26); the curve is the share of that drop that has returned to baseline (cumulative, so later seasonal drift is not counted as re-flooding).",
    "ar": "\u0627\u0644\u062a\u0639\u0627\u0641\u064a \u0645\u0642\u0627\u0633 \u0645\u0646 \u0633\u0644\u0633\u0644\u0629 NISAR \u0627\u0644\u0632\u0645\u0646\u064a\u0629 \u0644\u0645\u0648\u062c\u0629 L (HH\u060c \u063a\u0627\u0645\u0627-0\u060c 11 \u0645\u0631\u0648\u0631\u0627\u064b \u0639\u0644\u0649 \u0627\u0644\u0645\u0633\u0627\u0631 11) \u0641\u0648\u0642 \u0646\u0627\u0641\u0630\u0629 2.5 \u0643\u0645. \u0647\u0628\u0637\u062a \u0627\u0644\u0627\u0633\u062a\u0637\u0627\u0639\u0629 HH \u0625\u0644\u0649 -7.2 \u062f\u064a\u0633\u064a\u0628\u0644 \u0641\u064a 2026-09-06 (\u062e\u0637 \u0627\u0644\u0623\u0633\u0627\u0633 \u0642\u0628\u0644 \u0627\u0644\u062d\u062f\u062b -5.5 \u062f\u064a\u0633\u064a\u0628\u0644 \u0641\u064a 2026-06-26)\u061b \u0648\u0627\u0644\u0645\u0646\u062d\u0646\u0649 \u0647\u0648 \u0646\u0633\u0628\u0629 \u0630\u0644\u0643 \u0627\u0644\u0627\u0646\u062e\u0641\u0627\u0636 \u0627\u0644\u062a\u064a \u0639\u0627\u062f\u062a \u0625\u0644\u0649 \u062e\u0637 \u0627\u0644\u0623\u0633\u0627\u0633 (\u062a\u0631\u0627\u0643\u0645\u064a\u060c \u0641\u0644\u0627 \u064a\u064f\u062d\u0633\u0628 \u0627\u0644\u0627\u0646\u062c\u0631\u0627\u0641 \u0627\u0644\u0645\u0648\u0633\u0645\u064a \u0627\u0644\u0644\u0627\u062d\u0642 \u0641\u064a\u0636\u0627\u0646\u0627\u064b \u062c\u062f\u064a\u062f\u0627\u064b)."
  },
  "model": {
    "name": "gompertz",
    "params": [
      100.025,
      3.0,
      -2.0
    ],
    "aic": -46.95,
    "bic": -46.36,
    "r2": 0.0,
    "sigma": 0.065,
    "recoveryMonth": 0.0,
    "recoveryDay": 0,
    "ci95Days": 5,
    "target": 80
  },
  "validation": {
    "modelRmsePct": 0.1,
    "nPasses": 11,
    "hhHvR": 0.923
  }
};
