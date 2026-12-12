/**
 * Real NISAR L-band (GCOV HH gamma-0) recovery series for mexico.
 *
 * Generated from calibrated ASF DAAC GCOV granules. Every dB value is measured;
 * the `model` block is a parametric fit (AIC-selected) of those measured points.
 * Do not edit by hand.
 */
export const mexicoRecovery = {
  "site": "mexico",
  "computedAt": "2026-12-12",
  "source": "nisar-gcov-asf-h5",
  "calibrated": true,
  "kind": "subsidence",
  "eventDate": "2026-01-17",
  "track": 113,
  "baseline": {
    "date": "2026-01-17",
    "hhDb": -0.5
  },
  "event": {
    "date": "2026-02-10",
    "hhDb": -0.6
  },
  "thresholdDefault": 80,
  "estimateDays": 0,
  "points": [
    {
      "day": 12,
      "month": 0.39,
      "pct": 100,
      "projected": false
    },
    {
      "day": 24,
      "month": 0.79,
      "pct": 100,
      "projected": false
    },
    {
      "day": 36,
      "month": 1.18,
      "pct": 100,
      "projected": false
    },
    {
      "day": 48,
      "month": 1.58,
      "pct": 100,
      "projected": false
    },
    {
      "day": 60,
      "month": 1.97,
      "pct": 100,
      "projected": false
    },
    {
      "day": 72,
      "month": 2.37,
      "pct": 100,
      "projected": false
    },
    {
      "day": 84,
      "month": 2.76,
      "pct": 100,
      "projected": false
    },
    {
      "day": 96,
      "month": 3.15,
      "pct": 100,
      "projected": false
    },
    {
      "day": 324,
      "month": 10.64,
      "pct": 100,
      "projected": false
    }
  ],
  "passes": [
    {
      "date": "2026-01-05",
      "vv": -0.7,
      "vh": -10.1
    },
    {
      "date": "2026-01-17",
      "vv": -0.5,
      "vh": -7.9
    },
    {
      "date": "2026-01-29",
      "vv": -0.5,
      "vh": -10.8
    },
    {
      "date": "2026-02-10",
      "vv": -0.6,
      "vh": -11.6
    },
    {
      "date": "2026-02-22",
      "vv": -0.6,
      "vh": -11.4
    },
    {
      "date": "2026-03-06",
      "vv": -0.3,
      "vh": -11.4
    },
    {
      "date": "2026-03-18",
      "vv": 0.6,
      "vh": -10.9
    },
    {
      "date": "2026-03-30",
      "vv": -0.5,
      "vh": -11.2
    },
    {
      "date": "2026-04-11",
      "vv": -0.1,
      "vh": -10.4
    },
    {
      "date": "2026-04-23",
      "vv": -0.4,
      "vh": -11.3
    },
    {
      "date": "2026-12-07",
      "vv": -0.5,
      "vh": -11.5
    }
  ],
  "series": [
    {
      "date": "2026-01-05",
      "vv": -0.7,
      "vh": -10.1,
      "change": 0.02
    },
    {
      "date": "2026-01-17",
      "vv": -0.5,
      "vh": -7.9,
      "change": 0.0
    },
    {
      "date": "2026-01-29",
      "vv": -0.5,
      "vh": -10.8,
      "change": 0.0
    },
    {
      "date": "2026-02-10",
      "vv": -0.6,
      "vh": -11.6,
      "change": 0.01
    },
    {
      "date": "2026-02-22",
      "vv": -0.6,
      "vh": -11.4,
      "change": 0.01
    },
    {
      "date": "2026-03-06",
      "vv": -0.3,
      "vh": -11.4,
      "change": 0.02
    },
    {
      "date": "2026-03-18",
      "vv": 0.6,
      "vh": -10.9,
      "change": 0.09
    },
    {
      "date": "2026-03-30",
      "vv": -0.5,
      "vh": -11.2,
      "change": 0.0
    },
    {
      "date": "2026-04-11",
      "vv": -0.1,
      "vh": -10.4,
      "change": 0.03
    },
    {
      "date": "2026-04-23",
      "vv": -0.4,
      "vh": -11.3,
      "change": 0.01
    },
    {
      "date": "2026-12-07",
      "vv": -0.5,
      "vh": -11.5,
      "change": 0.0
    }
  ],
  "measurements": {
    "vv": {
      "before": -0.5,
      "after": -0.5
    },
    "vh": {
      "before": -7.9,
      "after": -10.8
    },
    "crossPol": {
      "before": -7.4,
      "after": -10.3
    },
    "dateBefore": "2026-01-17",
    "dateAfter": "2026-01-29",
    "source": "nisar-gcov-asf-h5",
    "bands": "HH/HV",
    "unit": "gamma0_power_db",
    "calibration": "10\u00b7log10(gamma-0 power), calibrated NISAR GCOV",
    "calibrated": true,
    "validPct": 100.0
  },
  "pulse": [
    0.02,
    0.007,
    0.0,
    0.0,
    0.007,
    0.01,
    0.01,
    0.017,
    0.043,
    0.09,
    0.03,
    0.01,
    0.03,
    0.017,
    0.007,
    0.0
  ],
  "stablePulse": [
    0.02,
    0.015,
    0.009,
    0.004,
    0.0,
    0.0,
    0.0,
    0.0,
    0.001,
    0.004,
    0.007,
    0.009,
    0.01,
    0.01,
    0.01,
    0.01
  ],
  "note": {
    "en": "Recovery measured from the calibrated NISAR L-band time series (HH gamma-0, 11 passes on track 113) over the 2.5 km study window. The HH backscatter fell to -0.6 dB on 2026-02-10 (pre-event baseline -0.5 dB on 2026-01-17); the curve is the share of that drop that has returned to baseline (cumulative, so later seasonal drift is not counted as re-flooding).",
    "ar": "\u0627\u0644\u062a\u0639\u0627\u0641\u064a \u0645\u0642\u0627\u0633 \u0645\u0646 \u0633\u0644\u0633\u0644\u0629 NISAR \u0627\u0644\u0632\u0645\u0646\u064a\u0629 \u0644\u0645\u0648\u062c\u0629 L (HH\u060c \u063a\u0627\u0645\u0627-0\u060c 11 \u0645\u0631\u0648\u0631\u0627\u064b \u0639\u0644\u0649 \u0627\u0644\u0645\u0633\u0627\u0631 113) \u0641\u0648\u0642 \u0646\u0627\u0641\u0630\u0629 2.5 \u0643\u0645. \u0647\u0628\u0637\u062a \u0627\u0644\u0627\u0633\u062a\u0637\u0627\u0639\u0629 HH \u0625\u0644\u0649 -0.6 \u062f\u064a\u0633\u064a\u0628\u0644 \u0641\u064a 2026-02-10 (\u062e\u0637 \u0627\u0644\u0623\u0633\u0627\u0633 \u0642\u0628\u0644 \u0627\u0644\u062d\u062f\u062b -0.5 \u062f\u064a\u0633\u064a\u0628\u0644 \u0641\u064a 2026-01-17)\u061b \u0648\u0627\u0644\u0645\u0646\u062d\u0646\u0649 \u0647\u0648 \u0646\u0633\u0628\u0629 \u0630\u0644\u0643 \u0627\u0644\u0627\u0646\u062e\u0641\u0627\u0636 \u0627\u0644\u062a\u064a \u0639\u0627\u062f\u062a \u0625\u0644\u0649 \u062e\u0637 \u0627\u0644\u0623\u0633\u0627\u0633 (\u062a\u0631\u0627\u0643\u0645\u064a\u060c \u0641\u0644\u0627 \u064a\u064f\u062d\u0633\u0628 \u0627\u0644\u0627\u0646\u062c\u0631\u0627\u0641 \u0627\u0644\u0645\u0648\u0633\u0645\u064a \u0627\u0644\u0644\u0627\u062d\u0642 \u0641\u064a\u0636\u0627\u0646\u0627\u064b \u062c\u062f\u064a\u062f\u0627\u064b)."
  },
  "model": {
    "name": "gompertz",
    "params": [
      100.0123,
      3.0,
      -2.0
    ],
    "aic": -61.18,
    "bic": -60.59,
    "r2": 0.0,
    "sigma": 0.029,
    "recoveryMonth": 0.0,
    "recoveryDay": 0,
    "ci95Days": 2,
    "target": 80
  },
  "validation": {
    "modelRmsePct": 0.0,
    "nPasses": 11,
    "hhHvR": -0.041
  }
};
