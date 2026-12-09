/** Numeric excerpt of the cached NISAR Three-Lenses snapshots (server/cache/nisar/*-lenses.mjs), images excluded so the frontend stays light. Generated once by hand from that cache — do not edit numbers by hand; regenerate from the cache manifest. Granule pair + amplitude (gamma-0 dB, window means) + coherence + mechanism shares. */
export const lensesNumeric = {
  "alps": {
    "site": "alps",
    "label": "Alpine glacier",
    "computedAt": "2026-12-02",
    "pair": {
      "before": "NISAR_L2_PR_GCOV_024_037_D_065_4005_DHDH_A_20260628T183426_20260628T183501_P05023_N_F_J_001",
      "after": "NISAR_L2_PR_GCOV_036_037_D_065_4005_DHDH_A_20261119T183425_20261119T183500_P05036_N_F_J_001"
    },
    "amplitude": {
      "hhBeforeDb": -6.6,
      "hhAfterDb": -7,
      "hvBeforeDb": -13.4,
      "hvAfterDb": -14.5,
      "dHH": -0.4,
      "dHV": -1.1
    },
    "coherence": {
      "mean": 0.301,
      "lowCoherencePct": 71.4
    },
    "coherenceNote": "Coherence from the real GSLC HH pair.",
    "mechanism": {
      "before": {
        "surface": 0.6037,
        "volume": 0.3961,
        "low": 0.0002,
        "validPct": 99.9
      },
      "after": {
        "surface": 0.6471,
        "volume": 0.3527,
        "low": 0.0003,
        "validPct": 99.9
      },
      "changedPct": 40.4
    },
    "thresholds": {
      "lowDb": -20,
      "volumeRatioDb": -6
    }
  },
  "bigsur": {
    "site": "bigsur",
    "label": "Big Sur megafire",
    "computedAt": "2026-11-28",
    "pair": {
      "before": "NISAR_L2_PR_GCOV_028_042_D_070_4005_DHDH_A_20260816T025639_20260816T025713_P05023_N_F_J_001",
      "after": "NISAR_L2_PR_GCOV_029_042_D_070_4005_DHDH_A_20260828T025638_20260828T025713_P05023_N_F_J_001"
    },
    "amplitude": {
      "hhBeforeDb": -11.6,
      "hhAfterDb": -11.9,
      "hvBeforeDb": -17.2,
      "hvAfterDb": -17.1,
      "dHH": -0.3,
      "dHV": 0.1
    },
    "coherence": {
      "mean": 0.549,
      "lowCoherencePct": 31.9
    },
    "coherenceNote": "Coherence from the real GSLC HH pair.",
    "mechanism": {
      "before": {
        "surface": 0.4337,
        "volume": 0.5218,
        "low": 0.0445,
        "validPct": 100
      },
      "after": {
        "surface": 0.3704,
        "volume": 0.5139,
        "low": 0.1158,
        "validPct": 100
      },
      "changedPct": 38.5
    },
    "thresholds": {
      "lowDb": -20,
      "volumeRatioDb": -6
    }
  },
  "brazil": {
    "site": "brazil",
    "label": "Amazon deforestation",
    "computedAt": "2026-11-28",
    "pair": {
      "before": "NISAR_L2_PR_GCOV_025_132_A_173_2005_DHDH_A_20260717T094441_20260717T094515_P05023_N_F_J_001",
      "after": "NISAR_L2_PR_GCOV_035_132_A_173_2005_DHDH_A_20261114T094439_20261114T094514_P05036_N_F_J_001"
    },
    "amplitude": {
      "hhBeforeDb": -5.8,
      "hhAfterDb": -6,
      "hvBeforeDb": -10.4,
      "hvAfterDb": -10.6,
      "dHH": -0.2,
      "dHV": -0.2
    },
    "coherence": {
      "mean": 0,
      "lowCoherencePct": 100
    },
    "coherenceNote": "Coherence from the real GSLC HH pair.",
    "mechanism": {
      "before": {
        "surface": 0.2563,
        "volume": 0.7437,
        "low": 0,
        "validPct": 100
      },
      "after": {
        "surface": 0.2737,
        "volume": 0.7263,
        "low": 0.0001,
        "validPct": 61
      },
      "changedPct": 38.7
    },
    "thresholds": {
      "lowDb": -20,
      "volumeRatioDb": -6
    }
  },
  "cantzama": {
    "site": "cantzama",
    "label": "Cantzama landslide",
    "computedAt": "2026-11-26",
    "pair": {
      "before": "NISAR_L2_PR_GCOV_024_112_D_090_4005_DHDH_A_20260703T233946_20260703T234021_P05023_N_F_J_001",
      "after": "NISAR_L2_PR_GCOV_025_112_D_090_4005_DHDH_A_20260715T233946_20260715T234020_P05023_N_F_J_001"
    },
    "amplitude": {
      "hhBeforeDb": -5.1,
      "hhAfterDb": -5.4,
      "hvBeforeDb": -9.6,
      "hvAfterDb": -9.8,
      "dHH": -0.3,
      "dHV": -0.2
    },
    "coherence": {
      "mean": 0.371,
      "lowCoherencePct": 55.9
    },
    "coherenceNote": "Coherence from the real GSLC HH pair.",
    "mechanism": {
      "before": {
        "surface": 0.2875,
        "volume": 0.7121,
        "low": 0.0004,
        "validPct": 99.1
      },
      "after": {
        "surface": 0.2818,
        "volume": 0.7174,
        "low": 0.0008,
        "validPct": 99.1
      },
      "changedPct": 35.5
    },
    "thresholds": {
      "lowDb": -20,
      "volumeRatioDb": -6
    }
  },
  "greece": {
    "site": "greece",
    "label": "Attica megafire",
    "computedAt": "2026-11-24",
    "pair": {
      "before": "NISAR_L2_PR_GCOV_025_158_A_021_2005_DHDH_A_20260719T033512_20260719T033547_P05023_N_F_J_001",
      "after": "NISAR_L2_PR_GCOV_027_158_A_021_2005_DHDH_A_20260812T033511_20260812T033546_P05023_N_F_J_001"
    },
    "amplitude": {
      "hhBeforeDb": -11.2,
      "hhAfterDb": -10.8,
      "hvBeforeDb": -17.9,
      "hvAfterDb": -17.9,
      "dHH": 0.4,
      "dHV": 0
    },
    "coherence": {
      "mean": 0.6,
      "lowCoherencePct": 11.1
    },
    "coherenceNote": "Coherence from the real GSLC HH pair.",
    "mechanism": {
      "before": {
        "surface": 0.594,
        "volume": 0.4057,
        "low": 0.0003,
        "validPct": 100
      },
      "after": {
        "surface": 0.6714,
        "volume": 0.3285,
        "low": 0.0001,
        "validPct": 100
      },
      "changedPct": 34.6
    },
    "thresholds": {
      "lowDb": -20,
      "volumeRatioDb": -6
    }
  },
  "kilauea": {
    "site": "kilauea",
    "label": "Kilauea volcano",
    "computedAt": "2026-11-25",
    "pair": {
      "before": "NISAR_L2_PR_GCOV_010_072_D_079_4005_DHDH_A_20260114T045817_20260114T045837_P05023_N_P_J_001",
      "after": "NISAR_L2_PR_GCOV_011_072_D_079_4005_DHDH_A_20260126T045818_20260126T045838_P05023_N_P_J_001"
    },
    "amplitude": {
      "hhBeforeDb": -9.6,
      "hhAfterDb": -9.3,
      "hvBeforeDb": -16.6,
      "hvAfterDb": -16.4,
      "dHH": 0.3,
      "dHV": 0.2
    },
    "coherence": {
      "mean": 0.619,
      "lowCoherencePct": 20.7
    },
    "coherenceNote": "Coherence from the real GSLC HH pair.",
    "mechanism": {
      "before": {
        "surface": 0.6255,
        "volume": 0.3695,
        "low": 0.005,
        "validPct": 99.8
      },
      "after": {
        "surface": 0.6309,
        "volume": 0.3644,
        "low": 0.0047,
        "validPct": 99.8
      },
      "changedPct": 30.1
    },
    "thresholds": {
      "lowDb": -20,
      "volumeRatioDb": -6
    }
  },
  "limpopo": {
    "site": "limpopo",
    "label": "Limpopo floods",
    "computedAt": "2026-11-24",
    "pair": {
      "before": "NISAR_L2_PR_GCOV_010_042_A_165_2005_DHDH_A_20260112T035042_20260112T035113_P05023_N_F_J_001",
      "after": "NISAR_L2_PR_GCOV_011_042_A_165_2005_DHDH_A_20260124T035042_20260124T035114_P05023_N_F_J_001"
    },
    "amplitude": {
      "hhBeforeDb": -7.6,
      "hhAfterDb": -8.5,
      "hvBeforeDb": -14.6,
      "hvAfterDb": -15.9,
      "dHH": -0.9,
      "dHV": -1.3
    },
    "coherence": {
      "mean": 0.563,
      "lowCoherencePct": 5.9
    },
    "coherenceNote": "Coherence from the real GSLC HH pair.",
    "mechanism": {
      "before": {
        "surface": 0.6728,
        "volume": 0.3272,
        "low": 0,
        "validPct": 100
      },
      "after": {
        "surface": 0.7194,
        "volume": 0.2806,
        "low": 0,
        "validPct": 100
      },
      "changedPct": 34.3
    },
    "thresholds": {
      "lowDb": -20,
      "volumeRatioDb": -6
    }
  },
  "mexico": {
    "site": "mexico",
    "label": "Mexico City subsidence",
    "computedAt": "2026-11-26",
    "pair": {
      "before": "NISAR_L2_PR_GCOV_010_019_A_011_4005_DHDH_A_20260110T120542_20260110T120616_P05023_N_F_J_001",
      "after": "NISAR_L2_PR_GCOV_011_019_A_011_4005_DHDH_A_20260122T120542_20260122T120617_P05023_N_F_J_001"
    },
    "amplitude": {
      "hhBeforeDb": -4,
      "hhAfterDb": -4.1,
      "hvBeforeDb": -8.1,
      "hvAfterDb": -10.7,
      "dHH": -0.1,
      "dHV": -2.6
    },
    "coherence": {
      "mean": 0.733,
      "lowCoherencePct": 1.2
    },
    "coherenceNote": "Coherence from the real GSLC HH pair.",
    "mechanism": {
      "before": {
        "surface": 0.2738,
        "volume": 0.7262,
        "low": 0,
        "validPct": 100
      },
      "after": {
        "surface": 0.5586,
        "volume": 0.4414,
        "low": 0,
        "validPct": 100
      },
      "changedPct": 38.7
    },
    "thresholds": {
      "lowDb": -20,
      "volumeRatioDb": -6
    }
  },
  "sundarbans": {
    "site": "sundarbans",
    "label": "Central Vietnam flood",
    "computedAt": "2026-11-22",
    "pair": {
      "before": "NISAR_L2_PR_GCOV_030_054_A_010_4005_DHDH_A_20260909T222101_20260909T222140_P05023_N_F_J_001",
      "after": "NISAR_L2_PR_GCOV_031_054_A_010_4005_DHDH_A_20260921T222101_20260921T222140_P05023_N_F_J_001"
    },
    "amplitude": {
      "hhBeforeDb": -11.1,
      "hhAfterDb": -11.5,
      "hvBeforeDb": -18.4,
      "hvAfterDb": -19,
      "dHH": -0.4,
      "dHV": -0.6
    },
    "coherence": {
      "mean": 0.196,
      "lowCoherencePct": 90.5
    },
    "coherenceNote": "Coherence from the real GSLC HH pair.",
    "mechanism": {
      "before": {
        "surface": 0.6324,
        "volume": 0.3538,
        "low": 0.0138,
        "validPct": 100
      },
      "after": {
        "surface": 0.6683,
        "volume": 0.3259,
        "low": 0.0059,
        "validPct": 100
      },
      "changedPct": 41.7
    },
    "thresholds": {
      "lowDb": -20,
      "volumeRatioDb": -6
    }
  }
};
