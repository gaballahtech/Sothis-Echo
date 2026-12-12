/**
 * Real NISAR L-band (GCOV HH gamma-0) recovery series for kilauea.
 *
 * Generated from calibrated ASF DAAC GCOV granules. Every dB value is measured;
 * the `model` block is a parametric fit (AIC-selected) of those measured points.
 * Do not edit by hand.
 */
export const kilaueaRecovery = {
  "site": "kilauea",
  "computedAt": "2026-12-12",
  "source": "nisar-gcov-asf-h5",
  "calibrated": true,
  "kind": "volcano",
  "eventDate": "2026-01-15",
  "track": 151,
  "baseline": {
    "date": "2026-01-07",
    "hhDb": -8.8
  },
  "event": {
    "date": "2026-01-19",
    "hhDb": -9.9
  },
  "thresholdDefault": 80,
  "estimateDays": 28,
  "points": [
    {
      "day": 4,
      "month": 0.13,
      "pct": 0,
      "projected": false
    },
    {
      "day": 16,
      "month": 0.53,
      "pct": 18,
      "projected": false
    },
    {
      "day": 28,
      "month": 0.92,
      "pct": 82,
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
      "day": 100,
      "month": 3.29,
      "pct": 100,
      "projected": false
    },
    {
      "day": 112,
      "month": 3.68,
      "pct": 100,
      "projected": false
    },
    {
      "day": 328,
      "month": 10.78,
      "pct": 100,
      "projected": false
    }
  ],
  "passes": [
    {
      "date": "2026-01-07",
      "vv": -8.8,
      "vh": -16.7
    },
    {
      "date": "2026-01-19",
      "vv": -9.9,
      "vh": -18.0
    },
    {
      "date": "2026-01-31",
      "vv": -9.7,
      "vh": -17.1
    },
    {
      "date": "2026-02-12",
      "vv": -9.0,
      "vh": -16.3
    },
    {
      "date": "2026-02-24",
      "vv": -8.6,
      "vh": -15.8
    },
    {
      "date": "2026-03-08",
      "vv": -9.4,
      "vh": -16.9
    },
    {
      "date": "2026-03-20",
      "vv": -8.8,
      "vh": -16.0
    },
    {
      "date": "2026-04-25",
      "vv": -9.6,
      "vh": -17.1
    },
    {
      "date": "2026-05-07",
      "vv": -9.6,
      "vh": -17.1
    },
    {
      "date": "2026-12-09",
      "vv": -8.5,
      "vh": -15.4
    }
  ],
  "series": [
    {
      "date": "2026-01-07",
      "vv": -8.8,
      "vh": -16.7,
      "change": 0.0
    },
    {
      "date": "2026-01-19",
      "vv": -9.9,
      "vh": -18.0,
      "change": 0.09
    },
    {
      "date": "2026-01-31",
      "vv": -9.7,
      "vh": -17.1,
      "change": 0.07
    },
    {
      "date": "2026-02-12",
      "vv": -9.0,
      "vh": -16.3,
      "change": 0.02
    },
    {
      "date": "2026-02-24",
      "vv": -8.6,
      "vh": -15.8,
      "change": 0.02
    },
    {
      "date": "2026-03-08",
      "vv": -9.4,
      "vh": -16.9,
      "change": 0.05
    },
    {
      "date": "2026-03-20",
      "vv": -8.8,
      "vh": -16.0,
      "change": 0.0
    },
    {
      "date": "2026-04-25",
      "vv": -9.6,
      "vh": -17.1,
      "change": 0.07
    },
    {
      "date": "2026-05-07",
      "vv": -9.6,
      "vh": -17.1,
      "change": 0.07
    },
    {
      "date": "2026-12-09",
      "vv": -8.5,
      "vh": -15.4,
      "change": 0.03
    }
  ],
  "measurements": {
    "vv": {
      "before": -8.8,
      "after": -9.9
    },
    "vh": {
      "before": -16.7,
      "after": -18.0
    },
    "crossPol": {
      "before": -7.9,
      "after": -8.1
    },
    "dateBefore": "2026-01-07",
    "dateAfter": "2026-01-19",
    "source": "nisar-gcov-asf-h5",
    "bands": "HH/HV",
    "unit": "gamma0_power_db",
    "calibration": "10\u00b7log10(gamma-0 power), calibrated NISAR GCOV",
    "calibrated": true,
    "validPct": 100.0
  },
  "pulse": [
    0.0,
    0.054,
    0.086,
    0.074,
    0.05,
    0.02,
    0.02,
    0.026,
    0.044,
    0.03,
    0.0,
    0.042,
    0.07,
    0.07,
    0.054,
    0.03
  ],
  "stablePulse": [
    0.0,
    0.024,
    0.048,
    0.072,
    0.089,
    0.083,
    0.078,
    0.073,
    0.063,
    0.05,
    0.037,
    0.023,
    0.02,
    0.02,
    0.02,
    0.02
  ],
  "note": {
    "en": "Recovery measured from the calibrated NISAR L-band time series (HH gamma-0, 10 passes on track 151) over the 2.5 km study window. The HH backscatter fell to -9.9 dB on 2026-01-19 (pre-event baseline -8.8 dB on 2026-01-07); the curve is the share of that drop that has returned to baseline (cumulative, so later seasonal drift is not counted as re-flooding).",
    "ar": "\u0627\u0644\u062a\u0639\u0627\u0641\u064a \u0645\u0642\u0627\u0633 \u0645\u0646 \u0633\u0644\u0633\u0644\u0629 NISAR \u0627\u0644\u0632\u0645\u0646\u064a\u0629 \u0644\u0645\u0648\u062c\u0629 L (HH\u060c \u063a\u0627\u0645\u0627-0\u060c 10 \u0645\u0631\u0648\u0631\u0627\u064b \u0639\u0644\u0649 \u0627\u0644\u0645\u0633\u0627\u0631 151) \u0641\u0648\u0642 \u0646\u0627\u0641\u0630\u0629 2.5 \u0643\u0645. \u0647\u0628\u0637\u062a \u0627\u0644\u0627\u0633\u062a\u0637\u0627\u0639\u0629 HH \u0625\u0644\u0649 -9.9 \u062f\u064a\u0633\u064a\u0628\u0644 \u0641\u064a 2026-01-19 (\u062e\u0637 \u0627\u0644\u0623\u0633\u0627\u0633 \u0642\u0628\u0644 \u0627\u0644\u062d\u062f\u062b -8.8 \u062f\u064a\u0633\u064a\u0628\u0644 \u0641\u064a 2026-01-07)\u061b \u0648\u0627\u0644\u0645\u0646\u062d\u0646\u0649 \u0647\u0648 \u0646\u0633\u0628\u0629 \u0630\u0644\u0643 \u0627\u0644\u0627\u0646\u062e\u0641\u0627\u0636 \u0627\u0644\u062a\u064a \u0639\u0627\u062f\u062a \u0625\u0644\u0649 \u062e\u0637 \u0627\u0644\u0623\u0633\u0627\u0633 (\u062a\u0631\u0627\u0643\u0645\u064a\u060c \u0641\u0644\u0627 \u064a\u064f\u062d\u0633\u0628 \u0627\u0644\u0627\u0646\u062c\u0631\u0627\u0641 \u0627\u0644\u0645\u0648\u0633\u0645\u064a \u0627\u0644\u0644\u0627\u062d\u0642 \u0641\u064a\u0636\u0627\u0646\u0627\u064b \u062c\u062f\u064a\u062f\u0627\u064b)."
  },
  "model": {
    "name": "gompertz",
    "params": [
      103.4781,
      3.0,
      0.6083
    ],
    "aic": 39.84,
    "bic": 40.44,
    "r2": 0.969,
    "sigma": 8.029,
    "recoveryMonth": 1.06,
    "recoveryDay": 32,
    "ci95Days": 8,
    "target": 80
  },
  "validation": {
    "modelRmsePct": 6.6,
    "nPasses": 10,
    "hhHvR": 0.934
  }
};
