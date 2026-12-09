import React from 'react';
import {
  DENSITY_TOKENS,
  QUANT_LAYOUT_META,
  TERMINAL_PALETTES,
  TERM_INTEGRATION_META,
  VPVR_STYLE_META,
} from '../../data/themes';
import {
  DensityMode,
  PaletteId,
  QuantLayoutVariant,
  StudioConfig,
  TermIntegrationMode,
  VpvrStyle,
} from '../../types/studio';

interface ConfiguratorPanelProps {
  config: StudioConfig;
  onUpdate: (patch: Partial<StudioConfig>) => void;
  selectedTicker: string;
}

const MiniLayoutWireframe: React.FC<{ variant: QuantLayoutVariant; active: boolean }> = ({
  variant,
  active,
}) => {
  const stroke = active ? '#2563EB' : '#9CA3AF';
  const fillStrong = active ? '#DBEAFE' : '#F3F4F6';
  const fillSoft = active ? '#EFF6FF' : '#F9FAFB';

  if (variant === 'A') {
    return (
      <svg viewBox="0 0 64 40" className="w-14 h-9 shrink-0">
        <rect x="1" y="1" width="62" height="38" fill="#FFF" stroke={stroke} strokeWidth="1.2" />
        <rect x="3" y="3" width="26" height="34" fill={fillStrong} stroke={stroke} strokeWidth="0.9" />
        <rect x="31" y="3" width="15" height="15" fill={fillSoft} stroke={stroke} strokeWidth="0.9" />
        <rect x="48" y="3" width="13" height="15" fill={fillSoft} stroke={stroke} strokeWidth="0.9" />
        <rect x="31" y="20" width="30" height="17" fill={fillStrong} stroke={stroke} strokeWidth="0.9" />
      </svg>
    );
  }
  if (variant === 'B') {
    return (
      <svg viewBox="0 0 64 40" className="w-14 h-9 shrink-0">
        <rect x="1" y="1" width="62" height="38" fill="#FFF" stroke={stroke} strokeWidth="1.2" />
        <rect x="3" y="3" width="58" height="6" fill={fillSoft} stroke={stroke} strokeWidth="0.9" />
        <rect x="3" y="11" width="17" height="26" fill={fillSoft} stroke={stroke} strokeWidth="0.9" />
        <rect x="22" y="11" width="23" height="26" fill={fillStrong} stroke={stroke} strokeWidth="0.9" />
        <rect x="47" y="11" width="14" height="12" fill={fillSoft} stroke={stroke} strokeWidth="0.9" />
        <rect x="47" y="25" width="14" height="12" fill={fillSoft} stroke={stroke} strokeWidth="0.9" />
      </svg>
    );
  }
  if (variant === 'C') {
    return (
      <svg viewBox="0 0 64 40" className="w-14 h-9 shrink-0">
        <rect x="1" y="1" width="62" height="38" fill="#FFF" stroke={stroke} strokeWidth="1.2" />
        <rect x="3" y="3" width="58" height="17" fill={fillStrong} stroke={stroke} strokeWidth="0.9" />
        <rect x="3" y="22" width="17" height="15" fill={fillSoft} stroke={stroke} strokeWidth="0.9" />
        <rect x="22" y="22" width="16" height="15" fill={fillSoft} stroke={stroke} strokeWidth="0.9" />
        <rect x="40" y="22" width="21" height="15" fill={fillStrong} stroke={stroke} strokeWidth="0.9" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 40" className="w-14 h-9 shrink-0">
      <rect x="1" y="1" width="62" height="38" fill="#FFF" stroke={stroke} strokeWidth="1.2" />
      <rect x="3" y="3" width="36" height="23" fill={fillStrong} stroke={stroke} strokeWidth="0.9" />
      <rect x="3" y="28" width="36" height="9" fill={fillSoft} stroke={stroke} strokeWidth="0.9" />
      <rect x="41" y="3" width="20" height="19" fill={fillSoft} stroke={stroke} strokeWidth="0.9" />
      <rect x="41" y="24" width="20" height="13" fill={fillSoft} stroke={stroke} strokeWidth="0.9" />
    </svg>
  );
};

export const ConfiguratorPanel: React.FC<ConfiguratorPanelProps> = ({
  config,
  onUpdate,
  selectedTicker,
}) => {
  const activeLayout = QUANT_LAYOUT_META[config.quantLayout];

  return (
    <aside className="h-full bg-white border-l border-slate-200 flex flex-col min-h-0">
      {/* Sticky Panel Intro */}
      <div className="px-4 py-3 border-b border-slate-200 shrink-0 bg-slate-50/70">
        <div className="flex items-center justify-between">
          <h2 className="text-[13px] font-semibold text-slate-900 tracking-tight">
            Konfigurasi Tata Letak
          </h2>
          <span className="text-[11px] font-mono text-slate-500 tabular-nums">
            Emiten: {selectedTicker}
          </span>
        </div>
        <p className="text-[11.5px] text-slate-500 mt-0.5 leading-snug">
          Bandingkan arsitektur grid, kepadatan data, dan integrasi IDX4 secara langsung.
        </p>
      </div>

      {/* Scrollable Option Groups */}
      <div className="flex-1 min-h-0 overflow-y-auto studio-scroll divide-y divide-slate-200/80">
        {/* 1. Tab Pratinjau Aktif */}
        <section className="p-4">
          <div className="text-[11.5px] font-semibold text-slate-800 mb-2">
            1. Tab Pratinjau Aktif
          </div>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-md border border-slate-200/80">
            <button
              type="button"
              onClick={() => onUpdate({ activeTab: 'QUANT' })}
              className={`px-2.5 py-1.5 text-[11.5px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                config.activeTab === 'QUANT'
                  ? 'bg-white text-blue-700 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tab QUANT (Baru)
            </button>
            <button
              type="button"
              onClick={() => onUpdate({ activeTab: 'TERM' })}
              className={`px-2.5 py-1.5 text-[11.5px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                config.activeTab === 'TERM'
                  ? 'bg-white text-blue-700 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tab TERM (Utama + IDX4)
            </button>
          </div>
        </section>

        {/* 2. Varian Layout Tab QUANT */}
        <section className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11.5px] font-semibold text-slate-800">
              2. Varian Layout Tab QUANT
            </span>
            <span className="text-[10.5px] text-slate-500">4 Arsitektur</span>
          </div>
          <div className="space-y-2">
            {(['A', 'B', 'C', 'D'] as QuantLayoutVariant[]).map((code) => {
              const item = QUANT_LAYOUT_META[code];
              const active = config.quantLayout === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onUpdate({ quantLayout: code, activeTab: 'QUANT' })}
                  className={`w-full text-left p-2.5 rounded-md border transition-colors cursor-pointer flex items-start gap-2.5 ${
                    active
                      ? 'border-blue-600 bg-blue-50/40'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
                  }`}
                >
                  <MiniLayoutWireframe variant={code} active={active} />
                  <div className="min-w-0 flex-1">
                    <div
                      className={`text-[12px] font-semibold leading-tight ${
                        active ? 'text-blue-800' : 'text-slate-900'
                      }`}
                    >
                      {item.title}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                      {item.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 3. Integrasi ke Tab TERM Utama */}
        <section className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11.5px] font-semibold text-slate-800">
              3. Integrasi ke Tab TERM Utama
            </span>
            <span className="text-[10.5px] text-slate-500">
              {config.activeTab === 'TERM' ? 'Aktif' : 'Klik untuk pratinjau'}
            </span>
          </div>
          <div className="space-y-1.5">
            {(
              ['screener', 'right_panel', 'both', 'pure_tech'] as TermIntegrationMode[]
            ).map((mode) => {
              const meta = TERM_INTEGRATION_META[mode];
              const active = config.termIntegration === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => onUpdate({ termIntegration: mode, activeTab: 'TERM' })}
                  className={`w-full text-left px-2.5 py-2 rounded-md border transition-colors cursor-pointer ${
                    active
                      ? 'border-blue-600 bg-blue-50/40'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                        active ? 'border-blue-600' : 'border-slate-300'
                      }`}
                    >
                      {active && <span className="w-2 h-2 rounded-full bg-blue-600" />}
                    </span>
                    <span
                      className={`text-[11.5px] font-medium ${
                        active ? 'text-blue-800 font-semibold' : 'text-slate-800'
                      }`}
                    >
                      {meta.label}
                    </span>
                  </div>
                  <p className="text-[10.5px] text-slate-500 mt-0.5 pl-5 leading-snug">
                    {meta.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* 4. Gaya Tampilan VPVR / Distribusi Harga */}
        <section className="p-4">
          <div className="text-[11.5px] font-semibold text-slate-800 mb-2">
            4. Gaya Tampilan VPVR / Distribusi Harga
          </div>
          <div className="space-y-1.5">
            {(['overlay', 'histogram', 'dual'] as VpvrStyle[]).map((style) => {
              const active = config.vpvrStyle === style;
              return (
                <button
                  key={style}
                  type="button"
                  onClick={() => onUpdate({ vpvrStyle: style, activeTab: 'QUANT' })}
                  className={`w-full text-left px-2.5 py-1.5 rounded-md border text-[11.5px] transition-colors cursor-pointer flex items-center justify-between ${
                    active
                      ? 'border-blue-600 bg-blue-50/40 text-blue-800 font-semibold'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <span>{VPVR_STYLE_META[style].label}</span>
                  {active && <span className="text-[10px] font-mono text-blue-600">Aktif</span>}
                </button>
              );
            })}
          </div>
        </section>

        {/* 5. Kerapatan Visual (Density) */}
        <section className="p-4">
          <div className="text-[11.5px] font-semibold text-slate-800 mb-2">
            5. Kerapatan Visual (Density)
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {(['compact', 'balanced', 'spacious'] as DensityMode[]).map((d) => {
              const token = DENSITY_TOKENS[d];
              const active = config.density === d;
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => onUpdate({ density: d })}
                  className={`px-2 py-2 rounded-md border text-center transition-colors cursor-pointer ${
                    active
                      ? 'border-blue-600 bg-blue-50/50 text-blue-800'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div className="text-[11px] font-semibold leading-tight">{token.label}</div>
                  <div className="text-[10px] font-mono text-slate-500 mt-0.5 tabular-nums">
                    {token.scaleDesc}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 6. Palet Warna Terminal */}
        <section className="p-4">
          <div className="text-[11.5px] font-semibold text-slate-800 mb-2">
            6. Palet Warna Terminal
          </div>
          <div className="space-y-1.5">
            {(['obsidian', 'titanium', 'monochrome'] as PaletteId[]).map((pid) => {
              const pal = TERMINAL_PALETTES[pid];
              const active = config.palette === pid;
              return (
                <button
                  key={pid}
                  type="button"
                  onClick={() => onUpdate({ palette: pid })}
                  className={`w-full text-left px-2.5 py-2 rounded-md border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                    active
                      ? 'border-blue-600 bg-blue-50/40'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="min-w-0">
                    <div
                      className={`text-[11.5px] font-semibold truncate ${
                        active ? 'text-blue-800' : 'text-slate-800'
                      }`}
                    >
                      {pal.label}
                    </div>
                    <div className="text-[10px] font-mono text-slate-500 truncate mt-0.5">
                      {pal.subtitle}
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 shrink-0 border border-slate-300 p-0.5 bg-white">
                    {pal.swatches.map((hex, i) => (
                      <span
                        key={i}
                        className="w-3.5 h-3.5 block"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 7. Toggle Elemen Cepat */}
        <section className="p-4">
          <div className="text-[11.5px] font-semibold text-slate-800 mb-2.5">
            7. Toggle Elemen Cepat
          </div>
          <div className="space-y-2.5">
            {[
              {
                key: 'showMedianBar' as const,
                label: 'Tampilkan Breakpoint Median Bar',
                hint: 'Median MCap 9.46T · OCF/ME 11.26% · EBIT 16.49%',
                value: config.showMedianBar,
              },
              {
                key: 'showFinExemptBadge' as const,
                label: 'Tampilkan Badge FIN-EXEMPT Bank',
                hint: 'Penanda eksklusi sektor perbankan (BBCA ROE/PBV)',
                value: config.showFinExemptBadge,
              },
              {
                key: 'highlightTechSetup' as const,
                label: 'Highlight Irisan Setup Teknikal',
                hint: 'Sorot emiten IDX4 yang punya setup aktif KEJORA',
                value: config.highlightTechSetup,
              },
            ].map((item) => (
              <label
                key={item.key}
                className="flex items-start justify-between gap-3 cursor-pointer select-none"
              >
                <div className="min-w-0">
                  <div className="text-[11.5px] font-medium text-slate-800 leading-tight">
                    {item.label}
                  </div>
                  <div className="text-[10.5px] text-slate-500 mt-0.5 leading-snug">
                    {item.hint}
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={item.value}
                  onClick={() => onUpdate({ [item.key]: !item.value })}
                  className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer mt-0.5 ${
                    item.value ? 'bg-blue-600' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                      item.value ? 'translate-x-4.5' : 'translate-x-1'
                    }`}
                  />
                </button>
              </label>
            ))}
          </div>
        </section>

        {/* Live Grid Spec Summary */}
        <section className="p-4 bg-slate-50/80">
          <div className="text-[11px] font-semibold text-slate-700 mb-1.5">
            Ringkasan Proporsi Grid Aktif
          </div>
          <div className="text-[10.5px] font-mono text-slate-600 space-y-1 bg-white border border-slate-200 rounded p-2.5 leading-relaxed">
            <div>
              <span className="text-slate-400">Layout:</span> {activeLayout.short}
            </div>
            <div>
              <span className="text-slate-400">Grid:</span> {activeLayout.gridSpec}
            </div>
            <div>
              <span className="text-slate-400">Viewport:</span>{' '}
              {config.viewport === 'desktop' ? '1600×960' : '1366×768'}
            </div>
            <div>
              <span className="text-slate-400">VPVR:</span> {VPVR_STYLE_META[config.vpvrStyle].short}
            </div>
          </div>
        </section>
      </div>
    </aside>
  );
};
