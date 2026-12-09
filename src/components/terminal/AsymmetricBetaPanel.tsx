import React from 'react';
import { DensityTokens, StockRecord, TerminalPalette } from '../../types/studio';

interface AsymmetricBetaPanelProps {
  stock: StockRecord;
  palette: TerminalPalette;
  density: DensityTokens;
  horizontalStrip?: boolean;
}

export const AsymmetricBetaPanel: React.FC<AsymmetricBetaPanelProps> = ({
  stock,
  palette,
  density,
  horizontalStrip = false,
}) => {
  const maxScale = 1.6;
  const downWidth = Math.min(100, (stock.betaDown / maxScale) * 100);
  const upWidth = Math.min(100, (stock.betaUp / maxScale) * 100);
  const benchmarkPct = (1.0 / maxScale) * 100;

  const asymSpread = Number((stock.betaUp - stock.betaDown).toFixed(2));
  const isFavorable = asymSpread >= 0;
  const isDefensive = stock.betaDown < 0.7;

  const profileLabel = isDefensive
    ? 'DEFENSIF (β- RENDAH)'
    : isFavorable
      ? 'ASIMETRI POSITIF (β+ > β-)'
      : 'RENTAN KOREKSI (β- > β+)';
  const profileColor = isDefensive || isFavorable ? palette.up : palette.down;
  const profileBg = isDefensive || isFavorable ? palette.upBg : palette.downBg;

  if (horizontalStrip) {
    return (
      <div
        className="flex flex-col h-full min-h-0 overflow-hidden"
        style={{ backgroundColor: palette.panel }}
      >
        <div
          className="flex items-center justify-between shrink-0 px-2 border-b"
          style={{
            height: density.sectionHeaderH,
            backgroundColor: palette.strip,
            borderColor: palette.border,
            fontSize: density.headerText,
          }}
        >
          <span className="font-bold uppercase tracking-wider" style={{ color: palette.accent }}>
            ASYMMETRIC IHSG BETA (60D vs ^JKSE) · JIKA IHSG TURUN -1%, {stock.ticker} TURUN -{stock.betaDown.toFixed(2)}%
          </span>
          <span
            className="px-1.5 font-bold uppercase"
            style={{ backgroundColor: profileBg, color: profileColor, fontSize: density.headerText }}
          >
            {profileLabel}
          </span>
        </div>

        <div className="flex-1 min-h-0 grid grid-cols-12 gap-3 px-2.5 py-2 items-center">
          {/* Bars comparison */}
          <div className="col-span-6 flex flex-col gap-2">
            <div>
              <div className="flex justify-between mb-0.5 kejora-tabular" style={{ fontSize: density.subText }}>
                <span style={{ color: palette.down }} className="font-bold">
                  DOWNSIDE β- (SAAT IHSG -1%)
                </span>
                <span className="font-bold" style={{ color: palette.down }}>
                  -{stock.betaDown.toFixed(2)}%
                </span>
              </div>
              <div className="h-3.5 w-full relative border" style={{ backgroundColor: palette.canvas, borderColor: palette.divider }}>
                <div className="h-full transition-all duration-150" style={{ width: `${downWidth}%`, backgroundColor: palette.down }} />
                <div
                  className="absolute top-0 bottom-0 border-l border-dashed"
                  style={{ left: `${benchmarkPct}%`, borderColor: palette.textLabel }}
                  title="Benchmark 1.00x IHSG"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-0.5 kejora-tabular" style={{ fontSize: density.subText }}>
                <span style={{ color: palette.up }} className="font-bold">
                  UPSIDE β+ (SAAT IHSG +1%)
                </span>
                <span className="font-bold" style={{ color: palette.up }}>
                  +{stock.betaUp.toFixed(2)}%
                </span>
              </div>
              <div className="h-3.5 w-full relative border" style={{ backgroundColor: palette.canvas, borderColor: palette.divider }}>
                <div className="h-full transition-all duration-150" style={{ width: `${upWidth}%`, backgroundColor: palette.up }} />
                <div
                  className="absolute top-0 bottom-0 border-l border-dashed"
                  style={{ left: `${benchmarkPct}%`, borderColor: palette.textLabel }}
                />
              </div>
            </div>
          </div>

          {/* 4 Metric cells */}
          <div className="col-span-6 grid grid-cols-4 gap-1.5 kejora-tabular">
            <div className="p-1.5 border" style={{ backgroundColor: palette.canvas, borderColor: palette.divider }}>
              <div style={{ fontSize: density.headerText, color: palette.textLabel }}>BETA 60D</div>
              <div className="font-bold mt-0.5" style={{ fontSize: density.tickerText - 1, color: palette.textBright }}>
                {stock.beta60d.toFixed(2)}x
              </div>
            </div>
            <div className="p-1.5 border" style={{ backgroundColor: palette.canvas, borderColor: palette.divider }}>
              <div style={{ fontSize: density.headerText, color: palette.textLabel }}>R² vs IHSG</div>
              <div className="font-bold mt-0.5" style={{ fontSize: density.tickerText - 1, color: palette.cyan }}>
                {(stock.r2Ihsg * 100).toFixed(0)}%
              </div>
            </div>
            <div className="p-1.5 border" style={{ backgroundColor: palette.canvas, borderColor: palette.divider }}>
              <div style={{ fontSize: density.headerText, color: palette.textLabel }}>SPREAD β+/β-</div>
              <div
                className="font-bold mt-0.5"
                style={{ fontSize: density.tickerText - 1, color: isFavorable ? palette.up : palette.down }}
              >
                {asymSpread >= 0 ? '+' : ''}
                {asymSpread.toFixed(2)}
              </div>
            </div>
            <div className="p-1.5 border" style={{ backgroundColor: palette.canvas, borderColor: palette.divider }}>
              <div style={{ fontSize: density.headerText, color: palette.textLabel }}>5 HARI TERBURUK</div>
              <div className="font-bold mt-0.5" style={{ fontSize: density.tickerText - 1, color: palette.down }}>
                {stock.avgWorst5Ihsg.toFixed(2)}%
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex flex-col h-full min-h-0 overflow-hidden"
      style={{ backgroundColor: palette.panel }}
    >
      {/* Header */}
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
          ASYMMETRIC BETA (60D vs ^JKSE)
        </span>
        <span className="shrink-0 ml-1 kejora-tabular" style={{ color: palette.textLabel }}>
          R² {(stock.r2Ihsg * 100).toFixed(0)}%
        </span>
      </div>

      {/* Body */}
      <div className="flex-1 min-h-0 flex flex-col justify-between p-2 gap-2 overflow-y-auto kejora-scroll">
        {/* Analytical headline */}
        <div
          className="px-2 py-1.5 border flex items-center justify-between gap-2"
          style={{ backgroundColor: palette.canvas, borderColor: palette.divider }}
        >
          <div className="min-w-0">
            <div style={{ fontSize: density.headerText, color: palette.textLabel }} className="uppercase">
              JIKA IHSG TURUN -1.00%
            </div>
            <div className="font-bold kejora-tabular" style={{ fontSize: density.tickerText, color: palette.textBright }}>
              {stock.ticker}{' '}
              <span style={{ color: palette.down }}>-{stock.betaDown.toFixed(2)}%</span>
            </div>
          </div>
          <div
            className="px-1.5 py-0.5 font-bold uppercase text-right shrink-0"
            style={{
              backgroundColor: profileBg,
              color: profileColor,
              fontSize: Math.max(8.5, density.headerText),
            }}
          >
            {profileLabel}
          </div>
        </div>

        {/* Visual Bars: β- vs β+ */}
        <div className="flex flex-col gap-2">
          <div>
            <div className="flex items-center justify-between mb-0.5 kejora-tabular" style={{ fontSize: density.subText }}>
              <span className="font-bold" style={{ color: palette.down }}>
                β- DOWNSIDE (IHSG -1%)
              </span>
              <span className="font-bold" style={{ color: palette.down }}>
                {stock.betaDown.toFixed(2)}x
              </span>
            </div>
            <div className="h-4 w-full relative border" style={{ backgroundColor: palette.canvas, borderColor: palette.divider }}>
              <div
                className="h-full transition-all duration-150"
                style={{ width: `${downWidth}%`, backgroundColor: palette.down }}
              />
              <div
                className="absolute top-0 bottom-0 border-l border-dashed"
                style={{ left: `${benchmarkPct}%`, borderColor: palette.textLabel }}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-0.5 kejora-tabular" style={{ fontSize: density.subText }}>
              <span className="font-bold" style={{ color: palette.up }}>
                β+ UPSIDE (IHSG +1%)
              </span>
              <span className="font-bold" style={{ color: palette.up }}>
                {stock.betaUp.toFixed(2)}x
              </span>
            </div>
            <div className="h-4 w-full relative border" style={{ backgroundColor: palette.canvas, borderColor: palette.divider }}>
              <div
                className="h-full transition-all duration-150"
                style={{ width: `${upWidth}%`, backgroundColor: palette.up }}
              />
              <div
                className="absolute top-0 bottom-0 border-l border-dashed"
                style={{ left: `${benchmarkPct}%`, borderColor: palette.textLabel }}
              />
            </div>
            <div className="flex justify-between mt-0.5 kejora-tabular" style={{ fontSize: 8.5, color: palette.textDim }}>
              <span>0.00x</span>
              <span style={{ color: palette.textLabel }}>IHSG 1.00x</span>
              <span>1.60x</span>
            </div>
          </div>
        </div>

        {/* 4 compact KPI metrics */}
        <div
          className="grid grid-cols-2 gap-px border"
          style={{ backgroundColor: palette.divider, borderColor: palette.border }}
        >
          <div className="px-2 py-1" style={{ backgroundColor: palette.canvas }}>
            <div style={{ fontSize: density.headerText, color: palette.textLabel }}>BETA 60D TOTAL</div>
            <div className="font-bold kejora-tabular" style={{ fontSize: density.cellText, color: palette.textBright }}>
              {stock.beta60d.toFixed(2)}x
            </div>
          </div>
          <div className="px-2 py-1" style={{ backgroundColor: palette.canvas }}>
            <div style={{ fontSize: density.headerText, color: palette.textLabel }}>SPREAD (β+ - β-)</div>
            <div
              className="font-bold kejora-tabular"
              style={{ fontSize: density.cellText, color: isFavorable ? palette.up : palette.down }}
            >
              {asymSpread >= 0 ? '+' : ''}
              {asymSpread.toFixed(2)}
            </div>
          </div>
          <div className="px-2 py-1" style={{ backgroundColor: palette.canvas }}>
            <div style={{ fontSize: density.headerText, color: palette.textLabel }}>R² KORELASI ^JKSE</div>
            <div className="font-bold kejora-tabular" style={{ fontSize: density.cellText, color: palette.cyan }}>
              {stock.r2Ihsg.toFixed(2)} ({(stock.r2Ihsg * 100).toFixed(0)}%)
            </div>
          </div>
          <div className="px-2 py-1" style={{ backgroundColor: palette.canvas }}>
            <div style={{ fontSize: density.headerText, color: palette.textLabel }}>AVG 5 WORST IHSG</div>
            <div className="font-bold kejora-tabular" style={{ fontSize: density.cellText, color: palette.down }}>
              {stock.avgWorst5Ihsg.toFixed(2)}%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
