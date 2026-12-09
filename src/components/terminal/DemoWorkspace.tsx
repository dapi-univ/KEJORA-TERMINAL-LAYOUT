import React from 'react';
import { formatRp } from '../../data/stocks';
import { DensityTokens, StockRecord, TerminalPalette } from '../../types/studio';

interface DemoWorkspaceProps {
  stocks: StockRecord[];
  onOpenTickerInTerm: (ticker: string) => void;
  onOpenQuant: () => void;
  palette: TerminalPalette;
  density: DensityTokens;
}

const OPEN_POSITIONS = [
  { ticker: 'PGAS', stage: '3 · MANAGE', entry: 1555, lots: 120, sl: 1515, tp: 1820, idx4: 82.8 },
  { ticker: 'BSSR', stage: '2 · ENTRY', entry: 4910, lots: 40, sl: 4780, tp: 6020, idx4: 89.8 },
  { ticker: 'HMSP', stage: '3 · MANAGE', entry: 660, lots: 250, sl: 640, tp: 750, idx4: 77.0 },
];

export const DemoWorkspace: React.FC<DemoWorkspaceProps> = ({
  stocks,
  onOpenTickerInTerm,
  onOpenQuant,
  palette,
  density,
}) => {
  return (
    <div
      className="flex-1 min-w-0 min-h-0 flex flex-col overflow-hidden p-3 gap-3"
      style={{ backgroundColor: palette.canvas }}
    >
      <div
        className="flex items-center justify-between px-3 py-2 border"
        style={{ backgroundColor: palette.strip, borderColor: palette.border }}
      >
        <div>
          <div className="font-bold uppercase" style={{ fontSize: density.cellText, color: palette.accent }}>
            PAPER TRADING &amp; 4-STAGE FORWARD JOURNAL (DEMO)
          </div>
          <div style={{ fontSize: density.subText, color: palette.textLabel }}>
            3 Posisi Aktif · Alur 4 Tahap: 1. SCAN → 2. ENTRY → 3. MANAGE → 4. REVIEW
          </div>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={onOpenQuant}
            className="px-2 py-1 border font-bold uppercase cursor-pointer"
            style={{
              backgroundColor: palette.canvas,
              borderColor: palette.cyan,
              color: palette.cyan,
              fontSize: density.headerText,
            }}
          >
            KEMBALI KE QUANT
          </button>
        </div>
      </div>

      <div className="border flex-1 min-h-0 overflow-auto kejora-scroll" style={{ backgroundColor: palette.panel, borderColor: palette.border }}>
        <table className="w-full border-collapse kejora-tabular">
          <thead>
            <tr
              className="border-b"
              style={{
                backgroundColor: palette.header,
                borderColor: palette.border,
                color: palette.textLabel,
                fontSize: density.headerText,
                height: density.sectionHeaderH + 4,
              }}
            >
              <th className="text-left px-2.5">TICKER</th>
              <th className="text-left px-2.5">STAGE</th>
              <th className="text-right px-2.5">LOTS</th>
              <th className="text-right px-2.5">ENTRY</th>
              <th className="text-right px-2.5">LAST</th>
              <th className="text-right px-2.5">UNREALIZED P/L</th>
              <th className="text-right px-2.5">SL / TP</th>
              <th className="text-right px-2.5">IDX4</th>
              <th className="text-right px-2.5">AKSI</th>
            </tr>
          </thead>
          <tbody>
            {OPEN_POSITIONS.map((pos) => {
              const st = stocks.find((s) => s.ticker === pos.ticker);
              const last = st?.last ?? pos.entry;
              const pnlRp = (last - pos.entry) * pos.lots * 100;
              const pnlPct = ((last - pos.entry) / pos.entry) * 100;
              return (
                <tr
                  key={pos.ticker}
                  className="border-b"
                  style={{
                    borderColor: palette.divider,
                    height: density.rowHeight + 8,
                    fontSize: density.cellText,
                    color: palette.textBody,
                  }}
                >
                  <td className="px-2.5 font-bold" style={{ color: palette.accent }}>
                    {pos.ticker}
                  </td>
                  <td className="px-2.5 font-bold" style={{ color: palette.cyan }}>
                    {pos.stage}
                  </td>
                  <td className="px-2.5 text-right">{pos.lots}</td>
                  <td className="px-2.5 text-right">{formatRp(pos.entry)}</td>
                  <td className="px-2.5 text-right font-bold" style={{ color: palette.textBright }}>
                    {formatRp(last)}
                  </td>
                  <td
                    className="px-2.5 text-right font-bold"
                    style={{ color: pnlRp >= 0 ? palette.up : palette.down }}
                  >
                    {pnlRp >= 0 ? '+' : ''}Rp {formatRp(pnlRp)} ({pnlPct >= 0 ? '+' : ''}
                    {pnlPct.toFixed(2)}%)
                  </td>
                  <td className="px-2.5 text-right">
                    <span style={{ color: palette.down }}>{formatRp(pos.sl)}</span> /{' '}
                    <span style={{ color: palette.up }}>{formatRp(pos.tp)}</span>
                  </td>
                  <td className="px-2.5 text-right font-bold" style={{ color: palette.up }}>
                    {pos.idx4.toFixed(1)}
                  </td>
                  <td className="px-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => onOpenTickerInTerm(pos.ticker)}
                      className="px-2 py-0.5 border font-bold uppercase cursor-pointer"
                      style={{
                        backgroundColor: palette.selectedBg,
                        borderColor: palette.accent,
                        color: palette.accent,
                        fontSize: density.headerText,
                      }}
                    >
                      CHART →
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
