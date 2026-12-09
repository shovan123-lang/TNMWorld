// Monthly profit and loss, filed when the world clock passes each month's last day.
// Written by tools/finance/close_month.js. Don't edit by hand: fix the ledger and re-run it with --force.
// Quarters and years are added up on the site from these months.
const FIN_ARCHIVE = {
 "1991-07": {
  "closed": "1991-07-31",
  "p": {
   "wcw": {
    "shows": 26,
    "gate": 1883476,
    "merch": 350495,
    "other": 2428500,
    "rev": 4662471,
    "talent": 379495,
    "costs": 2683947,
    "profit": 1978524,
    "streams": {
     "Pay-per-view share": 1560000,
     "TV rights": 800000,
     "900 hotline": 12500,
     "Licensing": 56000
    },
    "costLines": {
     "talent": 327235,
     "pool": 52259,
     "staff": 20500,
     "rent": 287366,
     "tax": 94174,
     "event": 91000,
     "ring": 65000,
     "ads": 117687,
     "travel": 208000,
     "tv": 320000,
     "ppv": 350000,
     "cogs": 140198,
     "office": 609677,
     "loan": 850
    }
   },
   "wwf": {
    "shows": 21,
    "gate": 4167660,
    "merch": 624397,
    "other": 3977500,
    "rev": 8769557,
    "talent": 1182403,
    "costs": 4847873,
    "profit": 3921684,
    "streams": {
     "Pay-per-view share": 1562500,
     "Sponsorships": 15000,
     "TV rights": 1000000,
     "Licensing": 1400000
    },
    "costLines": {
     "talent": 1079663,
     "pool": 102739,
     "staff": 38000,
     "rent": 625149,
     "tax": 208383,
     "event": 105000,
     "ring": 63000,
     "ads": 250180,
     "travel": 126000,
     "tv": 300000,
     "ppv": 500000,
     "cogs": 249759,
     "office": 1200000
    }
   },
   "uswa": {
    "shows": 10,
    "gate": 353820,
    "merch": 61055,
    "other": 144432,
    "rev": 559307,
    "talent": 113868,
    "costs": 326892,
    "profit": 232415,
    "streams": {
     "Pay-per-view share": 120000,
     "Sponsorships": 1500,
     "TV rights": 12000,
     "Concessions": 10932
    },
    "costLines": {
     "talent": 103254,
     "pool": 10615,
     "staff": 3600,
     "rent": 45758,
     "tax": 14153,
     "event": 8000,
     "ring": 4000,
     "ads": 18691,
     "travel": 5400,
     "tv": 24000,
     "ppv": 25000,
     "cogs": 24422,
     "office": 40000
    }
   },
   "pp": {
    "shows": 1,
    "gate": 1000,
    "merch": 100,
    "other": 7617,
    "rev": 8717,
    "talent": 835,
    "costs": 3300,
    "profit": 5417,
    "streams": {
     "Talent loan fees": 3450,
     "Tuition": 4167
    },
    "costLines": {
     "talent": 775,
     "pool": 60,
     "rent": 150,
     "tax": 40,
     "event": 100,
     "ring": 100,
     "ads": 100,
     "office": 1935,
     "cogs": 40
    }
   },
   "ajpw": {
    "shows": 14,
    "gate": 1883507,
    "merch": 121330,
    "other": 750000,
    "rev": 2754837,
    "talent": 427505,
    "costs": 1529274,
    "profit": 1225563,
    "streams": {
     "TV rights": 750000
    },
    "costLines": {
     "talent": 371000,
     "pool": 56505,
     "staff": 185,
     "rent": 282526,
     "tax": 188351,
     "event": 42000,
     "ring": 28000,
     "ads": 94175,
     "travel": 168000,
     "cogs": 48532,
     "office": 250000
    }
   },
   "njpw": {
    "shows": 11,
    "gate": 1203600,
    "merch": 65225,
    "other": 941350,
    "rev": 2210175,
    "talent": 445769,
    "costs": 1294068,
    "profit": 916107,
    "streams": {
     "Programs & magazines": 39350,
     "TV rights": 900000,
     "Tuition": 2000
    },
    "costLines": {
     "talent": 409661,
     "pool": 36108,
     "staff": 111,
     "rent": 181640,
     "tax": 120360,
     "event": 33000,
     "ring": 22000,
     "ads": 60880,
     "travel": 132000,
     "cogs": 26090,
     "office": 270968,
     "loan": 1250
    }
   },
   "fmw": {
    "shows": 8,
    "gate": 162468,
    "merch": 7962,
    "other": 0,
    "rev": 170430,
    "talent": 58971,
    "costs": 156298,
    "profit": 14132,
    "streams": {},
    "costLines": {
     "talent": 56790,
     "pool": 2181,
     "rent": 24370,
     "tax": 16247,
     "event": 4800,
     "ring": 4000,
     "ads": 8144,
     "travel": 24000,
     "cogs": 3185,
     "office": 12581
    }
   },
   "cmll": {
    "shows": 15,
    "gate": 1186617,
    "merch": 280545,
    "other": 119860,
    "rev": 1587022,
    "talent": 329568,
    "costs": 761895,
    "profit": 825127,
    "streams": {
     "Programs & magazines": 56860,
     "Sponsorships": 23000,
     "TV rights": 40000
    },
    "costLines": {
     "talent": 295330,
     "pool": 34238,
     "staff": 1800,
     "rent": 71479,
     "tax": 94929,
     "event": 22500,
     "ring": 7500,
     "ads": 35873,
     "travel": 15000,
     "cogs": 112218,
     "office": 69677,
     "loan": 1350
    }
   },
   "asw": {
    "shows": 6,
    "gate": 30000,
    "merch": 3600,
    "other": 0,
    "rev": 33600,
    "talent": 14535,
    "costs": 23821,
    "profit": 9779,
    "streams": {},
    "costLines": {
     "talent": 13635,
     "pool": 900,
     "staff": 240,
     "ring": 1800,
     "travel": 3000,
     "office": 2806,
     "cogs": 1440
    }
   },
   "twa": {
    "shows": 2,
    "gate": 18390,
    "merch": 1659,
    "other": 0,
    "rev": 20049,
    "talent": 5225,
    "costs": 16185,
    "profit": 3864,
    "streams": {},
    "costLines": {
     "talent": 5225,
     "staff": 160,
     "rent": 2759,
     "tax": 920,
     "event": 800,
     "ring": 800,
     "ads": 1200,
     "travel": 2400,
     "office": 1258,
     "cogs": 664
    }
   },
   "gwf": {
    "shows": 1,
    "gate": 21420,
    "merch": 1530,
    "other": 4458,
    "rev": 27408,
    "talent": 5385,
    "costs": 14594,
    "profit": 12814,
    "streams": {
     "TV rights": 3387,
     "Concessions": 1071
    },
    "costLines": {
     "talent": 5385,
     "staff": 185,
     "rent": 2570,
     "tax": 1071,
     "event": 500,
     "ring": 400,
     "ads": 1071,
     "travel": 300,
     "tv": 2500,
     "cogs": 612
    }
   }
  }
 }
};
