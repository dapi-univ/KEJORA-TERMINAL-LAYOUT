import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Maximize2, Minimize2, Monitor, Laptop, RotateCcw } from 'lucide-react';
import { ConfiguratorPanel } from './components/studio/ConfiguratorPanel';
import { SpecModal } from './components/studio/SpecModal';
import { KejoraTerminal } from './components/terminal/KejoraTerminal';
import { BEI_STOCKS } from './data/stocks';
import {
  DEFAULT_STUDIO_CONFIG,
  QUANT_LAYOUT_META,
  TERM_INTEGRATION_META,
  generateLayoutSpecJson,
} from './data/themes';
import { StudioConfig, WorkspaceTab } from './types/studio';

const VIEWPORT_DIMS = {
  desktop: { w: 1600, h: 960, label: 'Desktop 1600×960' },
  laptop: { w: 1366, h: 768, label: 'Laptop 1366×768' },
};

export default function App() {
  const [config, setConfig] = useState<StudioConfig>(DEFAULT_STUDIO_CONFIG);
  const [selectedTicker, setSelectedTicker] = useState<string>('PGAS');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [specModalOpen, setSpecModalOpen] = useState(false);

  // Measure preview stage so the exact 1600x960 or 1366x768 terminal frame scales crisply to fit
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stageSize, setStageSize] = useState({ w: 1000, h: 640 });

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const obs = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setStageSize({
          w: entry.contentRect.width,
          h: entry.contentRect.height,
        });
      }
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, [isFullscreen]);

  // Global keyboard shortcuts inside preview (ArrowUp/ArrowDown to switch stock)
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const idx = BEI_STOCKS.findIndex((s) => s.ticker === selectedTicker);
        const nextIdx =
          e.key === 'ArrowDown'
            ? (idx + 1) % BEI_STOCKS.length
            : (idx - 1 + BEI_STOCKS.length) % BEI_STOCKS.length;
        setSelectedTicker(BEI_STOCKS[nextIdx].ticker);
      } else if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedTicker, isFullscreen]);

  const targetDims = VIEWPORT_DIMS[config.viewport];

  // Compute clean scale factor with comfortable architectural frame padding
  const scale = useMemo(() => {
    const padX = isFullscreen ? 20 : 32;
    const padY = isFullscreen ? 20 : 48;
    const availW = Math.max(320, stageSize.w - padX);
    const availH = Math.max(240, stageSize.h - padY);
    return Math.min(1, availW / targetDims.w, availH / targetDims.h);
  }, [stageSize, targetDims, isFullscreen]);

  const specJson = useMemo(
    () => generateLayoutSpecJson(config, selectedTicker),
    [config, selectedTicker]
  );

  const handleUpdateConfig = (patch: Partial<StudioConfig>) => {
    setConfig((prev) => ({ ...prev, ...patch }));
  };

  const handleReset = () => {
    setConfig(DEFAULT_STUDIO_CONFIG);
    setSelectedTicker('PGAS');
  };

  const copySpecToClipboard = async (openModal = false) => {
    try {
      await navigator.clipboard.writeText(specJson);
    } catch {
      // Fallback textarea copy
      const ta = document.createElement('textarea');
      ta.value = specJson;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    if (openModal) setSpecModalOpen(true);
    window.setTimeout(() => setCopied(false), 2600);
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-[#F4F5F7] text-slate-900 overflow-hidden">
      {/* TOP STUDIO HEADER (Outside terminal preview) */}
      <header className="h-14 shrink-0 bg-white border-b border-slate-200 px-4 flex items-center justify-between gap-4 z-20">
        {/* Left: Brand Title & Subtitle */}
        <div className="min-w-0">
          <div className="flex items-baseline gap-2.5">
            <h1 className="text-[15px] font-bold tracking-tight text-slate-950 whitespace-nowrap">
              Studio Tata Letak KEJORA v2
            </h1>
            <span className="hidden lg:inline text-xs text-slate-500 whitespace-nowrap">
              Studio Interaktif · Eksplorasi Layout Terminal Saham BEI
            </span>
          </div>
          <div className="lg:hidden text-[11px] text-slate-500 truncate">
            Studio Interaktif · Eksplorasi Layout Terminal Saham BEI
          </div>
        </div>

        {/* Right: Viewport Toggle, Reset, Fullscreen, Primary Blue Copy Spec CTA */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Viewport segmented toggle */}
          <div className="flex items-center p-0.5 bg-slate-100 border border-slate-200 rounded-md">
            <button
              type="button"
              onClick={() => handleUpdateConfig({ viewport: 'desktop' })}
              className={`px-2.5 py-1 text-xs font-medium rounded flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                config.viewport === 'desktop'
                  ? 'bg-white text-slate-900 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              Desktop 1600×960
            </button>
            <button
              type="button"
              onClick={() => handleUpdateConfig({ viewport: 'laptop' })}
              className={`px-2.5 py-1 text-xs font-medium rounded flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                config.viewport === 'laptop'
                  ? 'bg-white text-slate-900 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Laptop className="w-3.5 h-3.5" />
              Laptop 1366×768
            </button>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Opsi
          </button>

          <button
            type="button"
            onClick={() => setIsFullscreen((v) => !v)}
            className={`px-2.5 py-1.5 text-xs font-medium border rounded-md transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              isFullscreen
                ? 'bg-slate-900 text-white border-slate-900 hover:bg-slate-800'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" />
                Keluar Penuh
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" />
                Layar Penuh
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => copySpecToClipboard(true)}
            className="px-3.5 py-1.5 text-xs font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Spec Tersalin!' : 'Salin Spec Layout'}
          </button>
        </div>
      </header>

      {/* MAIN 2-PANEL STUDIO BODY (Left ~72% Preview Frame | Right ~28% Configurator) */}
      <main className="flex-1 min-h-0 flex overflow-hidden">
        {/* LEFT PANE (~72% or 100% fullscreen): Interactive Terminal Preview Stage */}
        <section
          ref={stageRef}
          className={`${
            isFullscreen ? 'w-full' : 'w-[72%]'
          } h-full min-w-0 flex flex-col items-center justify-center relative overflow-hidden bg-[#E6E8EC]`}
          style={{
            backgroundImage: 'radial-gradient(#CBD5E1 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        >
          {/* Quiet Contextual Caption Strip above frame */}
          {!isFullscreen && (
            <div className="w-full px-4 pt-2 pb-1 flex items-center justify-between text-[11px] text-slate-600 shrink-0">
              <div className="flex items-center gap-2 truncate">
                <span className="font-semibold text-slate-800">
                  Pratinjau Interaktif · Tab {config.activeTab}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">
                  {config.activeTab === 'QUANT'
                    ? QUANT_LAYOUT_META[config.quantLayout].title
                    : config.activeTab === 'TERM'
                      ? TERM_INTEGRATION_META[config.termIntegration].label
                      : 'Paper Trading & 4-Stage Journal'}
                </span>
              </div>
              <div className="font-mono text-[10.5px] text-slate-500 shrink-0 tabular-nums">
                {targetDims.w}×{targetDims.h} · Skala {Math.round(scale * 100)}%
              </div>
            </div>
          )}

          {/* Scaled Viewport Wrapper */}
          <div className="flex-1 min-h-0 w-full flex items-center justify-center p-2">
            <div
              className="relative overflow-hidden border border-slate-400/80 bg-black"
              style={{
                width: targetDims.w * scale,
                height: targetDims.h * scale,
                boxShadow: '0 14px 36px -12px rgba(15, 23, 42, 0.28)',
              }}
            >
              <div
                style={{
                  width: targetDims.w,
                  height: targetDims.h,
                  transform: `scale(${scale})`,
                  transformOrigin: 'top left',
                }}
              >
                <KejoraTerminal
                  config={config}
                  selectedTicker={selectedTicker}
                  onSelectTicker={setSelectedTicker}
                  onChangeTab={(tab: WorkspaceTab) => handleUpdateConfig({ activeTab: tab })}
                />
              </div>
            </div>
          </div>
        </section>

        {/* RIGHT PANE (~28%): Clean Light Studio Configurator */}
        {!isFullscreen && (
          <div className="w-[28%] min-w-[310px] max-w-[440px] h-full min-h-0">
            <ConfiguratorPanel
              config={config}
              onUpdate={handleUpdateConfig}
              selectedTicker={selectedTicker}
            />
          </div>
        )}
      </main>

      {/* Exported Layout Spec Preview Modal */}
      <SpecModal
        open={specModalOpen}
        specText={specJson}
        copied={copied}
        onCopy={() => copySpecToClipboard(false)}
        onClose={() => setSpecModalOpen(false)}
      />
    </div>
  );
}
