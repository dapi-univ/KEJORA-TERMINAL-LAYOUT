import React, { useMemo, useState } from 'react';
import { computeVpvrAnalytics, formatRp } from '../../data/stocks';
import {
  DensityTokens,
  StockRecord,
  TermIntegrationMode,
  TerminalPalette,
} from '../../types/studio';

interface TermWorkspaceProps {
  stocks: StockRecord[];
  selectedStock: StockRecord;
  onSelectTicker: (ticker: string) => void;
  integrationMode: TermIntegrationMode;
  palette: TerminalPalette;
  density: DensityTokens;
  showFinExemptBadge: boolean;
  highlightTechSetup: boolean;
  leftPaneHidden: boolean;
  onToggleLeftPane: () => void;
  analogOpen: boolean;
  onToggleAnalog: () => void;
  onOpenQuantTab: () => void;
}

type ScreenerTab = 'ALL' | 'FLAG' | 'DBL' | 'EW' | 'FAV';
type Timeframe = '1D' | '1W' | '1M' | '1H';
type DrawTool = 'CURSOR' | 'TRENDLINE' | 'HLINE' | 'FIB_RET' | 'LONG_POS' | 'BOX' | 'TEXT';

const DRAW_DROPDOWNS = {
  LINES: [
    { id: 'TRENDLINE' as DrawTool, label: 'Trendline (T)' },
    { id: 'HLINE' as DrawTool, label: 'Horizontal S/R (H)' },
  ],
  FIB: [{ id: 'FIB_RET' as DrawTool, label: 'Fib Retracement 0.382–0.618' }],
  RRBOX: [
    { id: 'LONG_POS' as DrawTool, label: 'Long Risk/Reward Tool' },
    { id: 'BOX' as DrawTool, label: 'Accumulation Box' },
  ],
};

export const TermWorkspace: React.FC<TermWorkspaceProps> = ({
  stocks,
  selectedStock,
  onSelectTicker,
  integrationMode,
  palette,
  density,
  showFinExemptBadge,
  highlightTechSetup,
  leftPaneHidden,
  onToggleLeftPane,
  analogOpen,
  onToggleAnalog,
  onOpenQuantTab,
}) => {
  // Screener states
  const [scrTab, setScrTab] = useState<ScreenerTab>('ALL');
  const [scrSearch, setScrSearch] = useState('');
  const [groupFilter, setGroupFilter] = useState('ALL');
  const [patternFilter, setPatternFilter] = useState('ALL');
  const [onlyEma50, setOnlyEma50] = useState(false);
  const [onlyRr2, setOnlyRr2] = useState(false);
  const [onlyVal5b, setOnlyVal5b] = useState(false);
  const [onlyIdx480, setOnlyIdx480] = useState(false);
  const [favorites, setFavorites] = useState<string[]>(['PGAS', 'BSSR', 'LSIP', 'BBCA']);

  // Chart states
  const [timeframe, setTimeframe] = useState<Timeframe>('1D');
  const [showEma, setShowEma] = useState(true);
  const [showPlan, setShowPlan] = useState(true);
  const [showCone, setShowCone] = useState(true);
  const [showRsi, setShowRsi] = useState(true);
  const [showMacd, setShowMacd] = useState(true);
  const [activeTool, setActiveTool] = useState<DrawTool>('CURSOR');
  const [openMenu, setOpenMenu] = useState<null | 'LINES' | 'FIB' | 'RRBOX'>(null);

  // Lot Sizing Calculator interactive states
  const [capitalM, setCapitalM] = useState(100); // Rp 100 Juta
  const [riskPct, setRiskPct] = useState(1.0);
  const [manualLots, setManualLots] = useState<string>('');

  const showScreenerIdx4 = integrationMode === 'screener' || integrationMode === 'both';
  const showRightIdx4 = integrationMode === 'right_panel' || integrationMode === 'both';

  const groups = useMemo(() => ['ALL', ...Array.from(new Set(stocks.map((s) => s.group)))], [stocks]);

  const filteredStocks = useMemo(() => {
    const q = scrSearch.trim().toUpperCase();
    return stocks.filter((s) => {
      if (q && !s.ticker.includes(q) && !s.group.includes(q)) return false;
      if (scrTab === 'FLAG' && s.setupCategory !== 'FLAG' && s.setupCategory !== 'BRK') return false;
      if (scrTab === 'DBL' && s.setupCategory !== 'DBL') return false;
      if (scrTab === 'EW' && s.setupCategory !== 'EW') return false;
      if (scrTab === 'FAV' && !favorites.includes(s.ticker)) return false;
      if (groupFilter !== 'ALL' && s.group !== groupFilter) return false;
      if (patternFilter !== 'ALL' && !s.setup.includes(patternFilter)) return false;
      if (onlyEma50 && !s.aboveEma50) return false;
      if (onlyRr2 && (s.rr === null || s.rr < 2)) return false;
      if (onlyVal5b && s.advB < 5) return false;
      if (showScreenerIdx4 && onlyIdx480 && (s.idx4Score === null || s.idx4Score < 80)) return false;
      return true;
    });
  }, [
    stocks,
    scrSearch,
    scrTab,
    favorites,
    groupFilter,
    patternFilter,
    onlyEma50,
    onlyRr2,
    onlyVal5b,
    showScreenerIdx4,
    onlyIdx480,
  ]);

  const toggleFav = (ticker: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) => (prev.includes(ticker) ? prev.filter((t) => t !== ticker) : [...prev, ticker]));
  };

  // Chart data
  const chartData = useMemo(() => {
    const rangeKey = timeframe === '1H' ? '3M' : timeframe === '1D' ? '6M' : '1Y';
    return computeVpvrAnalytics(selectedStock, rangeKey, '', '');
  }, [selectedStock, timeframe]);

  // Lot sizing calculation (1 IDX lot = 100 shares)
  const riskRp = capitalM * 1_000_000 * (riskPct / 100);
  const stopDist = Math.max(10, selectedStock.entryPrice - selectedStock.stopLoss);
  const suggestedLots = Math.max(1, Math.floor(riskRp / (stopDist * 100)));
  // Adjust effective sizing downward if CASH_BURN_TRAP or high β-
  const sizingFactor =
    selectedStock.quadrant === 'CASH_BURN_TRAP' ? 0.5 : selectedStock.betaDown >= 1.25 ? 0.75 : 1.0;
  const effectiveLots = Math.max(1, Math.floor(suggestedLots * sizingFactor));
  const activeLots = manualLots && Number(manualLots) > 0 ? Number(manualLots) : effectiveLots;
  const positionValM = (activeLots * 100 * selectedStock.entryPrice) / 1_000_000;

  // Render Candlestick + EMA + Entry/SL/TP + Forward Cone + Volume + RSI + MACD SVG
  const renderMainChart = () => {
    const bars = chartData.bars.slice(-68);
    const W = 740;
    const mainH = showRsi || showMacd ? 250 : 340;
    const volH = 44;
    const rsiH = showRsi ? 52 : 0;
    const macdH = showMacd ? 52 : 0;
    const totalH = mainH + volH + rsiH + macdH + 14;
    const padL = 8;
    const padR = 54;
    const chartW = W - padL - padR;
    const coneW = showCone ? 52 : 0;
    const candleAreaW = chartW - coneW;

    const highs = bars.map((b) => b.high);
    const lows = bars.map((b) => b.low);
    if (showPlan) {
      highs.push(selectedStock.takeProfit);
      lows.push(selectedStock.stopLoss);
    }
    const maxP = Math.max(...highs) * 1.015;
    const minP = Math.min(...lows) * 0.985;
    const spanP = Math.max(1, maxP - minP);
    const toY = (p: number) => 10 + (mainH - 18) - ((p - minP) / spanP) * (mainH - 18);

    const stepX = candleAreaW / Math.max(1, bars.length);
    const maxVol = Math.max(...bars.map((b) => b.volume), 1);

    const ema20Path = bars
      .map((b, i) => `${i === 0 ? 'M' : 'L'} ${(padL + i * stepX + stepX / 2).toFixed(1)} ${toY(b.ema20).toFixed(1)}`)
      .join(' ');
    const ema50Path = bars
      .map((b, i) => `${i === 0 ? 'M' : 'L'} ${(padL + i * stepX + stepX / 2).toFixed(1)} ${toY(b.ema50).toFixed(1)}`)
      .join(' ');

    const lastBar = bars[bars.length - 1];
    const lastX = padL + (bars.length - 1) * stepX + stepX / 2;
    const lastY = toY(lastBar.close);

    // RSI & MACD paths
    const rsiTop = mainH + volH + 4;
    const toRsiY = (v: number) => rsiTop + rsiH - 4 - (v / 100) * (rsiH - 12);
    const rsiPath = bars
      .map((b, i) => `${i === 0 ? 'M' : 'L'} ${(padL + i * stepX + stepX / 2).toFixed(1)} ${toRsiY(b.rsi).toFixed(1)}`)
      .join(' ');

    const macdTop = rsiTop + rsiH + (showRsi ? 4 : 0);
    const macdVals = bars.flatMap((b) => [b.macd, b.macdSignal]);
    const macdAbs = Math.max(...macdVals.map((v) => Math.abs(v)), 1);
    const toMacdY = (v: number) => macdTop + macdH / 2 - (v / macdAbs) * (macdH * 0.38);

    return (
      <svg viewBox={`0 0 ${W} ${totalH}`} className="w-full h-full" preserveAspectRatio="none">
        {/* Main price canvas */}
        <rect x={padL} y={4} width={chartW} height={mainH - 4} fill={palette.canvas} stroke={palette.divider} strokeWidth="1" />

        {/* Horizontal price grid */}
        {[0.2, 0.4, 0.6, 0.8].map((f) => {
          const y = 10 + (mainH - 18) * f;
          const p = maxP - spanP * f;
          return (
            <g key={f}>
              <line x1={padL} y1={y} x2={padL + chartW} y2={y} stroke={palette.divider} strokeWidth="0.7" />
              <text x={W - 4} y={y + 3} textAnchor="end" fill={palette.textDim} fontSize="8">
                {formatRp(Math.round(p))}
              </text>
            </g>
          );
        })}

        {/* Forward Cone Projection */}
        {showCone && (
          <polygon
            points={`${lastX},${lastY} ${padL + chartW},${toY(selectedStock.takeProfit)} ${padL + chartW},${toY(
              selectedStock.stopLoss
            )}`}
            fill={palette.cyan}
            opacity="0.1"
          />
        )}

        {/* Entry / SL / TP Horizontal Action Plan Lines */}
        {showPlan && (
          <g>
            {/* TP */}
            <line
              x1={padL}
              y1={toY(selectedStock.takeProfit)}
              x2={padL + chartW}
              y2={toY(selectedStock.takeProfit)}
              stroke={palette.up}
              strokeWidth="1"
              strokeDasharray="3,2"
            />
            <rect x={padL + chartW + 1} y={toY(selectedStock.takeProfit) - 6} width={52} height={12} fill={palette.upBg} stroke={palette.up} strokeWidth="0.7" />
            <text x={W - 4} y={toY(selectedStock.takeProfit) + 3} textAnchor="end" fill={palette.up} fontSize="7.5" fontWeight="bold">
              TP {formatRp(selectedStock.takeProfit)}
            </text>

            {/* Entry */}
            <line
              x1={padL}
              y1={toY(selectedStock.entryPrice)}
              x2={padL + chartW}
              y2={toY(selectedStock.entryPrice)}
              stroke={palette.accent}
              strokeWidth="1"
              strokeDasharray="2,2"
            />
            <rect x={padL + chartW + 1} y={toY(selectedStock.entryPrice) - 6} width={52} height={12} fill={palette.selectedBg} stroke={palette.accent} strokeWidth="0.7" />
            <text x={W - 4} y={toY(selectedStock.entryPrice) + 3} textAnchor="end" fill={palette.accent} fontSize="7.5" fontWeight="bold">
              E {formatRp(selectedStock.entryPrice)}
            </text>

            {/* SL */}
            <line
              x1={padL}
              y1={toY(selectedStock.stopLoss)}
              x2={padL + chartW}
              y2={toY(selectedStock.stopLoss)}
              stroke={palette.down}
              strokeWidth="1"
              strokeDasharray="3,2"
            />
            <rect x={padL + chartW + 1} y={toY(selectedStock.stopLoss) - 6} width={52} height={12} fill={palette.downBg} stroke={palette.down} strokeWidth="0.7" />
            <text x={W - 4} y={toY(selectedStock.stopLoss) + 3} textAnchor="end" fill={palette.down} fontSize="7.5" fontWeight="bold">
              SL {formatRp(selectedStock.stopLoss)}
            </text>
          </g>
        )}

        {/* Candlesticks */}
        {bars.map((b, i) => {
          const x = padL + i * stepX + stepX / 2;
          const isUp = b.close >= b.open;
          const col = isUp ? palette.up : palette.down;
          const bw = Math.max(2, stepX * 0.64);
          const top = toY(Math.max(b.open, b.close));
          const bot = toY(Math.min(b.open, b.close));
          return (
            <g key={i}>
              <line x1={x} y1={toY(b.high)} x2={x} y2={toY(b.low)} stroke={col} strokeWidth="1" />
              <rect x={x - bw / 2} y={top} width={bw} height={Math.max(1.2, bot - top)} fill={col} />
            </g>
          );
        })}

        {/* EMA 20 & EMA 50 */}
        {showEma && (
          <g>
            <path d={ema20Path} fill="none" stroke={palette.accent} strokeWidth="1.2" />
            <path d={ema50Path} fill="none" stroke={palette.cyan} strokeWidth="1.2" />
          </g>
        )}

        {/* Volume Sub-pane */}
        <rect x={padL} y={mainH + 2} width={chartW} height={volH - 2} fill={palette.canvas} stroke={palette.divider} strokeWidth="1" />
        <text x={padL + 4} y={mainH + 12} fill={palette.textLabel} fontSize="7.5" fontWeight="bold">
          VOL ({selectedStock.volM.toFixed(1)}M)
        </text>
        {bars.map((b, i) => {
          const x = padL + i * stepX + stepX / 2;
          const bw = Math.max(2, stepX * 0.64);
          const h = (b.volume / maxVol) * (volH - 12);
          const col = b.close >= b.open ? palette.up : palette.down;
          return (
            <rect
              key={`v-${i}`}
              x={x - bw / 2}
              y={mainH + volH - h - 1}
              width={bw}
              height={h}
              fill={col}
              opacity="0.55"
            />
          );
        })}

        {/* RSI Sub-pane */}
        {showRsi && (
          <g>
            <rect x={padL} y={rsiTop} width={chartW} height={rsiH} fill={palette.canvas} stroke={palette.divider} strokeWidth="1" />
            <line x1={padL} y1={toRsiY(70)} x2={padL + chartW} y2={toRsiY(70)} stroke={palette.down} strokeWidth="0.6" strokeDasharray="2,2" opacity="0.6" />
            <line x1={padL} y1={toRsiY(30)} x2={padL + chartW} y2={toRsiY(30)} stroke={palette.up} strokeWidth="0.6" strokeDasharray="2,2" opacity="0.6" />
            <path d={rsiPath} fill="none" stroke={palette.accent} strokeWidth="1.1" />
            <text x={padL + 4} y={rsiTop + 10} fill={palette.textLabel} fontSize="7.5" fontWeight="bold">
              RSI(14) {lastBar.rsi.toFixed(1)}
            </text>
            <text x={W - 4} y={toRsiY(70) + 3} textAnchor="end" fill={palette.textDim} fontSize="7">70</text>
            <text x={W - 4} y={toRsiY(30) + 3} textAnchor="end" fill={palette.textDim} fontSize="7">30</text>
          </g>
        )}

        {/* MACD Sub-pane */}
        {showMacd && (
          <g>
            <rect x={padL} y={macdTop} width={chartW} height={macdH} fill={palette.canvas} stroke={palette.divider} strokeWidth="1" />
            <line x1={padL} y1={macdTop + macdH / 2} x2={padL + chartW} y2={macdTop + macdH / 2} stroke={palette.divider} strokeWidth="0.8" />
            {bars.map((b, i) => {
              const x = padL + i * stepX + stepX / 2;
              const diff = b.macd - b.macdSignal;
              const y0 = macdTop + macdH / 2;
              const y1 = toMacdY(diff * 1.4);
              const bw = Math.max(1.5, stepX * 0.52);
              return (
                <rect
                  key={`m-${i}`}
                  x={x - bw / 2}
                  y={Math.min(y0, y1)}
                  width={bw}
                  height={Math.max(1, Math.abs(y1 - y0))}
                  fill={diff >= 0 ? palette.up : palette.down}
                  opacity="0.6"
                />
              );
            })}
            <text x={padL + 4} y={macdTop + 10} fill={palette.textLabel} fontSize="7.5" fontWeight="bold">
              MACD(12,26,9) {lastBar.macd.toFixed(1)} / {lastBar.macdSignal.toFixed(1)}
            </text>
          </g>
        )}
      </svg>
    );
  };

  return (
    <div
      className="flex-1 min-w-0 min-h-0 grid overflow-hidden"
      style={{
        gridTemplateColumns: leftPaneHidden ? '1fr 326px' : '332px 1fr 326px',
        backgroundColor: palette.canvas,
      }}
    >
      {/* LEFT PANE (332px): Screener IHSG */}
      {!leftPaneHidden && (
        <div
          className="min-w-0 min-h-0 flex flex-col border-r overflow-hidden"
          style={{ backgroundColor: palette.panel, borderColor: palette.border }}
        >
          {/* Screener Tabs */}
          <div
            className="flex items-center border-b shrink-0"
            style={{ backgroundColor: palette.header, borderColor: palette.border, height: density.sectionHeaderH + 2 }}
          >
            {(['ALL', 'FLAG', 'DBL', 'EW', 'FAV'] as ScreenerTab[]).map((t) => {
              const active = scrTab === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setScrTab(t)}
                  className="flex-1 h-full font-bold uppercase cursor-pointer border-r"
                  style={{
                    backgroundColor: active ? palette.selectedBg : 'transparent',
                    borderColor: palette.divider,
                    borderBottom: active ? `2px solid ${palette.accent}` : '2px solid transparent',
                    color: active ? palette.accent : palette.textLabel,
                    fontSize: density.headerText,
                  }}
                >
                  {t === 'FAV' ? `★FAV (${favorites.length})` : t}
                </button>
              );
            })}
          </div>

          {/* Search & Dropdowns */}
          <div
            className="p-1.5 border-b flex flex-col gap-1 shrink-0"
            style={{ backgroundColor: palette.strip, borderColor: palette.border }}
          >
            <div className="flex gap-1">
              <input
                type="text"
                value={scrSearch}
                onChange={(e) => setScrSearch(e.target.value)}
                placeholder="Cari ticker / grup..."
                className="flex-1 min-w-0 px-1.5 py-0.5 border outline-none uppercase"
                style={{
                  backgroundColor: palette.canvas,
                  borderColor: palette.border,
                  color: palette.textBright,
                  fontSize: density.subText,
                }}
              />
              <select
                value={groupFilter}
                onChange={(e) => setGroupFilter(e.target.value)}
                className="px-1 py-0.5 border outline-none uppercase"
                style={{
                  backgroundColor: palette.canvas,
                  borderColor: palette.border,
                  color: palette.textBody,
                  fontSize: density.headerText,
                  width: 96,
                }}
              >
                {groups.map((g) => (
                  <option key={g} value={g}>
                    {g === 'ALL' ? 'ALL GRP' : g}
                  </option>
                ))}
              </select>
              <select
                value={patternFilter}
                onChange={(e) => setPatternFilter(e.target.value)}
                className="px-1 py-0.5 border outline-none uppercase"
                style={{
                  backgroundColor: palette.canvas,
                  borderColor: palette.border,
                  color: palette.textBody,
                  fontSize: density.headerText,
                  width: 82,
                }}
              >
                <option value="ALL">TOP 10 PAT</option>
                <option value="CUP-HDL">CUP-HDL</option>
                <option value="ASC-TRI">ASC-TRI</option>
                <option value="DBL-BTM">DBL-BTM</option>
                <option value="FAL-WDG">FAL-WDG</option>
                <option value="BOX-BRK">BOX-BRK</option>
              </select>
            </div>

            {/* Quick Filters */}
            <div className="flex items-center gap-1 flex-wrap">
              {[
                { label: '>EMA50', active: onlyEma50, toggle: () => setOnlyEma50((v) => !v), col: palette.accent },
                { label: 'R:R≥2', active: onlyRr2, toggle: () => setOnlyRr2((v) => !v), col: palette.accent },
                { label: 'VAL≥5B', active: onlyVal5b, toggle: () => setOnlyVal5b((v) => !v), col: palette.accent },
              ].map((f) => (
                <button
                  key={f.label}
                  type="button"
                  onClick={f.toggle}
                  className="px-1.5 py-0.5 border font-bold cursor-pointer"
                  style={{
                    backgroundColor: f.active ? palette.selectedBg : palette.canvas,
                    borderColor: f.active ? f.col : palette.border,
                    color: f.active ? f.col : palette.textLabel,
                    fontSize: Math.max(8.5, density.headerText),
                  }}
                >
                  {f.label}
                </button>
              ))}

              {/* IDX4 Integration Quick Filter when screener or both is active */}
              {showScreenerIdx4 && (
                <button
                  type="button"
                  onClick={() => setOnlyIdx480((v) => !v)}
                  className="px-1.5 py-0.5 border font-bold cursor-pointer"
                  style={{
                    backgroundColor: onlyIdx480 ? palette.upBg : palette.canvas,
                    borderColor: onlyIdx480 ? palette.up : palette.cyan,
                    color: onlyIdx480 ? palette.up : palette.cyan,
                    fontSize: Math.max(8.5, density.headerText),
                  }}
                >
                  IDX4≥80
                </button>
              )}
              <span className="ml-auto kejora-tabular" style={{ fontSize: 9, color: palette.textDim }}>
                {filteredStocks.length}/{stocks.length}
              </span>
            </div>
          </div>

          {/* Dense Screener Table */}
          <div className="flex-1 min-h-0 overflow-auto kejora-scroll">
            <table className="w-full border-collapse kejora-tabular">
              <thead>
                <tr
                  className="sticky top-0 z-10 border-b"
                  style={{
                    backgroundColor: palette.header,
                    borderColor: palette.border,
                    color: palette.textLabel,
                    fontSize: density.headerText,
                    height: density.sectionHeaderH,
                  }}
                >
                  <th className="text-left px-1 font-bold">TICK</th>
                  <th className="text-right px-1 font-bold">LAST</th>
                  <th className="text-right px-1 font-bold">CHG%</th>
                  {!showScreenerIdx4 && <th className="text-left px-1 font-bold">GRP</th>}
                  <th className="text-left px-1 font-bold">SETUP</th>
                  <th className="text-right px-1 font-bold">R:R</th>
                  {showScreenerIdx4 && (
                    <th className="text-right px-1 font-bold" style={{ color: palette.cyan }}>
                      IDX4
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {filteredStocks.map((s) => {
                  const isSel = s.ticker === selectedStock.ticker;
                  const isFav = favorites.includes(s.ticker);
                  return (
                    <tr
                      key={s.ticker}
                      onClick={() => onSelectTicker(s.ticker)}
                      className="cursor-pointer border-b"
                      style={{
                        height: density.rowHeight,
                        backgroundColor: isSel ? palette.selectedBg : 'transparent',
                        borderColor: palette.divider,
                        fontSize: density.cellText - 0.5,
                      }}
                    >
                      <td
                        className="px-1 font-bold whitespace-nowrap"
                        style={{
                          color: isSel ? palette.accent : palette.textBright,
                          borderLeft: isSel ? `2px solid ${palette.selectedBorder}` : '2px solid transparent',
                        }}
                      >
                        <button
                          type="button"
                          onClick={(e) => toggleFav(s.ticker, e)}
                          className="mr-1 cursor-pointer"
                          style={{ color: isFav ? palette.accent : palette.textDim }}
                          title="Favorit"
                        >
                          ★
                        </button>
                        {s.ticker}
                      </td>
                      <td className="px-1 text-right font-bold" style={{ color: palette.textBright }}>
                        {formatRp(s.last)}
                      </td>
                      <td
                        className="px-1 text-right font-bold"
                        style={{ color: s.chgPct >= 0 ? palette.up : palette.down }}
                      >
                        {s.chgPct >= 0 ? '+' : ''}
                        {s.chgPct.toFixed(1)}%
                      </td>
                      {!showScreenerIdx4 && (
                        <td className="px-1 truncate max-w-[54px]" style={{ color: palette.textLabel, fontSize: density.headerText }}>
                          {s.group.slice(0, 6)}
                        </td>
                      )}
                      <td className="px-1 whitespace-nowrap">
                        <span
                          className="font-bold"
                          style={{
                            fontSize: Math.max(8.5, density.headerText),
                            color:
                              s.setupStatus === 'CONFIRMED'
                                ? palette.up
                                : s.setupStatus === 'ALERT'
                                  ? palette.down
                                  : s.setupStatus === 'CANDIDATE'
                                    ? palette.cyan
                                    : palette.textDim,
                            backgroundColor:
                              highlightTechSetup && s.setupStatus === 'CONFIRMED'
                                ? palette.upBg
                                : 'transparent',
                          }}
                        >
                          {s.setupShort}
                        </span>
                      </td>
                      <td className="px-1 text-right" style={{ color: s.rr && s.rr >= 2.5 ? palette.up : palette.textBody }}>
                        {s.rr ? s.rr.toFixed(1) : '—'}
                      </td>
                      {showScreenerIdx4 && (
                        <td className="px-1 text-right font-bold">
                          {s.idx4Score !== null ? (
                            <span
                              style={{
                                color:
                                  s.idx4Score >= 80
                                    ? palette.up
                                    : s.idx4Score >= 50
                                      ? palette.warn
                                      : palette.down,
                              }}
                            >
                              {s.idx4Score.toFixed(0)}
                            </span>
                          ) : (
                            <span style={{ color: palette.warn, fontSize: 8.5 }}>
                              {showFinExemptBadge ? 'FIN' : 'N/A'}
                            </span>
                          )}
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CENTER PANE (flex): OHLCV Bar + Indicators + TV Drawing Toolbar + Candlestick Chart + Analog Drawer */}
      <div
        className="min-w-0 min-h-0 flex flex-col border-r overflow-hidden"
        style={{ backgroundColor: palette.canvas, borderColor: palette.border }}
      >
        {/* 1-Line Symbol OHLCV Bar */}
        <div
          className="flex items-center justify-between px-2 border-b shrink-0 kejora-tabular gap-2"
          style={{
            height: density.sectionHeaderH + 4,
            backgroundColor: palette.strip,
            borderColor: palette.border,
          }}
        >
          <div className="flex items-center gap-2 min-w-0 truncate">
            <span className="font-bold" style={{ fontSize: density.tickerText, color: palette.accent }}>
              {selectedStock.ticker}
            </span>
            <span style={{ fontSize: density.subText, color: palette.textLabel }} className="truncate">
              {selectedStock.sector} · {selectedStock.group}
            </span>
            <span className="font-bold" style={{ fontSize: density.tickerText, color: palette.textBright }}>
              {formatRp(selectedStock.last)}
            </span>
            <span
              className="font-bold"
              style={{
                fontSize: density.cellText,
                color: selectedStock.chgPct >= 0 ? palette.up : palette.down,
              }}
            >
              {selectedStock.chgPct >= 0 ? '+' : ''}
              {selectedStock.chgPct.toFixed(2)}%
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0" style={{ fontSize: density.subText, color: palette.textBody }}>
            <span>
              <span style={{ color: palette.textLabel }}>O </span>
              {formatRp(selectedStock.open)}
            </span>
            <span>
              <span style={{ color: palette.textLabel }}>H </span>
              {formatRp(selectedStock.high)}
            </span>
            <span>
              <span style={{ color: palette.textLabel }}>L </span>
              {formatRp(selectedStock.low)}
            </span>
            <span>
              <span style={{ color: palette.textLabel }}>VAL </span>
              {selectedStock.advB.toFixed(1)}B
            </span>
          </div>
        </div>

        {/* Timeframe + Indicator Toggles + TV Grouped Drawing Toolbar */}
        <div
          className="flex items-center justify-between px-2 border-b shrink-0 gap-2 relative"
          style={{
            height: density.sectionHeaderH + 2,
            backgroundColor: palette.header,
            borderColor: palette.border,
            fontSize: density.headerText,
          }}
        >
          {/* Left: Timeframe & Indicators */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onToggleLeftPane}
              className="px-1.5 py-0.5 border font-bold cursor-pointer mr-1"
              style={{
                backgroundColor: leftPaneHidden ? palette.selectedBg : palette.canvas,
                borderColor: leftPaneHidden ? palette.accent : palette.border,
                color: leftPaneHidden ? palette.accent : palette.textBody,
              }}
              title="Toggle Screener (Shortcut F)"
            >
              {leftPaneHidden ? '⊞ SHOW SCR' : '◧ F'}
            </button>
            {(['1D', '1W', '1M', '1H'] as Timeframe[]).map((tf) => (
              <button
                key={tf}
                type="button"
                onClick={() => setTimeframe(tf)}
                className="px-1.5 py-0.5 font-bold cursor-pointer border"
                style={{
                  backgroundColor: timeframe === tf ? palette.selectedBg : palette.canvas,
                  borderColor: timeframe === tf ? palette.accent : palette.border,
                  color: timeframe === tf ? palette.accent : palette.textLabel,
                }}
              >
                {tf}
              </button>
            ))}
            <span className="mx-0.5" style={{ color: palette.border }}>
              |
            </span>
            {[
              { lbl: 'EMA', on: showEma, fn: () => setShowEma((v) => !v) },
              { lbl: 'PLAN', on: showPlan, fn: () => setShowPlan((v) => !v) },
              { lbl: 'CONE', on: showCone, fn: () => setShowCone((v) => !v) },
              { lbl: 'RSI', on: showRsi, fn: () => setShowRsi((v) => !v) },
              { lbl: 'MACD', on: showMacd, fn: () => setShowMacd((v) => !v) },
            ].map((ind) => (
              <button
                key={ind.lbl}
                type="button"
                onClick={ind.fn}
                className="px-1.5 py-0.5 font-bold cursor-pointer border"
                style={{
                  backgroundColor: ind.on ? palette.strip : palette.canvas,
                  borderColor: ind.on ? palette.cyan : palette.divider,
                  color: ind.on ? palette.cyan : palette.textDim,
                }}
              >
                {ind.lbl}
              </button>
            ))}
          </div>

          {/* Right: TV-style Grouped Dropdown Drawing Toolbar */}
          <div className="flex items-center gap-1 shrink-0 relative">
            <button
              type="button"
              onClick={() => {
                setActiveTool('CURSOR');
                setOpenMenu(null);
              }}
              className="px-1.5 py-0.5 border font-bold cursor-pointer"
              style={{
                backgroundColor: activeTool === 'CURSOR' ? palette.selectedBg : palette.canvas,
                borderColor: activeTool === 'CURSOR' ? palette.accent : palette.border,
                color: activeTool === 'CURSOR' ? palette.accent : palette.textLabel,
              }}
            >
              CURSOR
            </button>

            {(['LINES', 'FIB', 'RRBOX'] as const).map((grp) => {
              const label = grp === 'RRBOX' ? 'RR & BOX ▾' : `${grp} ▾`;
              const isOpen = openMenu === grp;
              return (
                <div key={grp} className="relative">
                  <button
                    type="button"
                    onClick={() => setOpenMenu(isOpen ? null : grp)}
                    className="px-1.5 py-0.5 border font-bold cursor-pointer"
                    style={{
                      backgroundColor: isOpen ? palette.selectedBg : palette.canvas,
                      borderColor: isOpen ? palette.accent : palette.border,
                      color: isOpen ? palette.accent : palette.textBody,
                    }}
                  >
                    {label}
                  </button>
                  {isOpen && (
                    <div
                      className="absolute right-0 top-full mt-0.5 z-30 border min-w-[148px]"
                      style={{ backgroundColor: palette.header, borderColor: palette.accent }}
                    >
                      {DRAW_DROPDOWNS[grp].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setActiveTool(item.id);
                            setOpenMenu(null);
                          }}
                          className="block w-full text-left px-2 py-1 border-b cursor-pointer hover:opacity-90"
                          style={{
                            backgroundColor: activeTool === item.id ? palette.selectedBg : 'transparent',
                            borderColor: palette.divider,
                            color: activeTool === item.id ? palette.accent : palette.textBright,
                            fontSize: density.subText,
                          }}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <button
              type="button"
              onClick={() => setActiveTool('TEXT')}
              className="px-1.5 py-0.5 border font-bold cursor-pointer"
              style={{
                backgroundColor: activeTool === 'TEXT' ? palette.selectedBg : palette.canvas,
                borderColor: activeTool === 'TEXT' ? palette.accent : palette.border,
                color: activeTool === 'TEXT' ? palette.accent : palette.textLabel,
              }}
            >
              TEXT
            </button>
            <button
              type="button"
              onClick={() => setActiveTool('CURSOR')}
              className="px-1.5 py-0.5 border cursor-pointer"
              style={{ backgroundColor: palette.canvas, borderColor: palette.border, color: palette.textDim }}
              title="Reset drawing tools"
            >
              CLEAR
            </button>
          </div>
        </div>

        {/* Main Candlestick + Sub-panes Viewport */}
        <div className="flex-1 min-h-0 p-1 relative overflow-hidden">
          {renderMainChart()}
        </div>

        {/* Collapsible Bottom Drawer: SHAPE-DTW ANALOG TWINS */}
        <div className="shrink-0 border-t" style={{ borderColor: palette.border, backgroundColor: palette.panel }}>
          <button
            type="button"
            onClick={onToggleAnalog}
            className="w-full flex items-center justify-between px-2 cursor-pointer"
            style={{
              height: density.sectionHeaderH,
              backgroundColor: palette.strip,
              fontSize: density.headerText,
            }}
          >
            <span className="font-bold uppercase tracking-wider" style={{ color: palette.cyan }}>
              {analogOpen ? '▾' : '▸'} SHAPE-DTW ANALOG TWINS ({selectedStock.analogCount} MATCHES · WIN RATE{' '}
              {selectedStock.analogWinRate.toFixed(1)}%)
            </span>
            <span style={{ color: palette.textLabel }}>SHORTCUT [H]</span>
          </button>

          {analogOpen && (
            <div
              className="grid grid-cols-3 gap-px border-t kejora-tabular"
              style={{ backgroundColor: palette.divider, borderColor: palette.border, fontSize: density.subText }}
            >
              {[
                { twin: 'PGAS · 2024-05-14', sim: '94.2%', fwd20: '+11.8%', dd: '-2.4%' },
                { twin: 'MEDC · 2023-08-22', sim: '91.7%', fwd20: '+9.4%', dd: '-3.1%' },
                { twin: 'ELSA · 2025-02-10', sim: '89.5%', fwd20: '+6.2%', dd: '-1.9%' },
              ].map((a) => (
                <div key={a.twin} className="px-2 py-1.5" style={{ backgroundColor: palette.canvas }}>
                  <div className="flex justify-between font-bold">
                    <span style={{ color: palette.textBright }}>{a.twin}</span>
                    <span style={{ color: palette.cyan }}>DTW {a.sim}</span>
                  </div>
                  <div className="flex justify-between mt-0.5" style={{ color: palette.textLabel }}>
                    <span>
                      FWD 20D: <strong style={{ color: palette.up }}>{a.fwd20}</strong>
                    </span>
                    <span>
                      MAE: <strong style={{ color: palette.down }}>{a.dd}</strong>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* RIGHT PANE (326px): Decision Context, Trio Status, Optional IDX4 Card, Lot Calculator, GBDT-v4, AI Analysis */}
      <div
        className="min-w-0 min-h-0 flex flex-col overflow-y-auto kejora-scroll"
        style={{ backgroundColor: palette.panel }}
      >
        {/* Decision Context Strip */}
        <div
          className="px-2 py-1.5 border-b flex items-center justify-between shrink-0"
          style={{ backgroundColor: palette.strip, borderColor: palette.border, fontSize: density.headerText }}
        >
          <span className="font-bold uppercase" style={{ color: palette.accent }}>
            DECISION CONTEXT · {selectedStock.ticker}
          </span>
          <span style={{ color: palette.textLabel }}>EOD 2026-12-03</span>
        </div>

        {/* Trio Status */}
        <div
          className="grid grid-cols-3 gap-px border-b shrink-0 kejora-tabular"
          style={{ backgroundColor: palette.divider, borderColor: palette.border }}
        >
          <div className="p-1.5" style={{ backgroundColor: palette.canvas }}>
            <div style={{ fontSize: 8.5, color: palette.textLabel }}>STATUS POLA</div>
            <div
              className="font-bold truncate mt-0.5"
              style={{
                fontSize: density.subText,
                color:
                  selectedStock.setupStatus === 'CONFIRMED'
                    ? palette.up
                    : selectedStock.setupStatus === 'ALERT'
                      ? palette.down
                      : palette.warn,
              }}
            >
              {selectedStock.setupStatus === 'NONE' ? 'STANDBY' : selectedStock.setupStatus}
            </div>
          </div>
          <div className="p-1.5" style={{ backgroundColor: palette.canvas }}>
            <div style={{ fontSize: 8.5, color: palette.textLabel }}>KEKUATAN BUKTI</div>
            <div className="font-bold mt-0.5" style={{ fontSize: density.subText, color: palette.cyan }}>
              {selectedStock.mlProb >= 70 ? 'TINGGI' : selectedStock.mlProb >= 55 ? 'SEDANG' : 'LEMAH'} (
              {selectedStock.mlProb.toFixed(0)}%)
            </div>
          </div>
          <div className="p-1.5" style={{ backgroundColor: palette.canvas }}>
            <div style={{ fontSize: 8.5, color: palette.textLabel }}>SIZING EFEKTIF</div>
            <div className="font-bold mt-0.5" style={{ fontSize: density.subText, color: palette.accent }}>
              {Math.round(sizingFactor * 100)}% ({effectiveLots} LOT)
            </div>
          </div>
        </div>

        {/* OPTIONAL: Ultra-Compact IDX4 & β- Integration Card (when right_panel or both) */}
        {showRightIdx4 && (
          <div
            className="p-2 border-b shrink-0 kejora-tabular"
            style={{ backgroundColor: palette.selectedBg, borderColor: palette.accent }}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold uppercase" style={{ fontSize: density.headerText, color: palette.accent }}>
                IDX4 FUNDAMENTAL &amp; β- CONTEXT
              </span>
              <button
                type="button"
                onClick={onOpenQuantTab}
                className="px-1.5 py-0.5 border font-bold uppercase cursor-pointer"
                style={{
                  backgroundColor: palette.canvas,
                  borderColor: palette.accent,
                  color: palette.accent,
                  fontSize: 8.5,
                }}
              >
                QUANT LAB →
              </button>
            </div>

            <div className="grid grid-cols-3 gap-1.5 mt-1">
              <div className="px-1.5 py-1 border" style={{ backgroundColor: palette.canvas, borderColor: palette.border }}>
                <div style={{ fontSize: 8, color: palette.textLabel }}>IDX4 SCORE</div>
                <div
                  className="font-bold"
                  style={{
                    fontSize: density.cellText,
                    color:
                      selectedStock.idx4Score === null
                        ? palette.warn
                        : selectedStock.idx4Score >= 80
                          ? palette.up
                          : palette.down,
                  }}
                >
                  {selectedStock.idx4Score !== null ? selectedStock.idx4Score.toFixed(1) : 'FIN_EXEMPT'}
                </div>
              </div>
              <div className="px-1.5 py-1 border" style={{ backgroundColor: palette.canvas, borderColor: palette.border }}>
                <div style={{ fontSize: 8, color: palette.textLabel }}>
                  {selectedStock.quadrant === 'FIN_EXEMPT' ? 'ROE / PBV' : 'OCF / EBIT'}
                </div>
                <div className="font-bold" style={{ fontSize: density.subText, color: palette.textBright }}>
                  {selectedStock.quadrant === 'FIN_EXEMPT'
                    ? `${selectedStock.roe}% / ${selectedStock.pbv}x`
                    : `${selectedStock.ocfMe}% / ${selectedStock.ebitBev}%`}
                </div>
              </div>
              <div className="px-1.5 py-1 border" style={{ backgroundColor: palette.canvas, borderColor: palette.border }}>
                <div style={{ fontSize: 8, color: palette.textLabel }}>BETA β- / β+</div>
                <div className="font-bold" style={{ fontSize: density.subText }}>
                  <span style={{ color: palette.down }}>{selectedStock.betaDown.toFixed(2)}</span>
                  <span style={{ color: palette.textDim }}>/</span>
                  <span style={{ color: palette.up }}>{selectedStock.betaUp.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action Plan & IDX Lot Sizing Calculator */}
        <div className="p-2 border-b shrink-0 kejora-tabular" style={{ borderColor: palette.border }}>
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-bold uppercase" style={{ fontSize: density.headerText, color: palette.accent }}>
              ACTION PLAN &amp; IDX LOT SIZING
            </span>
            <span style={{ fontSize: density.headerText, color: palette.up }}>
              R:R {selectedStock.rr ? `${selectedStock.rr.toFixed(1)}x` : 'N/A'}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1 mb-2">
            <div className="p-1 border" style={{ backgroundColor: palette.canvas, borderColor: palette.divider }}>
              <div style={{ fontSize: 8, color: palette.textLabel }}>ENTRY</div>
              <div className="font-bold" style={{ fontSize: density.cellText, color: palette.accent }}>
                {formatRp(selectedStock.entryPrice)}
              </div>
            </div>
            <div className="p-1 border" style={{ backgroundColor: palette.canvas, borderColor: palette.divider }}>
              <div style={{ fontSize: 8, color: palette.textLabel }}>STOP LOSS</div>
              <div className="font-bold" style={{ fontSize: density.cellText, color: palette.down }}>
                {formatRp(selectedStock.stopLoss)}
              </div>
            </div>
            <div className="p-1 border" style={{ backgroundColor: palette.canvas, borderColor: palette.divider }}>
              <div style={{ fontSize: 8, color: palette.textLabel }}>TAKE PROFIT</div>
              <div className="font-bold" style={{ fontSize: density.cellText, color: palette.up }}>
                {formatRp(selectedStock.takeProfit)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1 mb-1.5" style={{ fontSize: density.subText }}>
            <label className="flex flex-col">
              <span style={{ fontSize: 8, color: palette.textLabel }}>MODAL (JUTA)</span>
              <input
                type="number"
                value={capitalM}
                onChange={(e) => setCapitalM(Math.max(1, Number(e.target.value)))}
                className="px-1 py-0.5 border outline-none"
                style={{ backgroundColor: palette.canvas, borderColor: palette.border, color: palette.textBright }}
              />
            </label>
            <label className="flex flex-col">
              <span style={{ fontSize: 8, color: palette.textLabel }}>RISK %</span>
              <input
                type="number"
                step="0.25"
                value={riskPct}
                onChange={(e) => setRiskPct(Math.max(0.25, Number(e.target.value)))}
                className="px-1 py-0.5 border outline-none"
                style={{ backgroundColor: palette.canvas, borderColor: palette.border, color: palette.textBright }}
              />
            </label>
            <label className="flex flex-col">
              <span style={{ fontSize: 8, color: palette.textLabel }}>MANUAL LOT</span>
              <input
                type="number"
                placeholder={`${effectiveLots}`}
                value={manualLots}
                onChange={(e) => setManualLots(e.target.value)}
                className="px-1 py-0.5 border outline-none"
                style={{ backgroundColor: palette.canvas, borderColor: palette.border, color: palette.accent }}
              />
            </label>
          </div>

          <div
            className="flex justify-between px-1.5 py-1 border"
            style={{ backgroundColor: palette.canvas, borderColor: palette.divider, fontSize: density.subText }}
          >
            <span style={{ color: palette.textLabel }}>
              SARAN {suggestedLots} · EFEKTIF <strong style={{ color: palette.accent }}>{activeLots} LOT</strong>
            </span>
            <span className="font-bold" style={{ color: palette.textBright }}>
              Rp {positionValM.toFixed(1)} Jt
            </span>
          </div>
        </div>

        {/* GBDT-v4 ML Scorer */}
        <div className="p-2 border-b shrink-0 kejora-tabular" style={{ borderColor: palette.border }}>
          <div className="flex items-center justify-between mb-1">
            <span className="font-bold uppercase" style={{ fontSize: density.headerText, color: palette.cyan }}>
              GBDT-v4 ML SCORER
            </span>
            <span className="font-bold" style={{ fontSize: density.cellText, color: selectedStock.mlProb >= 65 ? palette.up : palette.warn }}>
              P(WIN 20D) {selectedStock.mlProb.toFixed(1)}%
            </span>
          </div>
          <div className="h-2 w-full border mb-1" style={{ backgroundColor: palette.canvas, borderColor: palette.divider }}>
            <div
              className="h-full"
              style={{
                width: `${selectedStock.mlProb}%`,
                backgroundColor: selectedStock.mlProb >= 65 ? palette.up : palette.warn,
              }}
            />
          </div>
          <div className="flex justify-between" style={{ fontSize: 9, color: palette.textLabel }}>
            <span>VOL EXP: +0.28</span>
            <span>EMA ALIGN: +0.19</span>
            <span>REGIME: -0.07</span>
          </div>
        </div>

        {/* AI Chart Analysis */}
        <div className="p-2 border-b shrink-0" style={{ borderColor: palette.border }}>
          <div className="font-bold uppercase mb-1" style={{ fontSize: density.headerText, color: palette.cyan }}>
            ANALISIS STRUKTUR &amp; KONFLUENSI
          </div>
          <p className="leading-snug" style={{ fontSize: density.subText, color: palette.textBody }}>
            {selectedStock.aiNote}
          </p>
        </div>

        {/* IHSG & Macro 60D Drivers + Peer Lead-Lag */}
        <div className="p-2 shrink-0 kejora-tabular" style={{ fontSize: density.subText }}>
          <div className="font-bold uppercase mb-1" style={{ fontSize: density.headerText, color: palette.accent }}>
            IHSG &amp; MACRO 60D · PEER LEAD-LAG
          </div>
          <div className="flex justify-between py-0.5 border-b" style={{ borderColor: palette.divider }}>
            <span style={{ color: palette.textLabel }}>SENSITIVITAS ^JKSE</span>
            <span style={{ color: palette.textBright }}>
              β60D {selectedStock.beta60d.toFixed(2)} · R² {(selectedStock.r2Ihsg * 100).toFixed(0)}%
            </span>
          </div>
          <div className="flex justify-between py-0.5 border-b" style={{ borderColor: palette.divider }}>
            <span style={{ color: palette.textLabel }}>USD/IDR CORR (60D)</span>
            <span style={{ color: selectedStock.currency === 'USD' ? palette.up : palette.textBody }}>
              {selectedStock.currency === 'USD' ? '+0.42 (USD EARNER)' : '-0.18 (IDR DOM)'}
            </span>
          </div>
          <div className="flex justify-between py-0.5">
            <span style={{ color: palette.textLabel }}>PEER LEAD-LAG</span>
            <span style={{ color: palette.cyan }}>{selectedStock.peerLead}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
