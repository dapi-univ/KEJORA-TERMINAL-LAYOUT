import React, { useEffect, useRef, useState } from 'react';
import { BEI_STOCKS, IDX4_BREAKPOINTS } from '../../data/stocks';
import { DENSITY_TOKENS, TERMINAL_PALETTES } from '../../data/themes';
import { DateRangeKey, StudioConfig, WorkspaceTab } from '../../types/studio';
import { DemoWorkspace } from './DemoWorkspace';
import { QuantWorkspace } from './QuantWorkspace';
import { TermWorkspace } from './TermWorkspace';

interface KejoraTerminalProps {
  config: StudioConfig;
  selectedTicker: string;
  onSelectTicker: (ticker: string) => void;
  onChangeTab: (tab: WorkspaceTab) => void;
}

export const KejoraTerminal: React.FC<KejoraTerminalProps> = ({
  config,
  selectedTicker,
  onSelectTicker,
  onChangeTab,
}) => {
  const palette = TERMINAL_PALETTES[config.palette];
  const density = DENSITY_TOKENS[config.density];
  const cmdInputRef = useRef<HTMLInputElement | null>(null);

  const [cmdInput, setCmdInput] = useState('');
  const [dateRange, setDateRange] = useState<DateRangeKey>('6M');
  const [customFrom, setCustomFrom] = useState('2026-04-01');
  const [customTo, setCustomTo] = useState('2026-12-03');
  const [leftPaneHidden, setLeftPaneHidden] = useState(false);
  const [analogOpen, setAnalogOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState(
    `IDX4 SNAPSHOT: ${IDX4_BREAKPOINTS.snapshotDate} · ${IDX4_BREAKPOINTS.syncedCount}/${IDX4_BREAKPOINTS.totalIssuers} SYNCED`
  );
  const [dapiOpen, setDapiOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      if (e.key === '/') {
        e.preventDefault();
        cmdInputRef.current?.focus();
      } else if ((e.key === 'f' || e.key === 'F') && config.activeTab === 'TERM') {
        e.preventDefault();
        setLeftPaneHidden((v) => !v);
      } else if ((e.key === 'h' || e.key === 'H') && config.activeTab === 'TERM') {
        e.preventDefault();
        setAnalogOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [config.activeTab]);

  const selectedStock = BEI_STOCKS.find((s) => s.ticker === selectedTicker) ?? BEI_STOCKS[7]; // default PGAS

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = cmdInput.trim().toUpperCase();
    if (!raw) return;
    const matched = BEI_STOCKS.find((s) => s.ticker === raw || raw.includes(s.ticker));
    if (matched) {
      onSelectTicker(matched.ticker);
      setStatusMessage(`CMD EXECUTED: LOADED ${matched.ticker} (${matched.sector})`);
      setCmdInput('');
    } else if (raw.includes('QUANT')) {
      onChangeTab('QUANT');
      setStatusMessage('CMD EXECUTED: SWITCHED TO QUANT LAB');
      setCmdInput('');
    } else if (raw.includes('TERM')) {
      onChangeTab('TERM');
      setStatusMessage('CMD EXECUTED: SWITCHED TO TERM');
      setCmdInput('');
    } else {
      setStatusMessage(`CMD: "${raw}" — GUNAKAN TICKER SAMPEL (MIS. PGAS, ESSA, BSSR, BBCA)`);
    }
  };

  const triggerSyncFeedback = (action: string) => {
    const now = new Date().toTimeString().slice(0, 8);
    setStatusMessage(`${action} OK · ${now} WIB · ${IDX4_BREAKPOINTS.mysqlCount}/${IDX4_BREAKPOINTS.totalIssuers} EMITEN`);
  };

  return (
    <div
      className="kejora-terminal w-full h-full flex flex-col overflow-hidden select-none relative"
      style={{
        backgroundColor: palette.canvas,
        color: palette.textBody,
      }}
    >
      {/* 1. TOP COMMAND BAR (Height 28px, 3 columns) */}
      <div
        className="h-[28px] shrink-0 grid items-center border-b"
        style={{
          gridTemplateColumns: '295px 1fr auto',
          backgroundColor: palette.header,
          borderColor: palette.border,
        }}
      >
        {/* Left (295px): Command Input + GO */}
        <form
          onSubmit={handleCommandSubmit}
          className="flex items-center h-full border-r px-1.5 gap-1"
          style={{ borderColor: palette.border, backgroundColor: palette.canvas }}
        >
          <span className="font-bold" style={{ color: palette.accent, fontSize: 11 }}>
            &gt;
          </span>
          <input
            ref={cmdInputRef}
            type="text"
            value={cmdInput}
            onChange={(e) => setCmdInput(e.target.value)}
            placeholder="BBCA | GRP PRAJOGO | SCR FLAG | ADD"
            className="flex-1 min-w-0 bg-transparent outline-none uppercase"
            style={{ color: palette.textBright, fontSize: 10.5 }}
          />
          <button
            type="submit"
            className="px-1.5 h-[20px] font-bold uppercase cursor-pointer"
            style={{ backgroundColor: palette.accent, color: '#000000', fontSize: 9.5 }}
          >
            GO
          </button>
        </form>

        {/* Center (flex): Market Tape Live */}
        <div
          className="flex items-center gap-3 px-2.5 overflow-hidden whitespace-nowrap kejora-tabular"
          style={{ fontSize: 10 }}
        >
          <span>
            <strong style={{ color: palette.textBright }}>IHSG</strong>{' '}
            <strong style={{ color: palette.textBright }}>5,413.14</strong>{' '}
            <strong style={{ color: palette.down }}>-1.15%</strong>
          </span>
          <span style={{ color: palette.border }}>|</span>
          <span>
            <strong style={{ color: palette.textLabel }}>USD/IDR</strong>{' '}
            <strong style={{ color: palette.textBright }}>18,395</strong>{' '}
            <span style={{ color: palette.up }}>+0.60%</span>
          </span>
          <span style={{ color: palette.border }}>|</span>
          <span>
            <span style={{ color: palette.textLabel }}>STRUCT </span>
            <strong style={{ color: palette.warn }}>RECOVERY HH/HL (&lt;EMA50)</strong>
          </span>
          <span style={{ color: palette.border }}>|</span>
          <span>
            <span style={{ color: palette.textLabel }}>SUP/RES </span>
            <span style={{ color: palette.textBody }}>5,318 / 5,455</span>
          </span>
          <span style={{ color: palette.border }}>|</span>
          <span style={{ color: palette.textLabel }}>EOD {IDX4_BREAKPOINTS.eodDate}</span>
        </div>

        {/* Right (auto): Action Sync Buttons + MySQL Tag */}
        <div
          className="flex items-center gap-1 px-1.5 border-l h-full shrink-0"
          style={{ borderColor: palette.border }}
        >
          {['SYNC EOD', 'SYNC IDX4', 'MACRO', '1H', 'CSV FA'].map((btn) => (
            <button
              key={btn}
              type="button"
              onClick={() => triggerSyncFeedback(btn)}
              className="px-1.5 h-[20px] border font-bold uppercase cursor-pointer whitespace-nowrap"
              style={{
                backgroundColor: btn === 'SYNC IDX4' ? palette.selectedBg : palette.strip,
                borderColor: btn === 'SYNC IDX4' ? palette.accent : palette.border,
                color: btn === 'SYNC IDX4' ? palette.accent : palette.textBody,
                fontSize: 9,
              }}
            >
              {btn}
            </button>
          ))}
          <span
            className="ml-1 px-1.5 h-[20px] flex items-center border font-bold kejora-tabular whitespace-nowrap"
            style={{
              backgroundColor: palette.upBg,
              borderColor: palette.up,
              color: palette.up,
              fontSize: 9,
            }}
          >
            MYSQL: {IDX4_BREAKPOINTS.mysqlCount}/{IDX4_BREAKPOINTS.totalIssuers}
          </span>
        </div>
      </div>

      {/* 2. MAIN WORKSPACE (1fr height) */}
      <div className="flex-1 min-h-0 flex overflow-hidden">
        {/* FAR-LEFT VERTICAL ICON RAIL (42px fixed) */}
        <div
          className="w-[42px] shrink-0 flex flex-col justify-between border-r"
          style={{ backgroundColor: palette.rail, borderColor: palette.border }}
        >
          <div className="flex flex-col">
            {([
              { id: 'TERM' as WorkspaceTab, label: 'TERM', glyph: '▤' },
              { id: 'QUANT' as WorkspaceTab, label: 'QUANT', glyph: '◈' },
              { id: 'DEMO' as WorkspaceTab, label: 'DEMO', glyph: '⊞', badge: '3' },
            ]).map((item) => {
              const active = config.activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeTab(item.id)}
                  className="h-[52px] w-full flex flex-col items-center justify-center gap-0.5 border-b cursor-pointer relative"
                  style={{
                    backgroundColor: active ? palette.selectedBg : 'transparent',
                    borderColor: palette.divider,
                    borderLeft: active ? `2px solid ${palette.accent}` : '2px solid transparent',
                    color: active ? palette.accent : palette.textLabel,
                  }}
                >
                  <span style={{ fontSize: 13, lineHeight: 1 }}>{item.glyph}</span>
                  <span className="font-bold uppercase" style={{ fontSize: 8.5, letterSpacing: '0.03em' }}>
                    {item.label}
                  </span>
                  {item.badge && (
                    <span
                      className="absolute top-1 right-1 px-1 font-bold"
                      style={{
                        backgroundColor: palette.accent,
                        color: '#000000',
                        fontSize: 8,
                        lineHeight: '11px',
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Bottom LIVE indicator */}
          <div className="py-2 flex flex-col items-center gap-1 border-t" style={{ borderColor: palette.divider }}>
            <span
              className="w-2 h-2 block"
              style={{ backgroundColor: palette.up }}
              title="Feed EOD & IDX4 Aktif"
            />
            <span className="font-bold uppercase" style={{ fontSize: 8, color: palette.up }}>
              LIVE
            </span>
          </div>
        </div>

        {/* ACTIVE WORKSPACE CONTENT */}
        {config.activeTab === 'QUANT' && (
          <QuantWorkspace
            stocks={BEI_STOCKS}
            selectedStock={selectedStock}
            onSelectTicker={onSelectTicker}
            layoutVariant={config.quantLayout}
            vpvrStyle={config.vpvrStyle}
            palette={palette}
            density={density}
            showMedianBar={config.showMedianBar}
            showFinExemptBadge={config.showFinExemptBadge}
            highlightTechSetup={config.highlightTechSetup}
            dateRange={dateRange}
            onChangeDateRange={setDateRange}
            customFrom={customFrom}
            customTo={customTo}
            onChangeCustomFrom={setCustomFrom}
            onChangeCustomTo={setCustomTo}
            onOpenInTerm={(ticker) => {
              onSelectTicker(ticker);
              onChangeTab('TERM');
              setStatusMessage(`OPENED ${ticker} IN TERM WORKSPACE`);
            }}
          />
        )}

        {config.activeTab === 'TERM' && (
          <TermWorkspace
            stocks={BEI_STOCKS}
            selectedStock={selectedStock}
            onSelectTicker={onSelectTicker}
            integrationMode={config.termIntegration}
            palette={palette}
            density={density}
            showFinExemptBadge={config.showFinExemptBadge}
            highlightTechSetup={config.highlightTechSetup}
            leftPaneHidden={leftPaneHidden}
            onToggleLeftPane={() => setLeftPaneHidden((v) => !v)}
            analogOpen={analogOpen}
            onToggleAnalog={() => setAnalogOpen((v) => !v)}
            onOpenQuantTab={() => onChangeTab('QUANT')}
          />
        )}

        {config.activeTab === 'DEMO' && (
          <DemoWorkspace
            stocks={BEI_STOCKS}
            onOpenTickerInTerm={(ticker) => {
              onSelectTicker(ticker);
              onChangeTab('TERM');
            }}
            onOpenQuant={() => onChangeTab('QUANT')}
            palette={palette}
            density={density}
          />
        )}
      </div>

      {/* Inline Popover for ★ TOMBOL PRIBADI DAPI */}
      {dapiOpen && (
        <div
          className="absolute bottom-[24px] left-1/2 -translate-x-1/2 z-40 border w-[420px] p-2.5"
          style={{ backgroundColor: palette.header, borderColor: palette.accent }}
        >
          <div className="flex items-center justify-between pb-1.5 mb-2 border-b" style={{ borderColor: palette.border }}>
            <span className="font-bold uppercase" style={{ fontSize: 10.5, color: palette.accent }}>
              ★ PRESET PRIBADI DAPI · SHORTCUT RISET BEI
            </span>
            <button
              type="button"
              onClick={() => setDapiOpen(false)}
              className="px-1.5 border cursor-pointer font-bold"
              style={{ borderColor: palette.border, color: palette.textLabel, fontSize: 9.5 }}
            >
              TUTUP ✕
            </button>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {[
              { label: 'PGAS · QV + CUP-HDL', ticker: 'PGAS', note: 'IDX4 82.8 · Confirmed R:R 2.6' },
              { label: 'BSSR · EBIT 97% + ASC-TRI', ticker: 'BSSR', note: 'IDX4 89.8 · Defensif β- 0.38' },
              { label: 'HMSP · LOW BETA DEFENSIF', ticker: 'HMSP', note: 'IDX4 77.0 · β- 0.48 · BOX-BRK' },
              { label: 'BBCA · BENCHMARK BANK', ticker: 'BBCA', note: 'FIN_EXEMPT · ROE 21.2%' },
            ].map((p) => (
              <button
                key={p.ticker}
                type="button"
                onClick={() => {
                  onSelectTicker(p.ticker);
                  setDapiOpen(false);
                  setStatusMessage(`PRESET DAPI AKTIF: ${p.ticker} (${p.note})`);
                }}
                className="text-left p-1.5 border cursor-pointer"
                style={{ backgroundColor: palette.canvas, borderColor: palette.border }}
              >
                <div className="font-bold" style={{ fontSize: 10.5, color: palette.accent }}>
                  {p.label}
                </div>
                <div style={{ fontSize: 9.5, color: palette.textLabel }}>{p.note}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 3. BOTTOM STATUS BAR (Height 22px) */}
      <div
        className="h-[22px] shrink-0 grid items-center px-2 border-t kejora-tabular"
        style={{
          gridTemplateColumns: '1fr auto 1fr',
          backgroundColor: palette.header,
          borderColor: palette.border,
          fontSize: 9.5,
        }}
      >
        {/* Left: Keyboard shortcuts */}
        <div className="flex items-center gap-2.5 overflow-hidden whitespace-nowrap" style={{ color: palette.textLabel }}>
          <span>
            <strong style={{ color: palette.textBright }}>/</strong> CMD
          </span>
          <span>
            <strong style={{ color: palette.textBright }}>↑↓</strong> SWITCH
          </span>
          <span>
            <strong style={{ color: palette.textBright }}>1-5</strong> SCREENER
          </span>
          <span>
            <strong style={{ color: palette.textBright }}>F</strong> FULL CHART
          </span>
          <span>
            <strong style={{ color: palette.textBright }}>H</strong> ANALOGS
          </span>
        </div>

        {/* Center: Flat button ★ TOMBOL PRIBADI DAPI */}
        <button
          type="button"
          onClick={() => setDapiOpen((v) => !v)}
          className="px-2.5 h-[18px] border font-bold uppercase cursor-pointer whitespace-nowrap"
          style={{
            backgroundColor: dapiOpen ? palette.accent : palette.selectedBg,
            borderColor: palette.accent,
            color: dapiOpen ? '#000000' : palette.accent,
            fontSize: 9.5,
          }}
        >
          ★ TOMBOL PRIBADI DAPI
        </button>

        {/* Right: Sync status */}
        <div className="text-right truncate ml-2" style={{ color: palette.textLabel }}>
          {statusMessage}
        </div>
      </div>
    </div>
  );
};
