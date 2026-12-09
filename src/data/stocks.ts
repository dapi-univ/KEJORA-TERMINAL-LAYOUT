import { CandleBar, DateRangeKey, StockRecord, VpvrBin, VpvrStats } from '../types/studio';

export const IDX4_BREAKPOINTS = {
  proxyLabel: 'MAIN_PROXY (n=190)',
  medianMcapT: 9.46,
  medianOcfMe: 11.26,
  medianEbitBev: 16.49,
  fxUsdIdr: 18395,
  snapshotDate: '2026-09-30',
  eodDate: '2026-12-03',
  syncedCount: 910,
  mysqlCount: 911,
  totalIssuers: 955,
};

export const BEI_STOCKS: StockRecord[] = [
  {
    ticker: 'LPPF',
    name: 'Matahari Department Store Tbk',
    sector: 'CYCLICAL',
    group: 'LIPPO',
    currency: 'IDR',
    mcapT: 3.64,
    sizeBucket: 'SMALL',
    advB: 2.2,
    ocfMe: 45.1,
    ebitBev: 47.1,
    idx4Score: 92.6,
    quadrant: 'QUALITY_VALUE',
    beta60d: 0.36,
    betaDown: 0.26,
    betaUp: 0.48,
    r2Ihsg: 0.14,
    avgWorst5Ihsg: -0.42,
    setup: 'NO SETUP',
    setupShort: '—',
    setupCategory: 'NONE',
    setupStatus: 'NONE',
    rr: null,
    aboveEma50: false,
    last: 1500,
    chgPct: -0.66,
    open: 1510,
    high: 1525,
    low: 1490,
    volM: 1.48,
    entryPrice: 1485,
    stopLoss: 1410,
    takeProfit: 1680,
    mlProb: 54.2,
    analogWinRate: 58.0,
    analogCount: 14,
    aiNote: 'Cash-flow yield tertinggi di universe (OCF/ME 45.1%) dengan sensitivitas downside IHSG sangat rendah (β- 0.26). Belum ada pemicu breakout teknikal.',
    peerLead: 'MAPI (+0.4d) · ACES (+1.2d)',
    seed: 101,
  },
  {
    ticker: 'ESSA',
    name: 'ESSA Industries Indonesia Tbk',
    sector: 'BASIC MAT',
    group: 'BOY THOHIR',
    currency: 'USD',
    mcapT: 9.13,
    sizeBucket: 'SMALL',
    advB: 29.9,
    ocfMe: 36.8,
    ebitBev: 47.9,
    idx4Score: 91.5,
    quadrant: 'QUALITY_VALUE',
    beta60d: 1.24,
    betaDown: 1.17,
    betaUp: 1.36,
    r2Ihsg: 0.34,
    avgWorst5Ihsg: -2.18,
    setup: 'DBL-BTM (CANDIDATE)',
    setupShort: 'DBL-BTM',
    setupCategory: 'DBL',
    setupStatus: 'CANDIDATE',
    rr: 3.1,
    aboveEma50: true,
    last: 530,
    chgPct: 2.91,
    open: 515,
    high: 540,
    low: 510,
    volM: 56.4,
    entryPrice: 535,
    stopLoss: 496,
    takeProfit: 655,
    mlProb: 71.4,
    analogWinRate: 68.2,
    analogCount: 22,
    aiNote: 'Kandidat Double Bottom di dekat POC 6M (525) dengan dukungan fundamental USD-earner (IDX4 91.5). β+ 1.36 lebih besar dari β- 1.17 (asimetri positif).',
    peerLead: 'MEDC (+0.8d) · TPIA (+1.1d)',
    seed: 202,
  },
  {
    ticker: 'BSSR',
    name: 'Baramulti Suksessarana Tbk',
    sector: 'ENERGY',
    group: 'BARAMULTI',
    currency: 'USD',
    mcapT: 13.06,
    sizeBucket: 'BIG',
    advB: 5.8,
    ocfMe: 28.3,
    ebitBev: 97.3,
    idx4Score: 89.8,
    quadrant: 'QUALITY_VALUE',
    beta60d: 0.42,
    betaDown: 0.38,
    betaUp: 0.48,
    r2Ihsg: 0.19,
    avgWorst5Ihsg: -0.61,
    setup: 'ASC-TRI (R:R 4.9)',
    setupShort: 'ASC-TRI',
    setupCategory: 'FLAG',
    setupStatus: 'CONFIRMED',
    rr: 4.9,
    aboveEma50: true,
    last: 4990,
    chgPct: 1.84,
    open: 4910,
    high: 5025,
    low: 4890,
    volM: 1.16,
    entryPrice: 4990,
    stopLoss: 4780,
    takeProfit: 6020,
    mlProb: 79.6,
    analogWinRate: 74.0,
    analogCount: 19,
    aiNote: 'Profitabilitas ekstrem (EBIT/BEV 97.3%) + struktur Ascending Triangle terkonfirmasi R:R 4.9. Risiko pasar defensif (β- 0.38).',
    peerLead: 'ITMG (+0.5d) · PTBA (+1.0d)',
    seed: 303,
  },
  {
    ticker: 'TINS',
    name: 'Timah Tbk',
    sector: 'BASIC MAT',
    group: 'BUMN',
    currency: 'IDR',
    mcapT: 23.68,
    sizeBucket: 'BIG',
    advB: 151.7,
    ocfMe: 23.0,
    ebitBev: 78.3,
    idx4Score: 87.2,
    quadrant: 'QUALITY_VALUE',
    beta60d: 1.40,
    betaDown: 1.37,
    betaUp: 1.44,
    r2Ihsg: 0.41,
    avgWorst5Ihsg: -2.65,
    setup: 'FAL-WDG (R:R 2.0)',
    setupShort: 'FAL-WDG',
    setupCategory: 'FLAG',
    setupStatus: 'CANDIDATE',
    rr: 2.0,
    aboveEma50: true,
    last: 3180,
    chgPct: 3.25,
    open: 3090,
    high: 3220,
    low: 3060,
    volM: 47.7,
    entryPrice: 3180,
    stopLoss: 2940,
    takeProfit: 3660,
    mlProb: 67.8,
    analogWinRate: 63.5,
    analogCount: 25,
    aiNote: 'Likuiditas tebal (ADV 151.7B) dengan pola Falling Wedge breakout. Waspada volatilitas tinggi saat IHSG koreksi (β- 1.37).',
    peerLead: 'ANTM (+0.3d) · INCO (+0.6d)',
    seed: 404,
  },
  {
    ticker: 'ELSA',
    name: 'Elnusa Tbk',
    sector: 'ENERGY',
    group: 'BUMN',
    currency: 'IDR',
    mcapT: 4.56,
    sizeBucket: 'SMALL',
    advB: 8.9,
    ocfMe: 35.6,
    ebitBev: 28.0,
    idx4Score: 86.8,
    quadrant: 'QUALITY_VALUE',
    beta60d: 1.09,
    betaDown: 1.04,
    betaUp: 1.17,
    r2Ihsg: 0.32,
    avgWorst5Ihsg: -1.89,
    setup: 'NO SETUP',
    setupShort: '—',
    setupCategory: 'NONE',
    setupStatus: 'NONE',
    rr: null,
    aboveEma50: false,
    last: 440,
    chgPct: -0.90,
    open: 444,
    high: 448,
    low: 436,
    volM: 20.2,
    entryPrice: 432,
    stopLoss: 408,
    takeProfit: 495,
    mlProb: 56.1,
    analogWinRate: 55.0,
    analogCount: 16,
    aiNote: 'Valuasi OCF/ME 35.6% kuat dan berada di bawah AVWAP 6M. Menunggu konfirmasi reclaim EMA50 sebelum entri penuh.',
    peerLead: 'PGAS (+0.6d) · MEDC (+0.9d)',
    seed: 505,
  },
  {
    ticker: 'LSIP',
    name: 'PP London Sumatra Indonesia Tbk',
    sector: 'AGRI',
    group: 'SALIM',
    currency: 'IDR',
    mcapT: 10.61,
    sizeBucket: 'BIG',
    advB: 11.1,
    ocfMe: 23.4,
    ebitBev: 43.3,
    idx4Score: 85.7,
    quadrant: 'QUALITY_VALUE',
    beta60d: 1.02,
    betaDown: 0.95,
    betaUp: 1.11,
    r2Ihsg: 0.29,
    avgWorst5Ihsg: -1.72,
    setup: 'CUP-HDL (R:R 5.7)',
    setupShort: 'CUP-HDL',
    setupCategory: 'DBL',
    setupStatus: 'CONFIRMED',
    rr: 5.7,
    aboveEma50: true,
    last: 1555,
    chgPct: 2.30,
    open: 1525,
    high: 1570,
    low: 1515,
    volM: 7.14,
    entryPrice: 1555,
    stopLoss: 1470,
    takeProfit: 2040,
    mlProb: 82.4,
    analogWinRate: 76.2,
    analogCount: 21,
    aiNote: 'Konfluensi terkuat: IDX4 85.7 + Cup & Handle terkonfirmasi (R:R 5.7) + harga berada tepat di sisi atas Value Area High.',
    peerLead: 'AALI (+0.4d) · TAPG (+0.7d)',
    seed: 606,
  },
  {
    ticker: 'AADI',
    name: 'Adaro Andalan Indonesia Tbk',
    sector: 'ENERGY',
    group: 'BOY THOHIR',
    currency: 'USD',
    mcapT: 83.32,
    sizeBucket: 'BIG',
    advB: 133.9,
    ocfMe: 21.1,
    ebitBev: 51.5,
    idx4Score: 85.2,
    quadrant: 'QUALITY_VALUE',
    beta60d: 0.90,
    betaDown: 0.84,
    betaUp: 0.98,
    r2Ihsg: 0.36,
    avgWorst5Ihsg: -1.48,
    setup: 'NO SETUP',
    setupShort: '—',
    setupCategory: 'NONE',
    setupStatus: 'NONE',
    rr: null,
    aboveEma50: true,
    last: 9050,
    chgPct: 0.56,
    open: 9000,
    high: 9150,
    low: 8950,
    volM: 14.8,
    entryPrice: 8925,
    stopLoss: 8450,
    takeProfit: 10150,
    mlProb: 61.9,
    analogWinRate: 60.0,
    analogCount: 11,
    aiNote: 'Big-cap energi berlikuiditas institusional (ADV 133.9B) dengan EBIT/BEV 51.5%. Konsolidasi di dekat area fair value POC.',
    peerLead: 'ADRO (+0.2d) · ITMG (+0.5d)',
    seed: 707,
  },
  {
    ticker: 'PGAS',
    name: 'Perusahaan Gas Negara Tbk',
    sector: 'ENERGY',
    group: 'BUMN',
    currency: 'USD',
    mcapT: 38.79,
    sizeBucket: 'BIG',
    advB: 54.0,
    ocfMe: 34.9,
    ebitBev: 23.1,
    idx4Score: 82.8,
    quadrant: 'QUALITY_VALUE',
    beta60d: 0.97,
    betaDown: 0.99,
    betaUp: 0.96,
    r2Ihsg: 0.44,
    avgWorst5Ihsg: -1.78,
    setup: 'CUP-HDL (CONFIRMED R:R 2.6)',
    setupShort: 'CUP-HDL*',
    setupCategory: 'DBL',
    setupStatus: 'CONFIRMED',
    rr: 2.6,
    aboveEma50: true,
    last: 1600,
    chgPct: 1.91,
    open: 1575,
    high: 1615,
    low: 1565,
    volM: 33.8,
    entryPrice: 1600,
    stopLoss: 1515,
    takeProfit: 1820,
    mlProb: 76.8,
    analogWinRate: 71.4,
    analogCount: 28,
    aiNote: 'Cup & Handle terkonfirmasi volume 1.6x rata-rata 20D. Fundamental OCF/ME 34.9% USD-indexed memberi bantalan valuasi solid.',
    peerLead: 'ELSA (+0.6d) · AKRA (+1.1d)',
    seed: 808,
  },
  {
    ticker: 'HMSP',
    name: 'H.M. Sampoerna Tbk',
    sector: 'CONSUMER',
    group: 'PMI',
    currency: 'IDR',
    mcapT: 78.5,
    sizeBucket: 'BIG',
    advB: 41.2,
    ocfMe: 13.1,
    ebitBev: 56.3,
    idx4Score: 77.0,
    quadrant: 'QUALITY_VALUE',
    beta60d: 0.51,
    betaDown: 0.48,
    betaUp: 0.55,
    r2Ihsg: 0.23,
    avgWorst5Ihsg: -0.84,
    setup: 'BOX-BRK (CONFIRMED R:R 2.1)',
    setupShort: 'BOX-BRK*',
    setupCategory: 'BRK',
    setupStatus: 'CONFIRMED',
    rr: 2.1,
    aboveEma50: true,
    last: 675,
    chgPct: 1.50,
    open: 665,
    high: 685,
    low: 660,
    volM: 61.0,
    entryPrice: 675,
    stopLoss: 640,
    takeProfit: 750,
    mlProb: 73.1,
    analogWinRate: 69.5,
    analogCount: 20,
    aiNote: 'Breakout kotak akumulasi 4 bulan tepat di atas POC (665). Profil low-beta defensif (β- 0.48) cocok saat IHSG tertekan.',
    peerLead: 'GGRM (+0.5d) · ICBP (+0.9d)',
    seed: 909,
  },
  {
    ticker: 'BBCA',
    name: 'Bank Central Asia Tbk',
    sector: 'FINANCIALS',
    group: 'DJARUM',
    currency: 'IDR',
    mcapT: 721.7,
    sizeBucket: 'BIG',
    advB: 680.0,
    ocfMe: null,
    ebitBev: null,
    roe: 21.2,
    pbv: 2.55,
    idx4Score: null,
    quadrant: 'FIN_EXEMPT',
    beta60d: 1.12,
    betaDown: 1.18,
    betaUp: 1.05,
    r2Ihsg: 0.68,
    avgWorst5Ihsg: -2.14,
    setup: 'NO SETUP',
    setupShort: '—',
    setupCategory: 'NONE',
    setupStatus: 'NONE',
    rr: null,
    aboveEma50: false,
    last: 5875,
    chgPct: -1.26,
    open: 5950,
    high: 5975,
    low: 5850,
    volM: 115.7,
    entryPrice: 5825,
    stopLoss: 5575,
    takeProfit: 6450,
    mlProb: 58.5,
    analogWinRate: 61.2,
    analogCount: 34,
    aiNote: 'FIN_EXEMPT (Bank): Dinilai dengan ROE 21.2% & PBV 2.55x. Korelasi R² 0.68 tertinggi terhadap IHSG; β- 1.18 memperbesar dampak penurunan indeks.',
    peerLead: 'BMRI (+0.1d) · BBRI (+0.2d)',
    seed: 1010,
  },
  {
    ticker: 'EMTK',
    name: 'Elang Mahkota Teknologi Tbk',
    sector: 'TECH',
    group: 'EMTEK',
    currency: 'IDR',
    mcapT: 15.5,
    sizeBucket: 'BIG',
    advB: 20.4,
    ocfMe: 8.4,
    ebitBev: 4.9,
    idx4Score: 41.2,
    quadrant: 'CASH_BURN_TRAP',
    beta60d: 1.38,
    betaDown: 1.32,
    betaUp: 1.45,
    r2Ihsg: 0.37,
    avgWorst5Ihsg: -2.51,
    setup: 'FAL-WDG! (R:R 2.8)',
    setupShort: 'FAL-WDG!',
    setupCategory: 'EW',
    setupStatus: 'ALERT',
    rr: 2.8,
    aboveEma50: false,
    last: 292,
    chgPct: -1.35,
    open: 296,
    high: 300,
    low: 288,
    volM: 69.8,
    entryPrice: 296,
    stopLoss: 274,
    takeProfit: 358,
    mlProb: 51.3,
    analogWinRate: 49.0,
    analogCount: 17,
    aiNote: 'PERINGATAN DIVERGENSI: Setup teknikal Falling Wedge (R:R 2.8) tetapi fundamental di kuadran CASH_BURN_TRAP (IDX4 41.2) dengan β- 1.32. Kurangi sizing.',
    peerLead: 'SCMA (+0.3d) · BUKA (+0.7d)',
    seed: 1111,
  },
  {
    ticker: 'MPRO',
    name: 'Maha Properti Indonesia Tbk',
    sector: 'PROPERTY',
    group: 'MAYAPADA',
    currency: 'IDR',
    mcapT: 113.6,
    sizeBucket: 'BIG',
    advB: 1.5,
    ocfMe: -0.04,
    ebitBev: -2.0,
    idx4Score: 10.5,
    quadrant: 'CASH_BURN_TRAP',
    beta60d: 0.52,
    betaDown: 0.45,
    betaUp: 0.62,
    r2Ihsg: 0.08,
    avgWorst5Ihsg: -0.71,
    setup: 'NO SETUP',
    setupShort: '—',
    setupCategory: 'NONE',
    setupStatus: 'NONE',
    rr: null,
    aboveEma50: true,
    last: 11400,
    chgPct: 0.44,
    open: 11350,
    high: 11525,
    low: 11275,
    volM: 0.13,
    entryPrice: 10900,
    stopLoss: 9800,
    takeProfit: 12600,
    mlProb: 28.4,
    analogWinRate: 34.0,
    analogCount: 9,
    aiNote: 'Dislokasi ekstrem: MCap Rp 113.6T namun ADV tipis 1.5B dengan OCF/ME -0.04% & EBIT/BEV -2.0%. Risiko likuiditas & valuasi sangat tinggi.',
    peerLead: 'BSDE (+2.1d) · CTRA (+2.4d)',
    seed: 1212,
  },
];

// Deterministic PRNG for realistic OHLCV & VPVR generation per stock & date window
function mulberry32(a: number) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function getDateRangeParams(
  range: DateRangeKey,
  customFrom: string,
  customTo: string
): { days: number; fromDate: string; toDate: string } {
  const end = new Date('2026-12-03T00:00:00Z');
  const fmt = (d: Date) => d.toISOString().slice(0, 10);

  if (range === '3M') {
    return { days: 63, fromDate: '2026-09-03', toDate: fmt(end) };
  }
  if (range === '6M') {
    return { days: 126, fromDate: '2026-06-03', toDate: fmt(end) };
  }
  if (range === '1Y') {
    return { days: 242, fromDate: '2025-12-03', toDate: fmt(end) };
  }
  if (range === 'YTD') {
    return { days: 220, fromDate: '2026-01-02', toDate: fmt(end) };
  }

  // CUSTOM
  const dFrom = new Date(customFrom || '2026-06-03');
  const dTo = new Date(customTo || '2026-12-03');
  const diffDays = Math.max(
    25,
    Math.min(260, Math.round(Math.abs(dTo.getTime() - dFrom.getTime()) / (1000 * 3600 * 24) * 0.69))
  );
  return {
    days: diffDays,
    fromDate: customFrom || '2026-06-03',
    toDate: customTo || '2026-12-03',
  };
}

export function computeVpvrAnalytics(
  stock: StockRecord,
  range: DateRangeKey,
  customFrom: string,
  customTo: string
): VpvrStats {
  const { days, fromDate, toDate } = getDateRangeParams(range, customFrom, customTo);
  const rangeSalt =
    range === '3M' ? 13 : range === '6M' ? 29 : range === '1Y' ? 47 : range === 'YTD' ? 61 : days + 73;
  const rng = mulberry32(stock.seed * 31 + rangeSalt);

  // Target relative position of current price in distribution depending on stock characteristics
  const biasMap: Record<string, number> = {
    LPPF: -0.75, // Discount
    ESSA: -0.55, // Discount / Near POC
    BSSR: 0.35,  // Fair / upper break
    TINS: 0.85,  // Extended
    ELSA: -0.62, // Discount
    LSIP: 0.18,  // Fair Value
    AADI: -0.08, // Near POC
    PGAS: -0.25, // Near POC / Discount
    HMSP: -0.45, // Discount / Near POC
    BBCA: -0.92, // Discount
    EMTK: -0.35, // Discount
    MPRO: 1.48,  // Extended
  };

  const targetZ = (biasMap[stock.ticker] ?? 0) + (range === '3M' ? 0.15 : range === '1Y' ? -0.1 : 0);
  const volatility = stock.beta60d > 1.1 ? 0.024 : stock.beta60d < 0.6 ? 0.012 : 0.017;

  // Generate backwards from stock.last so final close === stock.last
  const rawCloses: number[] = new Array(days);
  rawCloses[days - 1] = stock.last;

  // Drift chosen so mean sits at desired distance from stock.last
  const driftPerDay = (targetZ * volatility * Math.sqrt(days) * 0.11) / days;
  for (let i = days - 2; i >= 0; i--) {
    const shock = (rng() - 0.5) * 2 * volatility;
    const wave = Math.sin((i / days) * Math.PI * 3.2 + stock.seed) * volatility * 0.45;
    const step = 1 - (driftPerDay + shock + wave);
    rawCloses[i] = Math.max(stock.last * 0.55, Math.min(stock.last * 1.48, rawCloses[i + 1] * step));
  }

  // Create bars with EMA20, EMA50, RSI, MACD
  const bars: CandleBar[] = [];
  const startDate = new Date(fromDate + 'T00:00:00Z');
  let ema20 = rawCloses[0];
  let ema50 = rawCloses[0];
  let ema12 = rawCloses[0];
  let ema26 = rawCloses[0];
  let macdSig = 0;
  let avgGain = 0.005;
  let avgLoss = 0.005;

  const baseVol = Math.max(0.2, stock.volM);

  for (let i = 0; i < days; i++) {
    const close = i === days - 1 ? stock.last : roundIdxTick(rawCloses[i]);
    const prevClose = i === 0 ? close * 0.995 : bars[i - 1].close;
    const open = i === days - 1 ? stock.open : roundIdxTick(prevClose * (1 + (rng() - 0.5) * 0.012));
    const spread = Math.max(Math.abs(close - open), close * volatility * (0.45 + rng() * 0.7));
    const high = i === days - 1 ? stock.high : roundIdxTick(Math.max(open, close) + spread * (0.3 + rng() * 0.55));
    const low = i === days - 1 ? stock.low : roundIdxTick(Math.max(1, Math.min(open, close) - spread * (0.3 + rng() * 0.55)));

    // Concentrate extra volume near middle/POC clusters
    const clusterBoost = 1 + 1.4 * Math.exp(-Math.pow((i - days * 0.45) / (days * 0.22), 2));
    const volume = Number((baseVol * (0.45 + rng() * 1.35) * clusterBoost).toFixed(2));

    ema20 = ema20 + (2 / 21) * (close - ema20);
    ema50 = ema50 + (2 / 51) * (close - ema50);
    ema12 = ema12 + (2 / 13) * (close - ema12);
    ema26 = ema26 + (2 / 27) * (close - ema26);
    const macd = ema12 - ema26;
    macdSig = macdSig + (2 / 10) * (macd - macdSig);

    const delta = (close - prevClose) / Math.max(1, prevClose);
    const gain = delta > 0 ? delta : 0;
    const loss = delta < 0 ? -delta : 0;
    avgGain = (avgGain * 13 + gain) / 14;
    avgLoss = (avgLoss * 13 + loss) / 14;
    const rs = avgLoss === 0 ? 10 : avgGain / avgLoss;
    const rsi = 100 - 100 / (1 + rs);

    const d = new Date(startDate.getTime() + Math.round((i / Math.max(1, days - 1)) * 1000 * 3600 * 24 * (days * 1.42)));
    bars.push({
      date: d.toISOString().slice(0, 10),
      open,
      high,
      low,
      close,
      volume,
      ema20: Number(ema20.toFixed(1)),
      ema50: Number(ema50.toFixed(1)),
      rsi: Number(rsi.toFixed(1)),
      macd: Number(macd.toFixed(2)),
      macdSignal: Number(macdSig.toFixed(2)),
    });
  }

  // Compute Anchored VPVR bins (24 bins)
  const minPrice = Math.min(...bars.map((b) => b.low));
  const maxPrice = Math.max(...bars.map((b) => b.high));
  const numBins = 24;
  const binStep = Math.max(1, (maxPrice - minPrice) / numBins);

  const bins: VpvrBin[] = Array.from({ length: numBins }, (_, idx) => {
    const priceLow = minPrice + idx * binStep;
    const priceHigh = priceLow + binStep;
    return {
      priceLow,
      priceHigh,
      priceMid: (priceLow + priceHigh) / 2,
      volume: 0,
      buyVol: 0,
      sellVol: 0,
      isPoc: false,
      inValueArea: false,
    };
  });

  let sumPV = 0;
  let sumV = 0;

  for (const bar of bars) {
    const typical = (bar.high + bar.low + bar.close) / 3;
    sumPV += typical * bar.volume;
    sumV += bar.volume;

    const isUp = bar.close >= bar.open;
    const lowIdx = Math.max(0, Math.min(numBins - 1, Math.floor((bar.low - minPrice) / binStep)));
    const highIdx = Math.max(0, Math.min(numBins - 1, Math.floor((bar.high - minPrice) / binStep)));
    const span = Math.max(1, highIdx - lowIdx + 1);
    const volShare = bar.volume / span;

    for (let k = lowIdx; k <= highIdx; k++) {
      bins[k].volume += volShare;
      if (isUp) {
        bins[k].buyVol += volShare * 0.65;
        bins[k].sellVol += volShare * 0.35;
      } else {
        bins[k].buyVol += volShare * 0.35;
        bins[k].sellVol += volShare * 0.65;
      }
    }
  }

  // Find POC (highest volume bin)
  let pocIdx = 0;
  for (let i = 1; i < bins.length; i++) {
    if (bins[i].volume > bins[pocIdx].volume) pocIdx = i;
  }
  bins[pocIdx].isPoc = true;
  bins[pocIdx].inValueArea = true;

  // Value Area 70% expansion around POC
  const totalBinVol = bins.reduce((acc, b) => acc + b.volume, 0);
  let vaVol = bins[pocIdx].volume;
  let lower = pocIdx;
  let upper = pocIdx;
  while (vaVol < totalBinVol * 0.7 && (lower > 0 || upper < numBins - 1)) {
    const nextDown = lower > 0 ? bins[lower - 1].volume : -1;
    const nextUp = upper < numBins - 1 ? bins[upper + 1].volume : -1;
    if (nextUp >= nextDown && upper < numBins - 1) {
      upper++;
      vaVol += bins[upper].volume;
      bins[upper].inValueArea = true;
    } else if (lower > 0) {
      lower--;
      vaVol += bins[lower].volume;
      bins[lower].inValueArea = true;
    } else {
      break;
    }
  }

  const poc = roundIdxTick(bins[pocIdx].priceMid);
  const val = roundIdxTick(bins[lower].priceLow);
  const vah = roundIdxTick(bins[upper].priceHigh);
  const avwap = roundIdxTick(sumPV / Math.max(1e-6, sumV));

  // Statistical percentiles & Z-Score
  const closes = bars.map((b) => b.close).sort((a, b) => a - b);
  const pct = (q: number) => closes[Math.min(closes.length - 1, Math.max(0, Math.floor(q * (closes.length - 1))))];
  const p10 = pct(0.1);
  const p25 = pct(0.25);
  const medianP50 = pct(0.5);
  const p75 = pct(0.75);
  const p90 = pct(0.9);

  const mean = closes.reduce((a, b) => a + b, 0) / closes.length;
  const variance = closes.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / closes.length;
  const std = Math.max(1e-6, Math.sqrt(variance));
  const zScore = Number(((stock.last - mean) / std).toFixed(2));

  const belowCount = closes.filter((c) => c <= stock.last).length;
  const percentileRank = Math.round((belowCount / closes.length) * 100);

  const distPocPct = Number((((stock.last - poc) / Math.max(1, poc)) * 100).toFixed(1));
  const distAvwapPct = Number((((stock.last - avwap) / Math.max(1, avwap)) * 100).toFixed(1));

  let verdict: VpvrStats['verdict'] = 'FAIR VALUE';
  let verdictTone: VpvrStats['verdictTone'] = 'warn';
  if (zScore <= -0.35 || (stock.last <= poc * 1.015 && percentileRank <= 42)) {
    verdict = 'DISCOUNT ZONE / NEAR POC';
    verdictTone = 'up';
  } else if (zScore >= 0.75 || stock.last > vah * 1.02) {
    verdict = 'EXTENDED';
    verdictTone = 'down';
  }

  return {
    bars,
    bins,
    minPrice,
    maxPrice,
    poc,
    vah,
    val,
    avwap,
    medianP50,
    p10,
    p25,
    p75,
    p90,
    percentileRank,
    zScore,
    distPocPct,
    distAvwapPct,
    verdict,
    verdictTone,
    fromDate,
    toDate,
    sampleDays: days,
  };
}

export function roundIdxTick(price: number): number {
  if (price < 200) return Math.round(price);
  if (price < 500) return Math.round(price / 2) * 2;
  if (price < 2000) return Math.round(price / 5) * 5;
  if (price < 5000) return Math.round(price / 10) * 10;
  return Math.round(price / 25) * 25;
}

export function formatRp(val: number): string {
  return val.toLocaleString('en-US');
}
