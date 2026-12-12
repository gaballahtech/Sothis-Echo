/**
 * Real NISAR L-band (GCOV HH gamma-0) recovery series for limpopo.
 *
 * Generated from calibrated ASF DAAC GCOV granules. Every dB value is measured;
 * the `model` block is a parametric fit (AIC-selected) of those measured points.
 * Do not edit by hand.
 */
export const limpopoRecovery = {
  "site": "limpopo",
  "computedAt": "2026-12-12",
  "source": "nisar-gcov-asf-h5",
  "calibrated": true,
  "kind": "wetland",
  "eventDate": "2026-01-19",
  "track": 42,
  "baseline": {
    "date": "2026-01-12",
    "hhDb": -7.6
  },
  "event": {
    "date": "2026-12-02",
    "hhDb": -11.2
  },
  "thresholdDefault": 80,
  "estimateDays": null,
  "points": [
    {
      "day": 5,
      "month": 0.16,
      "pct": 75,
      "projected": false
    },
    {
      "day": 17,
      "month": 0.56,
      "pct": 75,
      "projected": false
    },
    {
      "day": 29,
      "month": 0.95,
      "pct": 75,
      "projected": false
    },
    {
      "day": 41,
      "month": 1.35,
      "pct": 75,
      "projected": false
    },
    {
      "day": 53,
      "month": 1.74,
      "pct": 75,
      "projected": false
    },
    {
      "day": 65,
      "month": 2.14,
      "pct": 75,
      "projected": false
    },
    {
      "day": 77,
      "month": 2.53,
      "pct": 75,
      "projected": false
    },
    {
      "day": 89,
      "month": 2.92,
      "pct": 75,
      "projected": false
    },
    {
      "day": 317,
      "month": 10.41,
      "pct": 75,
      "projected": false
    }
  ],
  "passes": [
    {
      "date": "2026-01-12",
      "vv": -7.6,
      "vh": -14.6
    },
    {
      "date": "2026-01-24",
      "vv": -8.5,
      "vh": -15.9
    },
    {
      "date": "2026-02-05",
      "vv": -10.3,
      "vh": -16.8
    },
    {
      "date": "2026-02-17",
      "vv": -10.0,
      "vh": -16.7
    },
    {
      "date": "2026-03-01",
      "vv": -10.9,
      "vh": -17.1
    },
    {
      "date": "2026-03-13",
      "vv": -8.6,
      "vh": -15.1
    },
    {
      "date": "2026-03-25",
      "vv": -9.6,
      "vh": -16.1
    },
    {
      "date": "2026-04-06",
      "vv": -10.1,
      "vh": -16.3
    },
    {
      "date": "2026-04-18",
      "vv": -8.9,
      "vh": -15.6
    },
    {
      "date": "2026-12-02",
      "vv": -11.2,
      "vh": -17.0
    }
  ],
  "series": [
    {
      "date": "2026-01-12",
      "vv": -7.6,
      "vh": -14.6,
      "change": 0.0
    },
    {
      "date": "2026-01-24",
      "vv": -8.5,
      "vh": -15.9,
      "change": 0.08
    },
    {
      "date": "2026-02-05",
      "vv": -10.3,
      "vh": -16.8,
      "change": 0.23
    },
    {
      "date": "2026-02-17",
      "vv": -10.0,
      "vh": -16.7,
      "change": 0.2
    },
    {
      "date": "2026-03-01",
      "vv": -10.9,
      "vh": -17.1,
      "change": 0.28
    },
    {
      "date": "2026-03-13",
      "vv": -8.6,
      "vh": -15.1,
      "change": 0.08
    },
    {
      "date": "2026-03-25",
      "vv": -9.6,
      "vh": -16.1,
      "change": 0.17
    },
    {
      "date": "2026-04-06",
      "vv": -10.1,
      "vh": -16.3,
      "change": 0.21
    },
    {
      "date": "2026-04-18",
      "vv": -8.9,
      "vh": -15.6,
      "change": 0.11
    },
    {
      "date": "2026-12-02",
      "vv": -11.2,
      "vh": -17.0,
      "change": 0.3
    }
  ],
  "measurements": {
    "vv": {
      "before": -7.6,
      "after": -8.5
    },
    "vh": {
      "before": -14.6,
      "after": -15.9
    },
    "crossPol": {
      "before": -7.0,
      "after": -7.4
    },
    "dateBefore": "2026-01-12",
    "dateAfter": "2026-01-24",
    "source": "nisar-gcov-asf-h5",
    "bands": "HH/HV",
    "unit": "gamma0_power_db",
    "calibration": "10\u00b7log10(gamma-0 power), calibrated NISAR GCOV",
    "calibrated": true,
    "validPct": 100.0
  },
  "pulse": [
    0.0,
    0.048,
    0.11,
    0.2,
    0.218,
    0.2,
    0.248,
    0.24,
    0.12,
    0.116,
    0.17,
    0.194,
    0.19,
    0.13,
    0.186,
    0.3
  ],
  "stablePulse": [
    0.0,
    0.021,
    0.043,
    0.064,
    0.09,
    0.13,
    0.17,
    0.21,
    0.226,
    0.218,
    0.21,
    0.202,
    0.216,
    0.237,
    0.259,
    0.28
  ],
  "note": {
    "en": "Recovery measured from the calibrated NISAR L-band time series (HH gamma-0, 10 passes on track 42) over the 2.5 km study window. The HH backscatter fell to -11.2 dB on 2026-12-02 (pre-event baseline -7.6 dB on 2026-01-12); the curve is the share of that drop that has returned to baseline (cumulative, so later seasonal drift is not counted as re-flooding).",
    "ar": "\u0627\u0644\u062a\u0639\u0627\u0641\u064a \u0645\u0642\u0627\u0633 \u0645\u0646 \u0633\u0644\u0633\u0644\u0629 NISAR \u0627\u0644\u0632\u0645\u0646\u064a\u0629 \u0644\u0645\u0648\u062c\u0629 L (HH\u060c \u063a\u0627\u0645\u0627-0\u060c 10 \u0645\u0631\u0648\u0631\u0627\u064b \u0639\u0644\u0649 \u0627\u0644\u0645\u0633\u0627\u0631 42) \u0641\u0648\u0642 \u0646\u0627\u0641\u0630\u0629 2.5 \u0643\u0645. \u0647\u0628\u0637\u062a \u0627\u0644\u0627\u0633\u062a\u0637\u0627\u0639\u0629 HH \u0625\u0644\u0649 -11.2 \u062f\u064a\u0633\u064a\u0628\u0644 \u0641\u064a 2026-12-02 (\u062e\u0637 \u0627\u0644\u0623\u0633\u0627\u0633 \u0642\u0628\u0644 \u0627\u0644\u062d\u062f\u062b -7.6 \u062f\u064a\u0633\u064a\u0628\u0644 \u0641\u064a 2026-01-12)\u061b \u0648\u0627\u0644\u0645\u0646\u062d\u0646\u0649 \u0647\u0648 \u0646\u0633\u0628\u0629 \u0630\u0644\u0643 \u0627\u0644\u0627\u0646\u062e\u0641\u0627\u0636 \u0627\u0644\u062a\u064a \u0639\u0627\u062f\u062a \u0625\u0644\u0649 \u062e\u0637 \u0627\u0644\u0623\u0633\u0627\u0633 (\u062a\u0631\u0627\u0643\u0645\u064a\u060c \u0641\u0644\u0627 \u064a\u064f\u062d\u0633\u0628 \u0627\u0644\u0627\u0646\u062c\u0631\u0627\u0641 \u0627\u0644\u0645\u0648\u0633\u0645\u064a \u0627\u0644\u0644\u0627\u062d\u0642 \u0641\u064a\u0636\u0627\u0646\u0627\u064b \u062c\u062f\u064a\u062f\u0627\u064b)."
  },
  "model": {
    "name": "gompertz",
    "params": [
      75.0183,
      3.0,
      -2.0
    ],
    "aic": -53.95,
    "bic": -53.36,
    "r2": 0.0,
    "sigma": 0.044,
    "recoveryMonth": 60.0,
    "recoveryDay": 1826,
    "ci95Days": null,
    "target": 80
  },
  "validation": {
    "modelRmsePct": 0.0,
    "nPasses": 10,
    "hhHvR": 0.948
  }
};
