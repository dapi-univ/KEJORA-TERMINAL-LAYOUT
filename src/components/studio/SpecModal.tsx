import React from 'react';
import { Check, Copy, X } from 'lucide-react';

interface SpecModalProps {
  open: boolean;
  specText: string;
  copied: boolean;
  onCopy: () => void;
  onClose: () => void;
}

export const SpecModal: React.FC<SpecModalProps> = ({
  open,
  specText,
  copied,
  onCopy,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/45 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-lg max-w-2xl w-full overflow-hidden shadow-xl flex flex-col max-h-[82vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Spesifikasi Tata Letak KEJORA v2 (Siap Implementasi)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              JSON ringkasan pilihan aktif telah disalin ke clipboard untuk tim engineering.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-500 hover:text-slate-900 rounded hover:bg-slate-200/70 cursor-pointer"
            aria-label="Tutup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto flex-1 bg-slate-950 text-slate-100">
          <pre className="text-xs font-mono leading-relaxed whitespace-pre-wrap break-words">
            {specText}
          </pre>
        </div>

        <div className="px-4 py-3 border-t border-slate-200 bg-white flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Format JSON terstruktur · Proporsi grid, palet, density &amp; integrasi TERM
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 text-xs font-medium text-slate-700 border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer"
            >
              Tutup
            </button>
            <button
              type="button"
              onClick={onCopy}
              className="px-3.5 py-1.5 text-xs font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Tersalin ke Clipboard' : 'Salin Ulang JSON'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
