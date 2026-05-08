export const Q_CODES = [
  { code:"QRZ", meaning:"Who is calling me?",           category:"identity" },
  { code:"QTH", meaning:"My location is...",            category:"location" },
  { code:"QSL", meaning:"I acknowledge receipt",        category:"confirm"  },
  { code:"QRM", meaning:"Being interfered with",        category:"signal"   },
  { code:"QRN", meaning:"Troubled by static",           category:"signal"   },
  { code:"QSB", meaning:"Your signals are fading",      category:"signal"   },
  { code:"QRT", meaning:"Stop sending / Shutdown",      category:"control"  },
  { code:"QRX", meaning:"Wait / Stand by",              category:"control"  },
  { code:"QSO", meaning:"Direct communication with...", category:"contact"  },
  { code:"QTR", meaning:"What is the time?",            category:"time"     },
  { code:"QRQ", meaning:"Send faster",                  category:"control"  },
  { code:"QRS", meaning:"Send more slowly",             category:"control"  },
];

export const CATEGORY_COLORS = {
  identity: "#f5d06e",
  location: "#6eb5f5",
  confirm:  "#6ef5a0",
  signal:   "#f5a06e",
  control:  "#c06ef5",
  contact:  "#f56e9a",
  time:     "#6ef5e8",
};