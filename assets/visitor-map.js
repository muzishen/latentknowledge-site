// The positions are percentage coordinates on assets/visitor-world.webp.
const positions = {
  AD: [50.44, 29.28],
  AE: [64.96, 42.47],
  AF: [68.81, 35.21],
  AG: [32.83, 46.85],
  AI: [32.48, 46.05],
  AL: [55.6, 30.24],
  AM: [62.51, 30.99],
  AN: [30.82, 50.19],
  AO: [54.96, 66.35],
  AR: [32.33, 85.11],
  AS: [2.74, 68.46],
  AT: [54.04, 25.85],
  AU: [87.16, 76.05],
  AW: [30.56, 49.99],
  AX: [55.54, 17.17],
  AZ: [63.22, 30.94],
  BA: [54.91, 28.33],
  BB: [33.46, 49.52],
  BD: [75.1, 42.29],
  BE: [51.24, 23.79],
  BF: [49.57, 50.18],
  BG: [57.08, 29.15],
  BH: [64.07, 40.74],
  BI: [58.31, 60.95],
  BJ: [50.64, 52.2],
  BL: [32.54, 46.29],
  BM: [32.01, 36.33],
  BN: [81.87, 55.49],
  BO: [32.34, 69.86],
  BQ: [31.03, 50.24],
  BR: [35.58, 68.44],
  BS: [28.5, 41.36],
  BT: [75.12, 39.65],
  BV: [50.95, 96.15],
  BW: [56.86, 74.02],
  BY: [57.76, 21.58],
  BZ: [25.42, 46.77],
  CA: [20.46, 19.91],
  CC: [76.91, 67.01],
  CD: [56.04, 61.41],
  CF: [55.82, 54.06],
  CG: [54.4, 58.78],
  CH: [52.29, 26.33],
  CI: [48.46, 53.42],
  CK: [5.62, 73.27],
  CL: [30.13, 83.22],
  CM: [53.43, 53.54],
  CN: [78.94, 33.89],
  CO: [29.36, 55.47],
  CR: [26.74, 51.9],
  CU: [28.39, 43.78],
  CV: [43.33, 47.58],
  CW: [30.83, 50.22],
  CX: [79.36, 65.83],
  CY: [59.29, 34.4],
  CZ: [54.3, 24.26],
  DE: [52.9, 23.33],
  DJ: [61.83, 50.47],
  DK: [52.64, 19.82],
  DM: [32.95, 47.99],
  DO: [30.51, 45.7],
  DZ: [50.46, 39.29],
  EC: [28.28, 59.88],
  EE: [56.95, 18.21],
  EG: [58.56, 40.12],
  EH: [46.42, 41.92],
  ER: [61.05, 48.15],
  ES: [48.96, 30.71],
  ET: [61.25, 52.31],
  FI: [57.15, 15.91],
  FJ: [99.84, 70.05],
  FK: [33.47, 94.34],
  FM: [91.82, 53.5],
  FO: [48.08, 15.94],
  FR: [50.61, 26.74],
  GA: [53.22, 59.17],
  GB: [49.05, 20.43],
  GD: [32.89, 50.16],
  GE: [62.04, 29.44],
  GF: [35.24, 55.91],
  GG: [49.28, 24.51],
  GH: [49.72, 53.14],
  GI: [48.52, 33.7],
  GL: [38.17, 9.17],
  GM: [45.75, 49.35],
  GN: [47.31, 51.76],
  GP: [32.76, 46.9],
  GQ: [52.85, 57.48],
  GR: [56.06, 31.67],
  GS: [39.84, 96.16],
  GT: [24.94, 47.74],
  GU: [90.22, 49.35],
  GW: [45.78, 50.48],
  GY: [33.63, 55.27],
  GZ: [59.53, 37.0],
  HK: [81.7, 43.17],
  HM: [70.42, 95.23],
  HN: [26.04, 48.14],
  HR: [54.22, 27.52],
  HT: [29.92, 45.54],
  HU: [55.42, 26.09],
  ID: [81.64, 59.17],
  IE: [47.71, 21.78],
  IL: [59.68, 37.21],
  IM: [48.74, 21.22],
  IN: [71.93, 44.42],
  IO: [69.97, 63.0],
  IQ: [62.13, 35.71],
  IR: [64.91, 36.26],
  IS: [44.72, 13.82],
  IT: [53.49, 29.74],
  JE: [49.41, 24.68],
  JM: [28.53, 46.13],
  JO: [60.07, 37.53],
  JP: [88.4, 33.65],
  KE: [60.53, 58.64],
  KG: [70.77, 30.2],
  KH: [79.16, 49.95],
  KI: [3.13, 60.95],
  KM: [62.19, 66.81],
  KN: [32.56, 46.65],
  KP: [85.42, 30.8],
  KR: [85.49, 33.86],
  KW: [63.19, 38.41],
  KY: [27.62, 45.16],
  KZ: [68.59, 25.5],
  LA: [78.47, 44.93],
  LB: [59.96, 35.27],
  LC: [33.06, 49.03],
  LI: [52.65, 26.09],
  LK: [72.44, 53.19],
  LR: [47.38, 54.19],
  LS: [57.84, 79.04],
  LT: [56.63, 20.57],
  LU: [51.7, 24.27],
  LV: [56.83, 19.39],
  LY: [54.79, 40.46],
  MA: [48.03, 36.7],
  MC: [52.06, 28.45],
  MD: [57.88, 25.92],
  ME: [55.38, 29.17],
  MF: [32.48, 46.16],
  MG: [63.02, 71.56],
  MH: [97.55, 53.7],
  MK: [56.04, 29.93],
  ML: [48.89, 46.5],
  MM: [76.65, 43.51],
  MN: [78.85, 26.3],
  MO: [81.54, 43.31],
  MP: [90.38, 46.67],
  MQ: [33.05, 48.52],
  MR: [46.96, 44.13],
  MS: [32.73, 47.07],
  MT: [53.99, 33.84],
  MU: [65.99, 72.65],
  MV: [70.34, 56.41],
  MW: [59.53, 67.76],
  MX: [21.51, 42.32],
  MY: [78.33, 55.72],
  MZ: [59.87, 71.49],
  NA: [55.14, 74.45],
  NC: [96.01, 73.04],
  NE: [52.24, 46.48],
  NF: [96.65, 78.65],
  NG: [52.41, 52.36],
  NI: [26.33, 49.75],
  NL: [51.47, 22.67],
  NO: [52.35, 16.92],
  NP: [73.37, 39.04],
  NR: [96.37, 58.98],
  NU: [2.81, 71.76],
  NZ: [98.58, 86.83],
  OM: [65.53, 43.78],
  PA: [27.56, 52.73],
  PE: [29.16, 64.96],
  PF: [8.5, 70.81],
  PG: [89.99, 62.98],
  PH: [83.83, 49.74],
  PK: [69.26, 37.67],
  PL: [55.32, 22.81],
  PM: [34.37, 26.25],
  PN: [14.6, 75.66],
  PR: [31.5, 46.05],
  PS: [59.79, 36.58],
  PT: [47.72, 31.45],
  PW: [87.38, 53.44],
  PY: [33.77, 74.79],
  QA: [64.22, 41.13],
  RE: [65.43, 73.18],
  RO: [56.94, 26.94],
  RS: [55.83, 28.26],
  RU: [79.26, 16.19],
  RW: [58.3, 59.96],
  SA: [62.52, 42.15],
  SB: [94.49, 65.27],
  SC: [65.41, 61.85],
  SD: [58.39, 49.75],
  SE: [55.18, 17.15],
  SG: [78.84, 57.69],
  SH: [47.21, 75.27],
  SI: [54.17, 26.79],
  SJ: [56.58, 5.14],
  SK: [55.47, 25.06],
  SL: [46.73, 52.79],
  SM: [53.46, 28.32],
  SN: [45.99, 48.62],
  SO: [62.83, 55.07],
  SR: [34.44, 55.92],
  SS: [58.78, 55.28],
  ST: [51.84, 58.49],
  SV: [25.31, 49.11],
  SX: [32.49, 46.17],
  SY: [60.83, 34.62],
  SZ: [58.74, 76.91],
  TC: [30.06, 43.66],
  TD: [55.2, 47.96],
  TF: [69.26, 92.61],
  TG: [50.23, 52.68],
  TH: [78.05, 47.68],
  TJ: [69.8, 31.82],
  TK: [2.26, 64.81],
  TL: [84.92, 64.74],
  TM: [66.54, 31.75],
  TN: [52.65, 35.25],
  TO: [1.33, 73.23],
  TR: [59.79, 31.75],
  TT: [32.99, 51.25],
  TV: [99.35, 63.52],
  TW: [83.6, 42.28],
  TZ: [59.69, 63.01],
  UA: [58.66, 25.26],
  UG: [58.97, 57.67],
  UM: [0.73, 39.16],
  US: [23.41, 33.04],
  UY: [34.51, 81.05],
  UZ: [67.94, 30.08],
  VA: [53.46, 29.72],
  VC: [32.98, 49.67],
  VE: [31.5, 54.19],
  VG: [32.04, 45.92],
  VI: [31.97, 45.98],
  VN: [80.08, 48.93],
  VU: [96.38, 69.23],
  WF: [0.79, 68.12],
  WS: [2.19, 68.11],
  XK: [55.81, 29.24],
  YE: [63.48, 47.89],
  YT: [62.55, 67.47],
  ZA: [56.37, 79.7],
  ZM: [57.74, 67.68],
  ZW: [58.1, 71.73]
};

const endpoint = 'https://next-lfm-latent-knowledge.nus-next-4648.chatgpt.site/api/homepage-views';
const map = document.querySelector('.visits-path');
const locale = document.documentElement.lang;
const format = new Intl.NumberFormat(locale);
const names = typeof Intl.DisplayNames === 'function'
  ? new Intl.DisplayNames(locale, {type: 'region'})
  : null;

function render(stats) {
  if (!Number.isSafeInteger(stats.views) || stats.views < 2763 || !Array.isArray(stats.countries)) {
    throw new Error('Incomplete homepage statistics');
  }

  const rows = document.createDocumentFragment();
  const pins = document.createDocumentFragment();
  for (const {country, views} of stats.countries) {
    if (!/^[A-Z]{2}$/.test(country) || !Number.isSafeInteger(views) || views < 0) {
      throw new Error('Invalid regional statistics');
    }
    const name = names?.of(country) ?? country;
    const count = format.format(views);
    const row = document.createElement('li');
    const label = document.createElement('span');
    const value = document.createElement('b');
    label.textContent = name;
    value.textContent = count;
    row.append(label, value);
    rows.append(row);

    if (positions[country]) {
      const [left, top] = positions[country];
      const pin = document.createElement('i');
      pin.className = 'map-dot';
      pin.style.left = left + '%';
      pin.style.top = top + '%';
      pin.title = name + ' · ' + count;
      pins.append(pin);
    }
  }

  map.querySelector('.map-regions ul').replaceChildren(rows);
  map.querySelector('.map-pins').replaceChildren(pins);
  map.querySelector('[data-visit-total]').textContent = format.format(stats.views);
  map.querySelector('.visit-metric span').textContent =
    locale.startsWith('zh') ? '累计首页浏览量' : 'Total homepage views';
}

async function update(method) {
  const response = await fetch(endpoint, {
    method,
    credentials: 'omit',
    cache: 'no-store',
    referrerPolicy: 'no-referrer'
  });
  if (!response.ok) throw new Error('Homepage statistics unavailable');
  render(await response.json());
}

// Record one view per homepage load. A missing response may follow a successful
// write, so use only a read to recover. Keep the dated HTML snapshot on failure.
async function recordView() {
  try {
    await update('POST');
  } catch {
    await update('GET').catch(() => {});
  }
}

if (map && (location.origin === 'https://latentknowledge.org' || location.origin === 'https://www.latentknowledge.org')) {
  if (document.prerendering) {
    document.addEventListener('prerenderingchange', recordView, {once: true});
  } else {
    recordView();
  }
}
