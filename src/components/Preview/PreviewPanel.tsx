import { useState } from 'react';
import { Printer, Settings2, FileText, Columns, ZoomIn, ZoomOut, Maximize } from 'lucide-react';
import { useResumeStore } from '@store/useResumeStore';
import { ResumeRenderer } from './ResumeRenderer';
import { usePdfExport } from '@hooks/usePdfExport';

export const PreviewPanel = () => {
  const activeTheme = useResumeStore((s) => s.activeTheme);
  const pageFormat  = useResumeStore((s) => s.pageFormat);
  const setTheme    = useResumeStore((s) => s.setTheme);
  const setFormat   = useResumeStore((s) => s.setPageFormat);
  const [zoom, setZoom] = useState(0.8);
  const { isExporting, exportPdf } = usePdfExport();

  const handleZoom = (delta: number) =>
    setZoom((prev) => Math.max(0.3, Math.min(2, prev + delta)));

  const pageSize = pageFormat === 'A4'
    ? { width: '210mm', height: '297mm' }
    : { width: '8.5in', height: '11in' };

  return (
    <div className="flex flex-col h-full bg-gray-950 text-gray-300 relative">

      {/* Toolbar */}
      <header className="h-16 border-b border-gray-800 flex items-center justify-between px-6 bg-gray-950/95 backdrop-blur z-20 print:hidden shadow-md">

        {/* Izquierda: modo ATS */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setTheme(activeTheme === 'ats' ? 'modern' : 'ats')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all ${
              activeTheme === 'ats'
                ? 'bg-red-900/30 border-red-500/50 text-red-200'
                : 'bg-gray-900 border-gray-700 text-gray-400 hover:text-white'
            }`}
          >
            {activeTheme === 'ats' ? <FileText size={16} /> : <Columns size={16} />}
            <span className="text-xs font-bold hidden xl:inline">
              {activeTheme === 'ats' ? 'MODO ROBOT' : 'MODO DISEÑO'}
            </span>
          </button>

          {/* Selector de tema */}
          <div className="hidden md:flex bg-gray-900 rounded-lg p-1 border border-gray-800">
            {(['modern', 'classic', 'minimal'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTheme(t)}
                className={`px-3 py-1 text-xs rounded-md transition-all capitalize ${
                  activeTheme === t
                    ? 'bg-gray-700 text-white shadow-sm font-medium'
                    : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Centro: zoom */}
        <div className="hidden lg:flex items-center gap-2 bg-gray-900 px-2 py-1 rounded-lg border border-gray-800">
          <button onClick={() => handleZoom(-0.1)} className="p-1 hover:text-white text-gray-500"><ZoomOut size={16} /></button>
          <span className="text-xs font-mono w-12 text-center">{(zoom * 100).toFixed(0)}%</span>
          <button onClick={() => handleZoom(0.1)}  className="p-1 hover:text-white text-gray-500"><ZoomIn  size={16} /></button>
          <div className="w-px h-4 bg-gray-700 mx-1" />
          <button onClick={() => setZoom(0.75)} className="p-1 hover:text-white text-gray-500" title="Ajustar"><Maximize size={14} /></button>
        </div>

        {/* Derecha: formato + exportar */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 bg-gray-900 px-3 py-1.5 rounded-lg border border-gray-800">
            <Settings2 size={14} className="text-gray-500" />
            <select
              value={pageFormat}
              onChange={(e) => setFormat(e.target.value as 'A4' | 'Letter')}
              className="bg-transparent text-xs text-gray-300 focus:outline-none cursor-pointer"
            >
              <option value="A4">A4 (210mm)</option>
              <option value="Letter">Carta (US)</option>
            </select>
          </div>

          <button
            onClick={() => exportPdf('resume-paper', 'cv')}
            disabled={isExporting}
            className="flex items-center gap-2 text-xs bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white px-4 py-2 rounded-lg font-bold transition-all shadow-lg shadow-blue-900/20 active:scale-95 group"
          >
            <Printer size={16} className="group-hover:animate-bounce" />
            <span className="hidden sm:inline">{isExporting ? 'Exportando…' : 'PDF'}</span>
          </button>
        </div>
      </header>

      {/* Canvas */}
      <div className="flex-1 overflow-auto p-8 flex justify-center items-start bg-gray-900/50 print:p-0 print:overflow-visible print:bg-white relative">
        <div
          className="absolute inset-0 z-0 opacity-20 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(#374151 1px, transparent 1px)', backgroundSize: '20px 20px' }}
        />

        <div
          id="print-area"
          style={{ transform: `scale(${zoom})`, transformOrigin: 'top center', transition: 'transform 0.2s ease-out' }}
          className="relative z-10"
        >
          <div
            id="resume-paper"
            className="bg-white text-black shadow-2xl origin-top relative print:shadow-none print:m-0"
            style={{ width: pageSize.width, minHeight: pageSize.height, padding: '12mm' }}
          >
            <ResumeRenderer />

            {/* Indicadores de salto de página */}
            <div className="absolute inset-0 pointer-events-none print:hidden overflow-hidden">
              {[1, 2, 3].map((page) => (
                <div
                  key={page}
                  className="absolute w-full border-b-2 border-dashed border-red-400/50 flex items-end justify-end pr-2"
                  style={{ top: `calc(${pageSize.height} * ${page})` }}
                >
                  <span className="text-[10px] font-mono text-red-400 bg-white/80 px-1 rounded -mb-2">
                    Fin de Página {page}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
