import React, { useMemo, useState } from 'react';
import { formatRp } from '../../data/stocks';
import { DensityTokens, QuadrantType, StockRecord, TerminalPalette } from '../../types/studio';

interface Idx4TableProps {
  stocks: StockRecord[];
  selectedTicker: string;
  onSelectTicker: (ticker: string) => void;
  palette: TerminalPalette;
  density: DensityTokens;
  showFinExemptBadge: boolean;
  highlightTechSetup: boolean;
  mode: 'compact' | 'standard' | 'full';
}

type SortKey = 'idx4Score' | 'ocfMe' | 'ebitBev' | 'mcapT' | 'betaDown' | 'last';

export const Idx4Table: React.FC<Idx4TableProps> = ({
  stocks,
  selectedTicker,
  onSelectTicker,
  palette,
  density,
  showFinExemptBadge,
  highlightTechSetup,
  mode,
}) => {
  const [search, setSearch] = useState('');
  const [quadFilter, setQuadFilter] = useState<'ALL' | QuadrantType>('ALL');
  const [ccyFilter, setCcyFilter] = useState<'ALL' | 'IDR' | 'USD'>('ALL');
  const [setupOnly, setSetupOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortKey>('idx4Score');
  const [sortDir, setSortDir] = useState<'desc' | 'asc'>('desc');

  const toggleSort = (key: SortKey) => {
    if (sortBy === key) {
      setSortDir((d) => (d === 'desc' ? 'asc' : 'desc'));
    } else {
      setSortBy(key);
      setSortDir('desc');
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toUpperCase();
    return stocks
      .filter((s) => {
        if (!showFinExemptBadge && s.quadrant === 'FIN_EXEMPT' && quadFilter !== 'FIN_EXEMPT') {
          // Keep BBCA visible in table unless filtered out, just hide FIN_EXEMPT badge styling
        }
        if (q && !s.ticker.includes(q) && !s.sector.includes(q) && !s.name.toUpperCase().includes(q)) return false;
        if (quadFilter !== 'ALL' && s.quadrant !== quadFilter) return false;
        if (ccyFilter !== 'ALL' && s.currency !== ccyFilter) return false;
        if (setupOnly && s.setupStatus === 'NONE') return false;
        return true;
      })
      .sort((a, b) => {
        const av = (a[sortBy] ?? -999) as number;
        const bv = (b[sortBy] ?? -999) as number;
        return sortDir === 'desc' ? bv - av : av - bv;
      });
  }, [stocks, search, quadFilter, ccyFilter, setupOnly, sortBy, sortDir, showFinExemptBadge]);

  const sortIndicator = (key: SortKey) => (sortBy === key ? (sortDir === 'desc' ? '▼' : '▲') : '');

  const getQuadShort = (q: QuadrantType) => {
    if (q === 'QUALITY_VALUE') return 'QUAL_VAL';
    if (q === 'CASH_BURN_TRAP') return 'BURN_TRAP';
    if (q === 'FIN_EXEMPT') return 'FIN_EXEMPT';
    if (q === 'VALUE_WEAK') return 'VAL_WEAK';
    return 'GROW_QUAL';
  };

  const getQuadColor = (q: QuadrantType) => {
    if (q === 'QUALITY_VALUE') return palette.up;
    if (q === 'CASH_BURN_TRAP') return palette.down;
    if (q === 'FIN_EXEMPT') return palette.warn;
    return palette.cyan;
  };

  return (
    <div
      className="flex flex-col h-full min-h-0 overflow-hidden"
      style={{ backgroundColor: palette.panel }}
    >
      {/* Panel Header & Filter Toolbar */}
      <div
        className="flex items-center justify-between gap-2 px-2 border-b shrink-0"
        style={{
          height: density.sectionHeaderH + 2,
          backgroundColor: palette.strip,
          borderColor: palette.border,
          fontSize: density.headerText,
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-bold uppercase tracking-wider shrink-0" style={{ color: palette.accent }}>
            IDX4 FUNDAMENTAL SCREENER ({filtered.length}/{stocks.length})
          </span>
          {mode !== 'compact' && (
            <span className="truncate" style={{ color: palette.textLabel }}>
              Li, Wei &amp; Zhang (2026) · BEI
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="CARI TICKER..."
            className="px-1.5 py-0.5 border outline-none uppercase"
            style={{
              width: mode === 'compact' ? 84 : 112,
              backgroundColor: palette.canvas,
              borderColor: palette.border,
              color: palette.textBright,
              fontSize: density.subText,
            }}
          />
          {(['ALL', 'QUALITY_VALUE', 'CASH_BURN_TRAP'] as const).map((qf) => {
            const active = quadFilter === qf;
            const label = qf === 'ALL' ? 'ALL' : qf === 'QUALITY_VALUE' ? 'QV' : 'TRAP';
            return (
              <button
                key={qf}
                type="button"
                onClick={() => setQuadFilter(qf)}
                className="px-1.5 py-0.5 border font-bold uppercase cursor-pointer"
                style={{
                  backgroundColor: active ? palette.selectedBg : palette.canvas,
                  borderColor: active ? palette.accent : palette.border,
                  color: active ? palette.accent : palette.textLabel,
                  fontSize: density.headerText,
                }}
              >
                {label}
              </button>
            );
          })}
          {mode !== 'compact' && (
            <button
              type="button"
              onClick={() => setCcyFilter((c) => (c === 'ALL' ? 'USD' : c === 'USD' ? 'IDR' : 'ALL'))}
              className="px-1.5 py-0.5 border font-bold uppercase cursor-pointer"
              style={{
                backgroundColor: ccyFilter !== 'ALL' ? palette.selectedBg : palette.canvas,
                borderColor: ccyFilter !== 'ALL' ? palette.cyan : palette.border,
                color: ccyFilter !== 'ALL' ? palette.cyan : palette.textLabel,
                fontSize: density.headerText,
              }}
              title="Filter Mata Uang Laporan (Auto-FX)"
            >
              FX:{ccyFilter}
            </button>
          )}
          <button
            type="button"
            onClick={() => setSetupOnly((v) => !v)}
            className="px-1.5 py-0.5 border font-bold uppercase cursor-pointer"
            style={{
              backgroundColor: setupOnly ? palette.selectedBg : palette.canvas,
              borderColor: setupOnly ? palette.cyan : palette.border,
              color: setupOnly ? palette.cyan : palette.textLabel,
              fontSize: density.headerText,
            }}
          >
            SETUP
          </button>
        </div>
      </div>

      {/* Scrollable Data Table */}
      <div className="flex-1 min-h-0 overflow-auto kejora-scroll">
        <table className="w-full border-collapse kejora-tabular">
          <thead>
            <tr
              className="sticky top-0 z-10 border-b select-none"
              style={{
                backgroundColor: palette.header,
                borderColor: palette.border,
                color: palette.textLabel,
                fontSize: density.headerText,
                height: density.sectionHeaderH,
              }}
            >
              <th className="text-left font-bold uppercase px-1.5">TICK</th>
              {mode === 'full' && <th className="text-left font-bold uppercase px-1.5">SEKTOR</th>}
              {mode !== 'compact' && <th className="text-center font-bold uppercase px-1">CCY</th>}
              <th
                className="text-right font-bold uppercase px-1.5 cursor-pointer hover:underline"
                onClick={() => toggleSort('last')}
              >
                LAST {sortIndicator('last')}
              </th>
              {mode !== 'compact' && (
                <th
                  className="text-right font-bold uppercase px-1.5 cursor-pointer hover:underline"
                  onClick={() => toggleSort('mcapT')}
                >
                  MCAP {sortIndicator('mcapT')}
                </th>
              )}
              {mode === 'full' && <th className="text-right font-bold uppercase px-1.5">ADV</th>}
              <th
                className="text-right font-bold uppercase px-1.5 cursor-pointer hover:underline"
                onClick={() => toggleSort('ocfMe')}
              >
                OCF/ME {sortIndicator('ocfMe')}
              </th>
              <th
                className="text-right font-bold uppercase px-1.5 cursor-pointer hover:underline"
                onClick={() => toggleSort('ebitBev')}
              >
                EBIT/BEV {sortIndicator('ebitBev')}
              </th>
              <th
                className="text-right font-bold uppercase px-1.5 cursor-pointer hover:underline"
                onClick={() => toggleSort('idx4Score')}
              >
                IDX4 {sortIndicator('idx4Score')}
              </th>
              {mode !== 'compact' && <th className="text-left font-bold uppercase px-1.5">KUADRAN</th>}
              <th
                className="text-right font-bold uppercase px-1.5 cursor-pointer hover:underline"
                onClick={() => toggleSort('betaDown')}
              >
                β- {sortIndicator('betaDown')}
              </th>
              {mode === 'full' && <th className="text-right font-bold uppercase px-1.5">β+</th>}
              <th className="text-left font-bold uppercase px-1.5">SETUP KEJORA</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => {
              const isSelected = s.ticker === selectedTicker;
              const hasTech = s.setupStatus !== 'NONE';
              const rowBg = isSelected
                ? palette.selectedBg
                : highlightTechSetup && hasTech
                  ? palette.strip
                  : 'transparent';

              return (
                <tr
                  key={s.ticker}
                  onClick={() => onSelectTicker(s.ticker)}
                  className="cursor-pointer border-b transition-colors duration-75"
                  style={{
                    height: density.rowHeight,
                    backgroundColor: rowBg,
                    borderColor: palette.divider,
                    fontSize: density.cellText,
                    color: palette.textBody,
                  }}
                >
                  {/* Ticker with Bloomberg left active indicator */}
                  <td
                    className="px-1.5 font-bold whitespace-nowrap"
                    style={{
                      color: isSelected ? palette.accent : palette.textBright,
                      borderLeft: isSelected ? `2px solid ${palette.selectedBorder}` : '2px solid transparent',
                    }}
                  >
                    {s.ticker}
                    {mode === 'compact' && s.currency === 'USD' && (
                      <span className="ml-1 font-normal" style={{ fontSize: 8.5, color: palette.cyan }}>
                        $
                      </span>
                    )}
                  </td>

                  {mode === 'full' && (
                    <td className="px-1.5 whitespace-nowrap" style={{ color: palette.textLabel, fontSize: density.subText }}>
                      {s.sector}
                    </td>
                  )}

                  {mode !== 'compact' && (
                    <td className="px-1 text-center whitespace-nowrap">
                      <span
                        className="px-1 font-bold"
                        style={{
                          fontSize: Math.max(8.5, density.headerText),
                          color: s.currency === 'USD' ? palette.cyan : palette.textLabel,
                          backgroundColor: s.currency === 'USD' ? palette.canvas : 'transparent',
                        }}
                      >
                        {s.currency}
                      </span>
                    </td>
                  )}

                  <td className="px-1.5 text-right whitespace-nowrap font-bold" style={{ color: palette.textBright }}>
                    {formatRp(s.last)}
                  </td>

                  {mode !== 'compact' && (
                    <td className="px-1.5 text-right whitespace-nowrap" style={{ color: palette.textBody }}>
                      {s.mcapT.toFixed(1)}T
                    </td>
                  )}

                  {mode === 'full' && (
                    <td className="px-1.5 text-right whitespace-nowrap" style={{ color: palette.textLabel }}>
                      {s.advB.toFixed(1)}B
                    </td>
                  )}

                  {/* OCF/ME */}
                  <td
                    className="px-1.5 text-right whitespace-nowrap"
                    style={{
                      color:
                        s.ocfMe === null
                          ? palette.textDim
                          : s.ocfMe >= 11.26
                            ? palette.up
                            : palette.down,
                    }}
                  >
                    {s.ocfMe === null ? (showFinExemptBadge ? `ROE ${s.roe}%` : 'N/A') : `${s.ocfMe.toFixed(1)}%`}
                  </td>

                  {/* EBIT/BEV */}
                  <td
                    className="px-1.5 text-right whitespace-nowrap"
                    style={{
                      color:
                        s.ebitBev === null
                          ? palette.textDim
                          : s.ebitBev >= 16.49
                            ? palette.up
                            : palette.down,
                    }}
                  >
                    {s.ebitBev === null ? (showFinExemptBadge ? `PBV ${s.pbv}x` : 'N/A') : `${s.ebitBev.toFixed(1)}%`}
                  </td>

                  {/* IDX4 Score */}
                  <td className="px-1.5 text-right whitespace-nowrap font-bold">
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
                        {s.idx4Score.toFixed(1)}
                      </span>
                    ) : (
                      <span style={{ color: palette.warn }}>N/A</span>
                    )}
                  </td>

                  {mode !== 'compact' && (
                    <td className="px-1.5 whitespace-nowrap">
                      {s.quadrant === 'FIN_EXEMPT' && !showFinExemptBadge ? (
                        <span style={{ color: palette.textDim, fontSize: density.headerText }}>EXEMPT</span>
                      ) : (
                        <span
                          className="font-bold uppercase"
                          style={{
                            color: getQuadColor(s.quadrant),
                            fontSize: Math.max(8.5, density.headerText),
                          }}
                        >
                          {getQuadShort(s.quadrant)}
                        </span>
                      )}
                    </td>
                  )}

                  {/* Downside Beta β- */}
                  <td
                    className="px-1.5 text-right whitespace-nowrap font-bold"
                    style={{
                      color: s.betaDown <= 0.65 ? palette.up : s.betaDown >= 1.15 ? palette.down : palette.textBody,
                    }}
                  >
                    {s.betaDown.toFixed(2)}
                  </td>

                  {mode === 'full' && (
                    <td className="px-1.5 text-right whitespace-nowrap" style={{ color: palette.up }}>
                      {s.betaUp.toFixed(2)}
                    </td>
                  )}

                  {/* Technical Setup Intersection */}
                  <td className="px-1.5 whitespace-nowrap">
                    {hasTech ? (
                      <span
                        className="px-1 py-0.5 font-bold uppercase"
                        style={{
                          backgroundColor: highlightTechSetup
                            ? s.setupStatus === 'CONFIRMED'
                              ? palette.upBg
                              : s.setupStatus === 'ALERT'
                                ? palette.downBg
                                : palette.warnBg
                            : 'transparent',
                          color:
                            s.setupStatus === 'CONFIRMED'
                              ? palette.up
                              : s.setupStatus === 'ALERT'
                                ? palette.down
                                : palette.cyan,
                          fontSize: Math.max(8.5, density.headerText),
                        }}
                      >
                        {mode === 'full' ? s.setup : s.setupShort}
                        {mode !== 'full' && s.rr ? ` ${s.rr}R` : ''}
                      </span>
                    ) : (
                      <span style={{ color: palette.textDim, fontSize: density.subText }}>NO SETUP</span>
                    )}
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={13}
                  className="text-center py-6"
                  style={{ color: palette.textLabel, fontSize: density.cellText }}
                >
                  Tidak ada emiten yang cocok dengan filter aktif.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
