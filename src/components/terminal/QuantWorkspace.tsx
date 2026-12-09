import React from 'react';
import { IDX4_BREAKPOINTS } from '../../data/stocks';
import {
  DateRangeKey,
  DensityTokens,
  QuantLayoutVariant,
  StockRecord,
  TerminalPalette,
  VpvrStyle,
} from '../../types/studio';
import { AsymmetricBetaPanel } from './AsymmetricBetaPanel';
import { Idx4Table } from './Idx4Table';
import { QuadrantMap } from './QuadrantMap';
import { VpvrEntryZone } from './VpvrEntryZone';

interface QuantWorkspaceProps {
  stocks: StockRecord[];
  selectedStock: StockRecord;
  onSelectTicker: (ticker: string) => void;
  layoutVariant: QuantLayoutVariant;
  vpvrStyle: VpvrStyle;
  palette: TerminalPalette;
  density: DensityTokens;
  showMedianBar: boolean;
  showFinExemptBadge: boolean;
  highlightTechSetup: boolean;
  dateRange: DateRangeKey;
  onChangeDateRange: (r: DateRangeKey) => void;
  customFrom: string;
  customTo: string;
  onChangeCustomFrom: (v: string) => void;
  onChangeCustomTo: (v: string) => void;
  onOpenInTerm: (ticker: string) => void;
}

export const QuantWorkspace: React.FC<QuantWorkspaceProps> = ({
  stocks,
  selectedStock,
  onSelectTicker,
  layoutVariant,
  vpvrStyle,
  palette,
  density,
  showMedianBar,
  showFinExemptBadge,
  highlightTechSetup,
  dateRange,
  onChangeDateRange,
  customFrom,
  customTo,
  onChangeCustomFrom,
  onChangeCustomTo,
  onOpenInTerm,
}) => {
  const qvCount = stocks.filter((s) => s.quadrant === 'QUALITY_VALUE').length;
  const setupIntersectCount = stocks.filter(
    (s) => s.quadrant === 'QUALITY_VALUE' && s.setupStatus !== 'NONE'
  ).length;

  const renderMedianBar = (isKpiStrip = false) => {
    if (!showMedianBar && !isKpiStrip) return null;

    if (isKpiStrip) {
      // Layout B dedicated Top KPI Strip (rich structured 6-cell KPI ribbon)
      return (
        <div
          className="grid grid-cols-6 shrink-0 border-b kejora-tabular"
          style={{ backgroundColor: palette.strip, borderColor: palette.border }}
        >
          <div className="px-2.5 py-1.5 border-r" style={{ borderColor: palette.divider }}>
            <div style={{ fontSize: density.headerText, color: palette.textLabel }} className="uppercase font-bold">
              BREAKPOINT BENCHMARK
            </div>
            <div className="font-bold" style={{ fontSize: density.cellText, color: palette.accent }}>
              {IDX4_BREAKPOINTS.proxyLabel}
            </div>
          </div>
          <div className="px-2.5 py-1.5 border-r" style={{ borderColor: palette.divider }}>
            <div style={{ fontSize: density.headerText, color: palette.textLabel }} className="uppercase font-bold">
              MEDIAN MCAP (SIZE)
            </div>
            <div className="font-bold" style={{ fontSize: density.cellText, color: palette.textBright }}>
              Rp {IDX4_BREAKPOINTS.medianMcapT.toFixed(2)}T
            </div>
          </div>
          <div className="px-2.5 py-1.5 border-r" style={{ borderColor: palette.divider }}>
            <div style={{ fontSize: density.headerText, color: palette.textLabel }} className="uppercase font-bold">
              MEDIAN OCF/ME (VALUE)
            </div>
            <div className="font-bold" style={{ fontSize: density.cellText, color: palette.up }}>
              {IDX4_BREAKPOINTS.medianOcfMe.toFixed(2)}%
            </div>
          </div>
          <div className="px-2.5 py-1.5 border-r" style={{ borderColor: palette.divider }}>
            <div style={{ fontSize: density.headerText, color: palette.textLabel }} className="uppercase font-bold">
              MEDIAN EBIT/BEV (PROF)
            </div>
            <div className="font-bold" style={{ fontSize: density.cellText, color: palette.up }}>
              {IDX4_BREAKPOINTS.medianEbitBev.toFixed(2)}%
            </div>
          </div>
          <div className="px-2.5 py-1.5 border-r" style={{ borderColor: palette.divider }}>
            <div style={{ fontSize: density.headerText, color: palette.textLabel }} className="uppercase font-bold">
              AUTO-FX KONVERSI USD
            </div>
            <div className="font-bold" style={{ fontSize: density.cellText, color: palette.cyan }}>
              Rp {IDX4_BREAKPOINTS.fxUsdIdr.toLocaleString('en-US')}
            </div>
          </div>
          <div className="px-2.5 py-1.5">
            <div style={{ fontSize: density.headerText, color: palette.textLabel }} className="uppercase font-bold">
              IRISAN QV × SETUP
            </div>
            <div className="font-bold" style={{ fontSize: density.cellText, color: palette.accent }}>
              {setupIntersectCount} EMITEN{' '}
              <span style={{ color: palette.textLabel, fontWeight: 'normal' }}>/ {qvCount} QV</span>
            </div>
          </div>
        </div>
      );
    }

    // Compact 1-line Breakpoint Median Bar for Layouts A, C, D
    return (
      <div
        className="flex items-center justify-between px-2.5 shrink-0 border-b kejora-tabular overflow-hidden"
        style={{
          height: density.sectionHeaderH + 2,
          backgroundColor: palette.header,
          borderColor: palette.border,
          fontSize: density.subText,
        }}
      >
        <div className="flex items-center gap-3 min-w-0 truncate">
          <span className="font-bold uppercase" style={{ color: palette.accent }}>
            IDX4 {IDX4_BREAKPOINTS.proxyLabel}
          </span>
          <span style={{ color: palette.divider }}>|</span>
          <span>
            <span style={{ color: palette.textLabel }}>MED MCAP </span>
            <strong style={{ color: palette.textBright }}>Rp {IDX4_BREAKPOINTS.medianMcapT}T</strong>
          </span>
          <span style={{ color: palette.divider }}>|</span>
          <span>
            <span style={{ color: palette.textLabel }}>MED OCF/ME </span>
            <strong style={{ color: palette.up }}>{IDX4_BREAKPOINTS.medianOcfMe}%</strong>
          </span>
          <span style={{ color: palette.divider }}>|</span>
          <span>
            <span style={{ color: palette.textLabel }}>MED EBIT/BEV </span>
            <strong style={{ color: palette.up }}>{IDX4_BREAKPOINTS.medianEbitBev}%</strong>
          </span>
          <span style={{ color: palette.divider }}>|</span>
          <span>
            <span style={{ color: palette.textLabel }}>FX USD/IDR </span>
            <strong style={{ color: palette.cyan }}>{IDX4_BREAKPOINTS.fxUsdIdr.toLocaleString('en-US')}</strong>
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0 ml-2">
          <span style={{ color: palette.textLabel }}>AKTIF:</span>
          <span className="font-bold" style={{ color: palette.accent }}>
            {selectedStock.ticker}
          </span>
          <span style={{ color: palette.textDim }}>·</span>
          <span style={{ color: palette.cyan }}>
            QV×SETUP: {setupIntersectCount}
          </span>
        </div>
      </div>
    );
  };

  // Shared props for children
  const vpvrNode = (
    <VpvrEntryZone
      stock={selectedStock}
      dateRange={dateRange}
      onChangeDateRange={onChangeDateRange}
      customFrom={customFrom}
      customTo={customTo}
      onChangeCustomFrom={onChangeCustomFrom}
      onChangeCustomTo={onChangeCustomTo}
      vpvrStyle={vpvrStyle}
      palette={palette}
      density={density}
      onOpenInTerm={onOpenInTerm}
    />
  );

  const quadrantNode = (compact = false) => (
    <QuadrantMap
      stocks={stocks}
      selectedTicker={selectedStock.ticker}
      onSelectTicker={onSelectTicker}
      palette={palette}
      density={density}
      showFinExemptBadge={showFinExemptBadge}
      highlightTechSetup={highlightTechSetup}
      compact={compact}
    />
  );

  const betaNode = (horizontalStrip = false) => (
    <AsymmetricBetaPanel
      stock={selectedStock}
      palette={palette}
      density={density}
      horizontalStrip={horizontalStrip}
    />
  );

  // VARIANT A: Split 45/55 Institutional
  if (layoutVariant === 'A') {
    return (
      <div className="flex flex-col flex-1 min-w-0 min-h-0 overflow-hidden" style={{ backgroundColor: palette.canvas }}>
        {renderMedianBar(false)}
        <div
          className="flex-1 min-h-0 grid overflow-hidden"
          style={{ gridTemplateColumns: '45% 55%' }}
        >
          {/* Left: Full height IDX4 Table */}
          <div className="min-w-0 min-h-0 border-r overflow-hidden" style={{ borderColor: palette.border }}>
            <Idx4Table
              stocks={stocks}
              selectedTicker={selectedStock.ticker}
              onSelectTicker={onSelectTicker}
              palette={palette}
              density={density}
              showFinExemptBadge={showFinExemptBadge}
              highlightTechSetup={highlightTechSetup}
              mode="standard"
            />
          </div>

          {/* Right: Top Split (Quadrant + Beta) | Bottom (Anchored VPVR) */}
          <div
            className="min-w-0 min-h-0 grid overflow-hidden"
            style={{ gridTemplateRows: '46% 54%' }}
          >
            <div
              className="min-w-0 min-h-0 grid border-b overflow-hidden"
              style={{ gridTemplateColumns: '52% 48%', borderColor: palette.border }}
            >
              <div className="min-w-0 min-h-0 border-r overflow-hidden" style={{ borderColor: palette.border }}>
                {quadrantNode(true)}
              </div>
              <div className="min-w-0 min-h-0 overflow-hidden">{betaNode(false)}</div>
            </div>
            <div className="min-w-0 min-h-0 overflow-hidden">{vpvrNode}</div>
          </div>
        </div>
      </div>
    );
  }

  // VARIANT B: Top KPI Strip + 3-Kolom Desk (30% | 42% | 28%)
  if (layoutVariant === 'B') {
    return (
      <div className="flex flex-col flex-1 min-w-0 min-h-0 overflow-hidden" style={{ backgroundColor: palette.canvas }}>
        {showMedianBar && renderMedianBar(true)}
        <div
          className="flex-1 min-h-0 grid overflow-hidden"
          style={{ gridTemplateColumns: '30% 42% 28%' }}
        >
          {/* Left 30%: Compact Screener */}
          <div className="min-w-0 min-h-0 border-r overflow-hidden" style={{ borderColor: palette.border }}>
            <Idx4Table
              stocks={stocks}
              selectedTicker={selectedStock.ticker}
              onSelectTicker={onSelectTicker}
              palette={palette}
              density={density}
              showFinExemptBadge={showFinExemptBadge}
              highlightTechSetup={highlightTechSetup}
              mode="compact"
            />
          </div>

          {/* Center 42%: Large Anchored Price + VPVR */}
          <div className="min-w-0 min-h-0 border-r overflow-hidden" style={{ borderColor: palette.border }}>
            {vpvrNode}
          </div>

          {/* Right 28%: Quadrant Map (top) + Asymmetric Beta (bottom) */}
          <div
            className="min-w-0 min-h-0 grid overflow-hidden"
            style={{ gridTemplateRows: '52% 48%' }}
          >
            <div className="min-w-0 min-h-0 border-b overflow-hidden" style={{ borderColor: palette.border }}>
              {quadrantNode(true)}
            </div>
            <div className="min-w-0 min-h-0 overflow-hidden">{betaNode(false)}</div>
          </div>
        </div>
      </div>
    );
  }

  // VARIANT C: Bloomberg Matrix + Bottom Dock (Top 52% full table | Bottom 48% 3-col dock)
  if (layoutVariant === 'C') {
    return (
      <div className="flex flex-col flex-1 min-w-0 min-h-0 overflow-hidden" style={{ backgroundColor: palette.canvas }}>
        {renderMedianBar(false)}
        <div
          className="flex-1 min-h-0 grid overflow-hidden"
          style={{ gridTemplateRows: '52% 48%' }}
        >
          {/* Top 52%: Full-width IDX4 Table with all columns unobstructed */}
          <div className="min-w-0 min-h-0 border-b overflow-hidden" style={{ borderColor: palette.border }}>
            <Idx4Table
              stocks={stocks}
              selectedTicker={selectedStock.ticker}
              onSelectTicker={onSelectTicker}
              palette={palette}
              density={density}
              showFinExemptBadge={showFinExemptBadge}
              highlightTechSetup={highlightTechSetup}
              mode="full"
            />
          </div>

          {/* Bottom 48%: 3 Parallel Modules (Quadrant 31% | Beta 27% | VPVR 42%) */}
          <div
            className="min-w-0 min-h-0 grid overflow-hidden"
            style={{ gridTemplateColumns: '31% 27% 42%' }}
          >
            <div className="min-w-0 min-h-0 border-r overflow-hidden" style={{ borderColor: palette.border }}>
              {quadrantNode(true)}
            </div>
            <div className="min-w-0 min-h-0 border-r overflow-hidden" style={{ borderColor: palette.border }}>
              {betaNode(false)}
            </div>
            <div className="min-w-0 min-h-0 overflow-hidden">{vpvrNode}</div>
          </div>
        </div>
      </div>
    );
  }

  // VARIANT D: Chart & Entry-Zone First (Left 62% Chart+VPVR + Beta Strip | Right 38% Screener + Mini Quadrant)
  return (
    <div className="flex flex-col flex-1 min-w-0 min-h-0 overflow-hidden" style={{ backgroundColor: palette.canvas }}>
      {renderMedianBar(false)}
      <div
        className="flex-1 min-h-0 grid overflow-hidden"
        style={{ gridTemplateColumns: '62% 38%' }}
      >
        {/* Left 62%: Primary VPVR & Chart + Horizontal Asymmetric Beta Strip */}
        <div
          className="min-w-0 min-h-0 grid border-r overflow-hidden"
          style={{ gridTemplateRows: '1fr 138px', borderColor: palette.border }}
        >
          <div className="min-w-0 min-h-0 border-b overflow-hidden" style={{ borderColor: palette.border }}>
            {vpvrNode}
          </div>
          <div className="min-w-0 min-h-0 overflow-hidden">{betaNode(true)}</div>
        </div>

        {/* Right 38%: Screener (56%) + Mini Quadrant Map (44%) */}
        <div
          className="min-w-0 min-h-0 grid overflow-hidden"
          style={{ gridTemplateRows: '56% 44%' }}
        >
          <div className="min-w-0 min-h-0 border-b overflow-hidden" style={{ borderColor: palette.border }}>
            <Idx4Table
              stocks={stocks}
              selectedTicker={selectedStock.ticker}
              onSelectTicker={onSelectTicker}
              palette={palette}
              density={density}
              showFinExemptBadge={showFinExemptBadge}
              highlightTechSetup={highlightTechSetup}
              mode="compact"
            />
          </div>
          <div className="min-w-0 min-h-0 overflow-hidden">{quadrantNode(true)}</div>
        </div>
      </div>
    </div>
  );
};
