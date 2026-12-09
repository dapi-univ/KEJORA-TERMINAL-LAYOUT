import React, { useMemo } from 'react';
import { computeVpvrAnalytics, formatRp } from '../../data/stocks';
import { DateRangeKey, DensityTokens, StockRecord, TerminalPalette, VpvrStyle } from '../../types/studio';

interface VpvrEntryZoneProps {
  stock: StockRecord;
  dateRange: DateRangeKey;
  onChangeDateRange: (r: DateRangeKey) => void;
  customFrom: string;
  customTo: string;
  onChangeCustomFrom: (v: string) => void;
  onChangeCustomTo: (v: string) => void;
  vpvrStyle: VpvrStyle;
  palette: TerminalPalette;
  density: DensityTokens;
  onOpenInTerm: (ticker: string) => void;
}

const RANGES: DateRangeKey[] = ['3M', '6M', '1Y', 'YTD', 'CUSTOM'];

export const VpvrEntryZone: React.FC<VpvrEntryZoneProps> = ({
  stock,
  dateRange,
  onChangeDateRange,
  customFrom,
  customTo,
  onChangeCustomFrom,
  onChangeCustomTo,
  vpvrStyle,
  palette,
  density,
  onOpenInTerm,
}) => {
  const stats = useMemo(
    () => computeVpvrAnalytics(stock, dateRange, customFrom, customTo),
    [stock, dateRange, customFrom, customTo]
  );

  const verdictColor =
    stats.verdictTone === 'up' ? palette.up : stats.verdictTone === 'down' ? palette.down : palette.warn;
  const verdictBg =
    stats.verdictTone === 'up' ? palette.upBg : stats.verdictTone === 'down' ? palette.downBg : palette.warnBg;

  const maxBinVol = Math.max(...stats.bins.map((b) => b.volume), 1);

  // Helper to render SVG Price Chart + VPVR Overlay
  const renderPriceOverlaySvg = () => {
    const W = 540;
    const H = 215;
    const padL = 8;
    const padR = 54;
    const padT = 12;
    const padB = 18;
    const chartW = W - padL - padR;
    const chartH = H - padT - padB;
    const priceSpan = Math.max(1, stats.maxPrice - stats.minPrice);

    const toY = (p: number) => padT + chartH - ((p - stats.minPrice) / priceSpan) * chartH;
    const bars = stats.bars;
    const stepX = chartW / Math.max(1, bars.length);

    // Value Area band
    const vahY = toY(stats.vah);
    const valY = toY(stats.val);
    const pocY = toY(stats.poc);
    const avwapY = toY(stats.avwap);
    const lastY = toY(stock.last);

    // Build close line & AVWAP line path
    const closePath = bars
      .map((b, idx) => `${idx === 0 ? 'M' : 'L'} ${(padL + idx * stepX + stepX / 2).toFixed(1)} ${toY(b.close).toFixed(1)}`)
      .join(' ');

    const vpvrMaxBarW = chartW * 0.28;

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full" preserveAspectRatio="none">
        <rect x={padL} y={padT} width={chartW} height={chartH} fill={palette.canvas} stroke={palette.divider} strokeWidth="1" />

        {/* Value Area 70% Shaded Band */}
        <rect
          x={padL}
          y={Math.min(vahY, valY)}
          width={chartW}
          height={Math.max(2, Math.abs(valY - vahY))}
          fill={palette.accent}
          opacity="0.08"
        />

        {/* Horizontal grid */}
        {[0.25, 0.5, 0.75].map((f) => {
          const y = padT + chartH * f;
          const p = stats.maxPrice - priceSpan * f;
          return (
            <g key={f}>
              <line x1={padL} y1={y} x2={padL + chartW} y2={y} stroke={palette.divider} strokeWidth="0.7" />
              <text x={W - 4} y={y + 3} textAnchor="end" fill={palette.textDim} fontSize="8">
                {formatRp(Math.round(p))}
              </text>
            </g>
          );
        })}

        {/* VPVR Right-Anchored Horizontal Bars */}
        {stats.bins.map((bin, idx) => {
          const yTop = toY(bin.priceHigh);
          const yBot = toY(bin.priceLow);
          const barH = Math.max(1.5, yBot - yTop - 1);
          const barW = (bin.volume / maxBinVol) * vpvrMaxBarW;
          const fill = bin.isPoc
            ? palette.accent
            : bin.inValueArea
              ? palette.cyan
              : palette.textDim;
          return (
            <rect
              key={idx}
              x={padL + chartW - barW}
              y={yTop + 0.5}
              width={barW}
              height={barH}
              fill={fill}
              opacity={bin.isPoc ? 0.75 : bin.inValueArea ? 0.34 : 0.22}
            />
          );
        })}

        {/* Candlesticks (or crisp OHLC bars) */}
        {bars.map((b, idx) => {
          const x = padL + idx * stepX + stepX / 2;
          const isUp = b.close >= b.open;
          const color = isUp ? palette.up : palette.down;
          const bodyTop = toY(Math.max(b.open, b.close));
          const bodyBot = toY(Math.min(b.open, b.close));
          const bw = Math.max(1.2, Math.min(4.5, stepX * 0.62));
          return (
            <g key={idx}>
              <line x1={x} y1={toY(b.high)} x2={x} y2={toY(b.low)} stroke={color} strokeWidth="0.8" opacity="0.8" />
              <rect
                x={x - bw / 2}
                y={bodyTop}
                width={bw}
                height={Math.max(1, bodyBot - bodyTop)}
                fill={color}
                opacity="0.88"
              />
            </g>
          );
        })}

        {/* Subtle close connector for clarity */}
        <path d={closePath} fill="none" stroke={palette.textBright} strokeWidth="0.6" opacity="0.28" />

        {/* VAH & VAL dashed lines */}
        <line x1={padL} y1={vahY} x2={padL + chartW} y2={vahY} stroke={palette.textLabel} strokeWidth="0.8" strokeDasharray="2,2" />
        <line x1={padL} y1={valY} x2={padL + chartW} y2={valY} stroke={palette.textLabel} strokeWidth="0.8" strokeDasharray="2,2" />

        {/* Anchored VWAP line */}
        <line x1={padL} y1={avwapY} x2={padL + chartW} y2={avwapY} stroke={palette.cyan} strokeWidth="1.2" strokeDasharray="4,2" />
        <rect x={padL + chartW + 1} y={avwapY - 6} width={52} height={12} fill={palette.strip} stroke={palette.cyan} strokeWidth="0.7" />
        <text x={W - 4} y={avwapY + 3} textAnchor="end" fill={palette.cyan} fontSize="7.5" fontWeight="bold">
          VW {formatRp(stats.avwap)}
        </text>

        {/* POC line */}
        <line x1={padL} y1={pocY} x2={padL + chartW} y2={pocY} stroke={palette.accent} strokeWidth="1.4" />
        <rect x={padL + chartW + 1} y={pocY - 6} width={52} height={12} fill={palette.selectedBg} stroke={palette.accent} strokeWidth="0.8" />
        <text x={W - 4} y={pocY + 3} textAnchor="end" fill={palette.accent} fontSize="7.5" fontWeight="bold">
          POC {formatRp(stats.poc)}
        </text>

        {/* Current Last Price marker */}
        <line x1={padL} y1={lastY} x2={padL + chartW} y2={lastY} stroke={palette.textBright} strokeWidth="0.9" strokeDasharray="1,2" />
        <rect x={padL + 2} y={Math.max(padT + 1, lastY - 6)} width={76} height={12} fill={palette.header} stroke={palette.textBright} strokeWidth="0.7" />
        <text x={padL + 5} y={Math.max(padT + 10, lastY + 3)} fill={palette.textBright} fontSize="7.5" fontWeight="bold">
          LAST {formatRp(stock.last)}
        </text>

        {/* Bottom Date labels */}
        <text x={padL + 2} y={H - 4} fill={palette.textDim} fontSize="7.5">
          {stats.fromDate}
        </text>
        <text x={padL + chartW / 2} y={H - 4} textAnchor="middle" fill={palette.textLabel} fontSize="7.5">
          ANCHORED VPVR ({stats.sampleDays}D · VA 70%: {formatRp(stats.val)}–{formatRp(stats.vah)})
        </text>
        <text x={padL + chartW} y={H - 4} textAnchor="end" fill={palette.textDim} fontSize="7.5">
          {stats.toDate}
        </text>
      </svg>
    );
  };

  // Helper to render Dedicated Horizontal Histogram
  const renderHistogramSvg = () => {
    const W = 540;
    const H = 215;
    const padL = 56;
    const padR = 92;
    const padT = 12;
    const padB = 18;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const priceSpan = Math.max(1, stats.maxPrice - stats.minPrice);
    const toY = (p: number) => padT + plotH - ((p - stats.minPrice) / priceSpan) * plotH;

    const pocY = toY(stats.poc);
    const avwapY = toY(stats.avwap);
    const lastY = toY(stock.last);
    const vahY = toY(stats.vah);
    const valY = toY(stats.val);

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full" preserveAspectRatio="none">
        <rect x={padL} y={padT} width={plotW} height={plotH} fill={palette.canvas} stroke={palette.divider} strokeWidth="1" />

        {/* Value Area band */}
        <rect
          x={padL}
          y={Math.min(vahY, valY)}
          width={plotW}
          height={Math.max(2, Math.abs(valY - vahY))}
          fill={palette.accent}
          opacity="0.08"
        />

        {/* Horizontal Buy/Sell Volume Bins */}
        {stats.bins.map((bin, idx) => {
          const yTop = toY(bin.priceHigh);
          const yBot = toY(bin.priceLow);
          const barH = Math.max(2, yBot - yTop - 1.2);
          const totalW = (bin.volume / maxBinVol) * plotW * 0.94;
          const buyW = totalW * (bin.buyVol / Math.max(1e-6, bin.volume));
          const sellW = totalW - buyW;
          return (
            <g key={idx}>
              <rect
                x={padL}
                y={yTop + 0.6}
                width={buyW}
                height={barH}
                fill={bin.isPoc ? palette.accent : bin.inValueArea ? palette.up : palette.textDim}
                opacity={bin.isPoc ? 0.92 : bin.inValueArea ? 0.62 : 0.32}
              />
              <rect
                x={padL + buyW}
                y={yTop + 0.6}
                width={sellW}
                height={barH}
                fill={bin.isPoc ? palette.accent : bin.inValueArea ? palette.down : palette.border}
                opacity={bin.isPoc ? 0.65 : bin.inValueArea ? 0.55 : 0.35}
              />
              {idx % 4 === 0 && (
                <text x={padL - 4} y={yTop + barH * 0.8} textAnchor="end" fill={palette.textLabel} fontSize="7.5">
                  {formatRp(Math.round(bin.priceMid))}
                </text>
              )}
            </g>
          );
        })}

        {/* Marker lines */}
        <line x1={padL} y1={pocY} x2={padL + plotW + 4} y2={pocY} stroke={palette.accent} strokeWidth="1.4" />
        <text x={padL + plotW + 6} y={pocY + 3} fill={palette.accent} fontSize="8" fontWeight="bold">
          POC {formatRp(stats.poc)}
        </text>

        <line x1={padL} y1={avwapY} x2={padL + plotW + 4} y2={avwapY} stroke={palette.cyan} strokeWidth="1.1" strokeDasharray="3,2" />
        <text x={padL + plotW + 6} y={avwapY + 3} fill={palette.cyan} fontSize="8" fontWeight="bold">
          AVWAP {formatRp(stats.avwap)}
        </text>

        <line x1={padL} y1={lastY} x2={padL + plotW + 4} y2={lastY} stroke={palette.textBright} strokeWidth="1.1" strokeDasharray="1,2" />
        <text x={padL + plotW + 6} y={lastY + 3} fill={palette.textBright} fontSize="8" fontWeight="bold">
          LAST {formatRp(stock.last)}
        </text>

        <text x={padL} y={H - 4} fill={palette.textLabel} fontSize="7.5">
          VOLUME-AT-PRICE HISTOGRAM (BUY / SELL SPLIT) · VA 70%: {formatRp(stats.val)} – {formatRp(stats.vah)}
        </text>
      </svg>
    );
  };

  return (
    <div
      className="flex flex-col h-full min-h-0 overflow-hidden"
      style={{ backgroundColor: palette.panel }}
    >
      {/* Top Header with Date Range Controls & OPEN IN TERM */}
      <div
        className="flex items-center justify-between shrink-0 px-2 border-b gap-2"
        style={{
          height: density.sectionHeaderH + 2,
          backgroundColor: palette.strip,
          borderColor: palette.border,
          fontSize: density.headerText,
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-bold uppercase tracking-wider truncate" style={{ color: palette.accent }}>
            ANCHORED VPVR &amp; ENTRY ZONE · {stock.ticker}
          </span>
          <span
            className="px-1.5 py-0.5 font-bold uppercase shrink-0"
            style={{ backgroundColor: verdictBg, color: verdictColor, fontSize: Math.max(8.5, density.headerText - 0.5) }}
          >
            {stats.verdict}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {RANGES.map((r) => {
            const active = dateRange === r;
            return (
              <button
                key={r}
                type="button"
                onClick={() => onChangeDateRange(r)}
                className="px-1.5 py-0.5 font-bold uppercase cursor-pointer border"
                style={{
                  backgroundColor: active ? palette.selectedBg : palette.canvas,
                  borderColor: active ? palette.accent : palette.border,
                  color: active ? palette.accent : palette.textLabel,
                  fontSize: Math.max(8.5, density.headerText),
                }}
              >
                {r}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => onOpenInTerm(stock.ticker)}
            className="ml-1 px-2 py-0.5 font-bold uppercase cursor-pointer border"
            style={{
              backgroundColor: palette.accent,
              borderColor: palette.accent,
              color: '#000000',
              fontSize: Math.max(8.5, density.headerText),
            }}
          >
            OPEN IN TERM →
          </button>
        </div>
      </div>

      {/* Optional Custom Date Picker Sub-bar */}
      {dateRange === 'CUSTOM' && (
        <div
          className="flex items-center gap-2 px-2 py-1 border-b shrink-0 kejora-tabular"
          style={{
            backgroundColor: palette.canvas,
            borderColor: palette.divider,
            fontSize: density.subText,
          }}
        >
          <span style={{ color: palette.textLabel }} className="uppercase font-bold">
            CUSTOM ANCHOR:
          </span>
          <input
            type="date"
            value={customFrom}
            onChange={(e) => onChangeCustomFrom(e.target.value)}
            className="px-1 py-0.5 border bg-transparent"
            style={{ borderColor: palette.border, color: palette.textBright, fontSize: density.subText }}
          />
          <span style={{ color: palette.textDim }}>→</span>
          <input
            type="date"
            value={customTo}
            onChange={(e) => onChangeCustomTo(e.target.value)}
            className="px-1 py-0.5 border bg-transparent"
            style={{ borderColor: palette.border, color: palette.textBright, fontSize: density.subText }}
          />
          <span className="ml-auto" style={{ color: palette.textLabel }}>
            {stats.sampleDays} HARI BURSA
          </span>
        </div>
      )}

      {/* Main Content Area depending on vpvrStyle */}
      <div className="flex-1 min-h-0 flex overflow-hidden">
        {/* Visual Chart / Histogram Area */}
        <div className={vpvrStyle === 'dual' ? 'flex-[1.35] min-w-0 p-1.5 flex flex-col' : 'flex-1 min-w-0 p-1.5 flex flex-col'}>
          <div className="flex-1 min-h-0">
            {vpvrStyle === 'histogram' ? renderHistogramSvg() : renderPriceOverlaySvg()}
          </div>

          {/* Percentile P10-P90 Track + Compact Level Strip (when not dual) */}
          {vpvrStyle !== 'dual' && (
            <div
              className="mt-1 pt-1 border-t grid grid-cols-6 gap-1.5 kejora-tabular shrink-0"
              style={{ borderColor: palette.divider, fontSize: density.subText }}
            >
              <div>
                <div style={{ fontSize: 8.5, color: palette.textLabel }}>POC (MODE VOL)</div>
                <div className="font-bold" style={{ color: palette.accent }}>
                  {formatRp(stats.poc)}{' '}
                  <span style={{ color: stats.distPocPct <= 0 ? palette.up : palette.textLabel, fontSize: 9 }}>
                    ({stats.distPocPct > 0 ? '+' : ''}
                    {stats.distPocPct}%)
                  </span>
                </div>
              </div>
              <div>
                <div style={{ fontSize: 8.5, color: palette.textLabel }}>ANCHORED VWAP</div>
                <div className="font-bold" style={{ color: palette.cyan }}>
                  {formatRp(stats.avwap)}{' '}
                  <span style={{ color: stats.distAvwapPct <= 0 ? palette.up : palette.textLabel, fontSize: 9 }}>
                    ({stats.distAvwapPct > 0 ? '+' : ''}
                    {stats.distAvwapPct}%)
                  </span>
                </div>
              </div>
              <div>
                <div style={{ fontSize: 8.5, color: palette.textLabel }}>VALUE AREA 70%</div>
                <div className="font-bold" style={{ color: palette.textBright }}>
                  {formatRp(stats.val)}–{formatRp(stats.vah)}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 8.5, color: palette.textLabel }}>MEDIAN (P50)</div>
                <div className="font-bold" style={{ color: palette.textBody }}>
                  {formatRp(stats.medianP50)}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 8.5, color: palette.textLabel }}>PERSENTIL P10–P90</div>
                <div className="font-bold" style={{ color: palette.textBright }}>
                  P{stats.percentileRank}{' '}
                  <span style={{ color: palette.textDim, fontSize: 9 }}>
                    ({formatRp(stats.p10)}–{formatRp(stats.p90)})
                  </span>
                </div>
              </div>
              <div>
                <div style={{ fontSize: 8.5, color: palette.textLabel }}>Z-SCORE ({dateRange})</div>
                <div
                  className="font-bold"
                  style={{ color: stats.zScore <= -0.35 ? palette.up : stats.zScore >= 0.75 ? palette.down : palette.warn }}
                >
                  {stats.zScore > 0 ? '+' : ''}
                  {stats.zScore.toFixed(2)}σ
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Dual Mode: Dedicated Statistical Entry Zone & Z-Score Side Matrix */}
        {vpvrStyle === 'dual' && (
          <div
            className="w-[215px] shrink-0 border-l p-2 flex flex-col justify-between overflow-y-auto kejora-scroll kejora-tabular"
            style={{ backgroundColor: palette.canvas, borderColor: palette.border, fontSize: density.subText }}
          >
            <div className="space-y-1.5">
              <div className="font-bold uppercase tracking-wider pb-1 border-b" style={{ color: palette.cyan, borderColor: palette.divider, fontSize: density.headerText }}>
                MATRIKS Z-SCORE &amp; DISTRIBUSI
              </div>

              <div className="flex justify-between">
                <span style={{ color: palette.textLabel }}>POC (Mode Vol)</span>
                <span className="font-bold" style={{ color: palette.accent }}>
                  {formatRp(stats.poc)} ({stats.distPocPct > 0 ? '+' : ''}{stats.distPocPct}%)
                </span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: palette.textLabel }}>Anchored VWAP</span>
                <span className="font-bold" style={{ color: palette.cyan }}>
                  {formatRp(stats.avwap)} ({stats.distAvwapPct > 0 ? '+' : ''}{stats.distAvwapPct}%)
                </span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: palette.textLabel }}>Value Area 70%</span>
                <span className="font-bold" style={{ color: palette.textBright }}>
                  {formatRp(stats.val)}–{formatRp(stats.vah)}
                </span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: palette.textLabel }}>Median (P50)</span>
                <span style={{ color: palette.textBody }}>{formatRp(stats.medianP50)}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: palette.textLabel }}>Band P10 / P90</span>
                <span style={{ color: palette.textBody }}>
                  {formatRp(stats.p10)} / {formatRp(stats.p90)}
                </span>
              </div>
            </div>

            {/* Visual Z-Score Gauge (-2σ to +2σ) */}
            <div className="pt-1.5 border-t" style={{ borderColor: palette.divider }}>
              <div className="flex justify-between mb-1">
                <span style={{ color: palette.textLabel }} className="uppercase font-bold">
                  Z-SCORE POSISI
                </span>
                <span
                  className="font-bold"
                  style={{ color: stats.zScore <= -0.35 ? palette.up : stats.zScore >= 0.75 ? palette.down : palette.warn }}
                >
                  {stats.zScore > 0 ? '+' : ''}{stats.zScore.toFixed(2)}σ · P{stats.percentileRank}
                </span>
              </div>
              <div className="h-2.5 w-full relative border" style={{ backgroundColor: palette.strip, borderColor: palette.border }}>
                <div className="absolute left-0 top-0 bottom-0 w-1/3" style={{ backgroundColor: palette.upBg }} />
                <div className="absolute right-0 top-0 bottom-0 w-1/3" style={{ backgroundColor: palette.downBg }} />
                <div className="absolute left-1/2 top-0 bottom-0 border-l" style={{ borderColor: palette.textDim }} />
                <div
                  className="absolute top-0 bottom-0 w-1.5"
                  style={{
                    left: `calc(${Math.max(2, Math.min(96, ((stats.zScore + 2) / 4) * 100))}% - 3px)`,
                    backgroundColor: palette.accent,
                  }}
                />
              </div>
              <div className="flex justify-between mt-0.5" style={{ fontSize: 8, color: palette.textDim }}>
                <span>-2σ DISC</span>
                <span>0σ FAIR</span>
                <span>+2σ EXT</span>
              </div>
            </div>

            <div
              className="px-1.5 py-1 border text-center font-bold uppercase"
              style={{
                backgroundColor: verdictBg,
                borderColor: verdictColor,
                color: verdictColor,
                fontSize: Math.max(8.5, density.headerText),
              }}
            >
              {stats.verdict}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
