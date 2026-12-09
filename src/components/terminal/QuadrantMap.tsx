import React from 'react';
import { IDX4_BREAKPOINTS } from '../../data/stocks';
import { DensityTokens, StockRecord, TerminalPalette } from '../../types/studio';

interface QuadrantMapProps {
  stocks: StockRecord[];
  selectedTicker: string;
  onSelectTicker: (ticker: string) => void;
  palette: TerminalPalette;
  density: DensityTokens;
  showFinExemptBadge: boolean;
  highlightTechSetup: boolean;
  compact?: boolean;
}

export const QuadrantMap: React.FC<QuadrantMapProps> = ({
  stocks,
  selectedTicker,
  onSelectTicker,
  palette,
  density,
  showFinExemptBadge,
  highlightTechSetup,
  compact = false,
}) => {
  const activeStock = stocks.find((s) => s.ticker === selectedTicker) ?? stocks[0];

  // Plot coordinates domain: X = OCF/ME (-5% to 52%), Y = EBIT/BEV (-10% to 105%)
  const minX = -6;
  const maxX = 52;
  const minY = -12;
  const maxY = 108;

  const W = 400;
  const H = compact ? 186 : 220;
  const padL = 34;
  const padR = 14;
  const padT = 16;
  const padB = 24;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const toX = (v: number) => padL + ((Math.max(minX, Math.min(maxX, v)) - minX) / (maxX - minX)) * plotW;
  const toY = (v: number) => padT + plotH - ((Math.max(minY, Math.min(maxY, v)) - minY) / (maxY - minY)) * plotH;

  const medX = toX(IDX4_BREAKPOINTS.medianOcfMe);
  const medY = toY(IDX4_BREAKPOINTS.medianEbitBev);

  const plottable = stocks.filter((s) => s.ocfMe !== null && s.ebitBev !== null);
  const finExemptStocks = stocks.filter((s) => s.quadrant === 'FIN_EXEMPT');

  const getDotColor = (s: StockRecord) => {
    if (s.ticker === selectedTicker) return palette.accent;
    if (highlightTechSetup && s.setupStatus !== 'NONE') return palette.cyan;
    if (s.quadrant === 'QUALITY_VALUE') return palette.up;
    if (s.quadrant === 'CASH_BURN_TRAP') return palette.down;
    return palette.warn;
  };

  return (
    <div
      className="flex flex-col h-full min-h-0 overflow-hidden"
      style={{ backgroundColor: palette.panel }}
    >
      {/* Header strip */}
      <div
        className="flex items-center justify-between shrink-0 px-2 border-b"
        style={{
          height: density.sectionHeaderH,
          backgroundColor: palette.strip,
          borderColor: palette.border,
          fontSize: density.headerText,
        }}
      >
        <span className="font-bold uppercase tracking-wider truncate" style={{ color: palette.accent }}>
          IDX4 QUADRANT MAP · OCF/ME vs EBIT/BEV
        </span>
        <span className="shrink-0 ml-2 kejora-tabular" style={{ color: palette.textLabel }}>
          MED: {IDX4_BREAKPOINTS.medianOcfMe}% / {IDX4_BREAKPOINTS.medianEbitBev}%
        </span>
      </div>

      {/* SVG Scatter Area */}
      <div className="flex-1 min-h-0 relative flex flex-col justify-between p-1.5">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-full"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Canvas backdrop */}
          <rect x={padL} y={padT} width={plotW} height={plotH} fill={palette.canvas} stroke={palette.border} strokeWidth="1" />

          {/* Quadrant subtle tint fills */}
          <rect
            x={medX}
            y={padT}
            width={padL + plotW - medX}
            height={medY - padT}
            fill={palette.upBg}
            opacity="0.5"
          />
          <rect
            x={padL}
            y={medY}
            width={medX - padL}
            height={padT + plotH - medY}
            fill={palette.downBg}
            opacity="0.45"
          />

          {/* Grid lines */}
          {[0, 20, 40].map((gx) => (
            <line
              key={`gx-${gx}`}
              x1={toX(gx)}
              y1={padT}
              x2={toX(gx)}
              y2={padT + plotH}
              stroke={palette.divider}
              strokeWidth="1"
            />
          ))}
          {[0, 40, 80].map((gy) => (
            <line
              key={`gy-${gy}`}
              x1={padL}
              y1={toY(gy)}
              x2={padL + plotW}
              y2={toY(gy)}
              stroke={palette.divider}
              strokeWidth="1"
            />
          ))}

          {/* Breakpoint Median Lines */}
          <line
            x1={medX}
            y1={padT}
            x2={medX}
            y2={padT + plotH}
            stroke={palette.accent}
            strokeWidth="1"
            strokeDasharray="3,2"
            opacity="0.8"
          />
          <line
            x1={padL}
            y1={medY}
            x2={padL + plotW}
            y2={medY}
            stroke={palette.accent}
            strokeWidth="1"
            strokeDasharray="3,2"
            opacity="0.8"
          />

          {/* Quadrant Corner Labels */}
          <text x={padL + plotW - 4} y={padT + 10} textAnchor="end" fill={palette.up} fontSize="8" fontWeight="bold">
            QUALITY_VALUE
          </text>
          <text x={padL + 4} y={padT + 10} textAnchor="start" fill={palette.textLabel} fontSize="7.5" fontWeight="bold">
            GROWTH_QUAL
          </text>
          <text x={padL + plotW - 4} y={padT + plotH - 4} textAnchor="end" fill={palette.textLabel} fontSize="7.5" fontWeight="bold">
            VALUE_WEAK
          </text>
          <text x={padL + 4} y={padT + plotH - 4} textAnchor="start" fill={palette.down} fontSize="7.5" fontWeight="bold">
            CASH_BURN_TRAP
          </text>

          {/* Active stock crosshair */}
          {activeStock.ocfMe !== null && activeStock.ebitBev !== null && (
            <g>
              <line
                x1={toX(activeStock.ocfMe)}
                y1={padT}
                x2={toX(activeStock.ocfMe)}
                y2={padT + plotH}
                stroke={palette.accent}
                strokeWidth="0.75"
                opacity="0.55"
              />
              <line
                x1={padL}
                y1={toY(activeStock.ebitBev)}
                x2={padL + plotW}
                y2={toY(activeStock.ebitBev)}
                stroke={palette.accent}
                strokeWidth="0.75"
                opacity="0.55"
              />
            </g>
          )}

          {/* Plot points */}
          {plottable.map((s) => {
            const cx = toX(s.ocfMe!);
            const cy = toY(s.ebitBev!);
            const isSelected = s.ticker === selectedTicker;
            const radius = isSelected ? 5 : s.sizeBucket === 'BIG' ? 3.8 : 3;
            const fill = getDotColor(s);
            return (
              <g
                key={s.ticker}
                className="cursor-pointer"
                onClick={() => onSelectTicker(s.ticker)}
              >
                {isSelected && (
                  <rect
                    x={cx - 8}
                    y={cy - 8}
                    width={16}
                    height={16}
                    fill="none"
                    stroke={palette.accent}
                    strokeWidth="1.2"
                  />
                )}
                <circle
                  cx={cx}
                  cy={cy}
                  r={radius}
                  fill={fill}
                  stroke={palette.canvas}
                  strokeWidth="1"
                />
                <text
                  x={cx + (cx > W - 64 ? -6 : 6)}
                  y={cy + (cy < padT + 20 ? 9 : 3)}
                  textAnchor={cx > W - 64 ? 'end' : 'start'}
                  fill={isSelected ? palette.accent : palette.textBody}
                  fontSize={isSelected ? '9' : '7.5'}
                  fontWeight={isSelected ? 'bold' : 'normal'}
                >
                  {s.ticker}
                </text>
              </g>
            );
          })}

          {/* Axis ticks */}
          <text x={padL} y={H - 6} textAnchor="start" fill={palette.textDim} fontSize="7.5">
            -6%
          </text>
          <text x={medX} y={H - 6} textAnchor="middle" fill={palette.accent} fontSize="7.5" fontWeight="bold">
            11.3%
          </text>
          <text x={padL + plotW} y={H - 6} textAnchor="end" fill={palette.textDim} fontSize="7.5">
            OCF/ME 52% →
          </text>

          <text x={padL - 4} y={padT + 5} textAnchor="end" fill={palette.textDim} fontSize="7.5">
            108%
          </text>
          <text x={padL - 4} y={medY + 3} textAnchor="end" fill={palette.accent} fontSize="7.5" fontWeight="bold">
            16.5
          </text>
          <text x={padL - 4} y={padT + plotH} textAnchor="end" fill={palette.textDim} fontSize="7.5">
            -12%
          </text>
        </svg>

        {/* Bottom inline readout / FIN_EXEMPT callout */}
        <div
          className="flex items-center justify-between pt-1 mt-0.5 border-t shrink-0 gap-2"
          style={{ borderColor: palette.divider, fontSize: density.subText }}
        >
          {activeStock.quadrant === 'FIN_EXEMPT' ? (
            <div className="flex items-center gap-2 truncate">
              <span className="font-bold" style={{ color: palette.warn }}>
                {activeStock.ticker} [FIN_EXEMPT]
              </span>
              <span style={{ color: palette.textBody }}>
                ROE {activeStock.roe}% · PBV {activeStock.pbv}x (Eksklusi Bank)
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2 truncate kejora-tabular">
              <span className="font-bold" style={{ color: palette.accent }}>
                {activeStock.ticker}
              </span>
              <span style={{ color: palette.textLabel }}>OCF/ME</span>
              <span style={{ color: palette.textBright }}>{activeStock.ocfMe}%</span>
              <span style={{ color: palette.textLabel }}>EBIT/BEV</span>
              <span style={{ color: palette.textBright }}>{activeStock.ebitBev}%</span>
            </div>
          )}

          {showFinExemptBadge && finExemptStocks.length > 0 && (
            <button
              type="button"
              onClick={() => onSelectTicker(finExemptStocks[0].ticker)}
              className="px-1.5 py-0.5 border shrink-0 cursor-pointer font-bold uppercase"
              style={{
                backgroundColor: activeStock.ticker === 'BBCA' ? palette.warnBg : palette.strip,
                borderColor: activeStock.ticker === 'BBCA' ? palette.warn : palette.border,
                color: palette.warn,
                fontSize: Math.max(8.5, density.headerText - 0.5),
              }}
              title="Klik untuk melihat saham FIN_EXEMPT Bank"
            >
              FIN-EXEMPT: BBCA (ROE 21.2%)
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
