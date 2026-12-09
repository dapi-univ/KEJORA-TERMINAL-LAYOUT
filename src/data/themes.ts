import {
  DensityMode,
  DensityTokens,
  PaletteId,
  QuantLayoutVariant,
  StudioConfig,
  TermIntegrationMode,
  TerminalPalette,
  VpvrStyle,
} from '../types/studio';

export const DEFAULT_STUDIO_CONFIG: StudioConfig = {
  activeTab: 'QUANT',
  viewport: 'desktop',
  quantLayout: 'A',
  termIntegration: 'both',
  vpvrStyle: 'overlay',
  density: 'compact',
  palette: 'obsidian',
  showMedianBar: true,
  showFinExemptBadge: true,
  highlightTechSetup: true,
};

export const TERMINAL_PALETTES: Record<PaletteId, TerminalPalette> = {
  obsidian: {
    id: 'obsidian',
    label: 'KEJORA Obsidian/Amber',
    subtitle: 'DESIGN.md · #000000/#080808 + #ff9900',
    swatches: ['#000000', '#080808', '#ff9900'],
    canvas: '#000000',
    panel: '#080808',
    strip: '#111111',
    header: '#161616',
    rail: '#060606',
    hover: '#1c1c1c',
    selectedBg: '#241900',
    selectedBorder: '#ff9900',
    accent: '#ff9900',
    accentMuted: '#b86e00',
    cyan: '#00bfff',
    textBright: '#f2f2f2',
    textBody: '#d0d0d0',
    textLabel: '#7a7a7a',
    textDim: '#4d4d4d',
    border: '#2b2b2b',
    divider: '#1b1b1b',
    up: '#00d26a',
    upBg: '#042212',
    down: '#ff3b30',
    downBg: '#260807',
    warn: '#ffd60a',
    warnBg: '#241e00',
  },
  titanium: {
    id: 'titanium',
    label: 'Titanium Fajar',
    subtitle: '#0B0D11/#12161E + #F5A623',
    swatches: ['#0B0D11', '#12161E', '#F5A623'],
    canvas: '#0B0D11',
    panel: '#12161E',
    strip: '#171C26',
    header: '#1C222F',
    rail: '#090B0F',
    hover: '#222A38',
    selectedBg: '#2A2110',
    selectedBorder: '#F5A623',
    accent: '#F5A623',
    accentMuted: '#B77918',
    cyan: '#38BDF8',
    textBright: '#F3F4F6',
    textBody: '#CBD5E1',
    textLabel: '#8291A6',
    textDim: '#526074',
    border: '#2A3343',
    divider: '#1D2533',
    up: '#10B981',
    upBg: '#06261C',
    down: '#EF4444',
    downBg: '#2C0F12',
    warn: '#FBBF24',
    warnBg: '#2A2108',
  },
  monochrome: {
    id: 'monochrome',
    label: 'Monokrom Institusional',
    subtitle: '#000000/#0A0A0A + #00BFFF & #E5E7EB',
    swatches: ['#000000', '#0A0A0A', '#00BFFF'],
    canvas: '#000000',
    panel: '#0A0A0A',
    strip: '#121212',
    header: '#181818',
    rail: '#050505',
    hover: '#202020',
    selectedBg: '#051E2A',
    selectedBorder: '#00BFFF',
    accent: '#00BFFF',
    accentMuted: '#0088B8',
    cyan: '#E5E7EB',
    textBright: '#F9FAFB',
    textBody: '#D4D4D8',
    textLabel: '#8A8A8A',
    textDim: '#525252',
    border: '#2D2D2D',
    divider: '#1B1B1B',
    up: '#22C55E',
    upBg: '#042410',
    down: '#F43F5E',
    downBg: '#2B0810',
    warn: '#E5E7EB',
    warnBg: '#222222',
  },
};

export const DENSITY_TOKENS: Record<DensityMode, DensityTokens> = {
  compact: {
    id: 'compact',
    label: 'Padat Bloomberg',
    scaleDesc: '10–11px',
    headerText: 9,
    cellText: 11,
    subText: 10,
    tickerText: 14,
    rowHeight: 23,
    padX: 6,
    padY: 3,
    sectionHeaderH: 22,
  },
  balanced: {
    id: 'balanced',
    label: 'Seimbang',
    scaleDesc: '11–12px',
    headerText: 10,
    cellText: 11.5,
    subText: 10.5,
    tickerText: 15,
    rowHeight: 27,
    padX: 8,
    padY: 4,
    sectionHeaderH: 25,
  },
  spacious: {
    id: 'spacious',
    label: 'Lega Riset',
    scaleDesc: '12–13px',
    headerText: 10.5,
    cellText: 12.5,
    subText: 11,
    tickerText: 16,
    rowHeight: 31,
    padX: 10,
    padY: 5,
    sectionHeaderH: 28,
  },
};

export const QUANT_LAYOUT_META: Record<
  QuantLayoutVariant,
  {
    code: QuantLayoutVariant;
    title: string;
    short: string;
    desc: string;
    gridSpec: string;
    pro: string;
  }
> = {
  A: {
    code: 'A',
    title: 'A. Split 45/55 Institutional',
    short: 'Split 45/55',
    desc: 'Kiri tabel IDX4 penuh; Kanan Atas Quadrant Map + Asymmetric Beta; Kanan Bawah Anchored VPVR.',
    gridSpec: 'cols: 45% 55% | right-rows: 46% 54% (top-cols: 50% 50%)',
    pro: 'Seimbang antara screening & analisis mendalam',
  },
  B: {
    code: 'B',
    title: 'B. Top KPI Strip + 3-Kolom Desk',
    short: '3-Kolom Desk',
    desc: 'KPI median di atas; 3 kolom sejajar: Screener 30% | Anchored VPVR Besar 42% | Quadrant + Beta 28%.',
    gridSpec: 'rows: auto 1fr | cols: 30% 42% 28% (right-rows: 52% 48%)',
    pro: 'Fokus chart VPVR lega tanpa kehilangan daftar saham',
  },
  C: {
    code: 'C',
    title: 'C. Bloomberg Matrix + Bottom Dock',
    short: 'Matrix + Dock',
    desc: 'Atas tabel IDX4 lebar penuh (52%); Bawah 3 modul sejajar: Quadrant | Beta -1% | VPVR (48%).',
    gridSpec: 'rows: 52% 48% | bottom-cols: 32% 28% 40%',
    pro: 'Semua kolom IDX4 tampil utuh tanpa potong',
  },
  D: {
    code: 'D',
    title: 'D. Chart & Entry-Zone First',
    short: 'Chart First',
    desc: 'Kiri luas (62%) Chart Harga + VPVR + strip Beta; Kanan (38%) IDX4 Screener + Mini Quadrant.',
    gridSpec: 'cols: 62% 38% | left-rows: 1fr 142px | right-rows: 58% 42%',
    pro: 'Ideal untuk eksekusi timing entry berbasis POC/AVWAP',
  },
};

export const TERM_INTEGRATION_META: Record<
  TermIntegrationMode,
  { label: string; desc: string }
> = {
  screener: {
    label: 'Kolom IDX4 + Filter di Screener',
    desc: 'Tambah kolom skor IDX4 & filter cepat QV/≥80 di tabel screener kiri.',
  },
  right_panel: {
    label: 'Kartu Ringkas IDX4 & β- di Right Panel',
    desc: 'Sisipkan blok fundamental IDX4 + β- di panel analitik kanan (326px).',
  },
  both: {
    label: 'Keduanya (Ultra-Kompak)',
    desc: 'Kolom IDX4 di Screener kiri + kartu fundamental ringkas di panel kanan.',
  },
  pure_tech: {
    label: 'Tetap Murni Teknikal (Pisah Total di QUANT)',
    desc: 'Tab TERM murni teknikal tanpa modifikasi; seluruh IDX4 berada di tab QUANT.',
  },
};

export const VPVR_STYLE_META: Record<VpvrStyle, { label: string; short: string }> = {
  overlay: { label: 'Overlay di Kanan Chart Harga', short: 'Chart + VPVR Overlay' },
  histogram: { label: 'Histogram Horizontal Khusus', short: 'Histogram VPVR Murni' },
  dual: { label: 'Dual (Chart + Panel Metrik Z-Score)', short: 'Dual Chart + Z-Score' },
};

export function generateLayoutSpecJson(config: StudioConfig, selectedTicker: string) {
  const layout = QUANT_LAYOUT_META[config.quantLayout];
  const palette = TERMINAL_PALETTES[config.palette];
  const density = DENSITY_TOKENS[config.density];
  const termMode = TERM_INTEGRATION_META[config.termIntegration];
  const vpvrMode = VPVR_STYLE_META[config.vpvrStyle];

  const specObject = {
    project: 'KEJORA v2 — IDX4 & Quant Lab',
    exportedAt: new Date().toISOString().slice(0, 19).replace('T', ' '),
    viewportTarget: config.viewport === 'desktop' ? '1600x960 (Desktop)' : '1366x768 (Laptop)',
    activePreviewTab: config.activeTab,
    sampleTicker: selectedTicker,
    quantWorkspace: {
      variant: layout.code,
      name: layout.title,
      gridProportions: layout.gridSpec,
      showBreakpointMedianBar: config.showMedianBar,
    },
    termIntegration: {
      mode: config.termIntegration,
      label: termMode.label,
      shellGrid: '42px rail | 332px screener | 1fr chart | 326px analytics',
    },
    vpvrDisplay: {
      style: config.vpvrStyle,
      label: vpvrMode.label,
      markers: ['POC (Mode Volume)', 'Value Area 70% (VAL-VAH)', 'Anchored VWAP', 'Median P50', 'P10-P90', 'Z-Score'],
    },
    visualSystem: {
      paletteId: palette.id,
      paletteName: palette.label,
      tokens: {
        canvas: palette.canvas,
        panel: palette.panel,
        strip: palette.strip,
        header: palette.header,
        accent: palette.accent,
        cyan: palette.cyan,
        border: palette.border,
        divider: palette.divider,
      },
      density: {
        mode: density.id,
        label: density.label,
        fontScale: density.scaleDesc,
        rowHeightPx: density.rowHeight,
      },
      strictRules: 'border-radius: 0px; box-shadow: none; tabular-nums; no slashed zero',
    },
    quickToggles: {
      showBreakpointMedianBar: config.showMedianBar,
      showFinExemptBadge: config.showFinExemptBadge,
      highlightTechSetupIntersection: config.highlightTechSetup,
    },
  };

  return JSON.stringify(specObject, null, 2);
}
