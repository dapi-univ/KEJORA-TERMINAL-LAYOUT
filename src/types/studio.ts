export type WorkspaceTab = 'QUANT' | 'TERM' | 'DEMO';
export type ViewportPreset = 'desktop' | 'laptop';
export type QuantLayoutVariant = 'A' | 'B' | 'C' | 'D';
export type TermIntegrationMode = 'screener' | 'right_panel' | 'both' | 'pure_tech';
export type VpvrStyle = 'overlay' | 'histogram' | 'dual';
export type DensityMode = 'compact' | 'balanced' | 'spacious';
export type PaletteId = 'obsidian' | 'titanium' | 'monochrome';
export type DateRangeKey = '3M' | '6M' | '1Y' | 'YTD' | 'CUSTOM';

export type QuadrantType =
  | 'QUALITY_VALUE'
  | 'VALUE_WEAK'
  | 'GROWTH_QUALITY'
  | 'CASH_BURN_TRAP'
  | 'FIN_EXEMPT';

export interface StudioConfig {
  activeTab: WorkspaceTab;
  viewport: ViewportPreset;
  quantLayout: QuantLayoutVariant;
  termIntegration: TermIntegrationMode;
  vpvrStyle: VpvrStyle;
  density: DensityMode;
  palette: PaletteId;
  showMedianBar: boolean;
  showFinExemptBadge: boolean;
  highlightTechSetup: boolean;
}

export interface TerminalPalette {
  id: PaletteId;
  label: string;
  subtitle: string;
  swatches: [string, string, string];
  canvas: string;
  panel: string;
  strip: string;
  header: string;
  rail: string;
  hover: string;
  selectedBg: string;
  selectedBorder: string;
  accent: string;
  accentMuted: string;
  cyan: string;
  textBright: string;
  textBody: string;
  textLabel: string;
  textDim: string;
  border: string;
  divider: string;
  up: string;
  upBg: string;
  down: string;
  downBg: string;
  warn: string;
  warnBg: string;
}

export interface DensityTokens {
  id: DensityMode;
  label: string;
  scaleDesc: string;
  headerText: number;
  cellText: number;
  subText: number;
  tickerText: number;
  rowHeight: number;
  padX: number;
  padY: number;
  sectionHeaderH: number;
}

export interface StockRecord {
  ticker: string;
  name: string;
  sector: string;
  group: string;
  currency: 'IDR' | 'USD';
  mcapT: number; // Trillion IDR
  sizeBucket: 'SMALL' | 'BIG';
  advB: number; // Billion IDR
  ocfMe: number | null; // %
  ebitBev: number | null; // %
  roe?: number; // For FIN_EXEMPT
  pbv?: number; // For FIN_EXEMPT
  idx4Score: number | null;
  quadrant: QuadrantType;
  beta60d: number;
  betaDown: number; // β-
  betaUp: number; // β+
  r2Ihsg: number;
  avgWorst5Ihsg: number; // % avg return on 5 worst IHSG days
  setup: string; // e.g. 'NO SETUP', 'DBL-BTM (CANDIDATE)', 'ASC-TRI (R:R 4.9)'
  setupShort: string;
  setupCategory: 'NONE' | 'FLAG' | 'DBL' | 'EW' | 'BRK';
  setupStatus: 'NONE' | 'CANDIDATE' | 'CONFIRMED' | 'ALERT';
  rr: number | null;
  aboveEma50: boolean;
  last: number;
  chgPct: number;
  open: number;
  high: number;
  low: number;
  volM: number; // Million shares
  entryPrice: number;
  stopLoss: number;
  takeProfit: number;
  mlProb: number; // GBDT-v4 %
  analogWinRate: number;
  analogCount: number;
  aiNote: string;
  peerLead: string;
  seed: number;
}

export interface CandleBar {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  ema20: number;
  ema50: number;
  rsi: number;
  macd: number;
  macdSignal: number;
}

export interface VpvrBin {
  priceLow: number;
  priceHigh: number;
  priceMid: number;
  volume: number;
  buyVol: number;
  sellVol: number;
  isPoc: boolean;
  inValueArea: boolean;
}

export interface VpvrStats {
  bars: CandleBar[];
  bins: VpvrBin[];
  minPrice: number;
  maxPrice: number;
  poc: number;
  vah: number;
  val: number;
  avwap: number;
  medianP50: number;
  p10: number;
  p25: number;
  p75: number;
  p90: number;
  percentileRank: number; // 0-100
  zScore: number;
  distPocPct: number;
  distAvwapPct: number;
  verdict: 'DISCOUNT ZONE / NEAR POC' | 'FAIR VALUE' | 'EXTENDED';
  verdictTone: 'up' | 'warn' | 'down';
  fromDate: string;
  toDate: string;
  sampleDays: number;
}
