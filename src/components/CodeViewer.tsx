import React, { useState } from 'react';
import { 
  Copy, 
  Check, 
  Download, 
  FileCode, 
  Folder, 
  FolderOpen, 
  FileText, 
  Search, 
  FileDown, 
  ExternalLink,
  Archive,
  Layers
} from 'lucide-react';
import JSZip from 'jszip';
import { PROJECT_FILES, ProjectFile } from '../data/projectFiles';

export const CodeViewer: React.FC = () => {
  const [selectedFileId, setSelectedFileId] = useState<string>('home_screen');
  const [copiedFileId, setCopiedFileId] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState<boolean>(false);
  const [isZipping, setIsZipping] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>('');

  const selectedFile = PROJECT_FILES.find(f => f.id === selectedFileId) || PROJECT_FILES[0];

  const handleCopyCode = (file: ProjectFile) => {
    navigator.clipboard.writeText(file.content);
    setCopiedFileId(file.id);
    setTimeout(() => setCopiedFileId(null), 2200);
  };

  const handleDownloadSingleFile = (file: ProjectFile) => {
    const blob = new Blob([file.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopyAllProject = () => {
    const markdownContent = PROJECT_FILES.map(file => {
      return `### Archivo: \`${file.path}\`\n\`\`\`${file.language}\n${file.content}\n\`\`\`\n`;
    }).join('\n\n---\n\n');

    navigator.clipboard.writeText(markdownContent);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2500);
  };

  const handleDownloadZip = async () => {
    setIsZipping(true);
    try {
      const zip = new JSZip();

      // Add all files with exact relative paths
      PROJECT_FILES.forEach(file => {
        zip.file(file.path, file.content);
      });

      // Generate zip blob
      const content = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(content);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'miraiplay-flutter-tv-project.zip';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Error generating zip:', err);
    } finally {
      setIsZipping(false);
    }
  };

  const filteredFiles = PROJECT_FILES.filter(f => 
    f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.path.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full max-w-6xl flex flex-col gap-6">
      {/* Top action header */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 bg-[#141721] rounded-2xl border border-cyan-500/20 backdrop-blur">
        <div>
          <h2 className="text-white font-bold text-lg flex items-center gap-2">
            <Layers className="w-5 h-5 text-cyan-400" />
            <span>Código Fuente Completo MiraiPlay (Zero Placeholders)</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Todos los archivos listos para copiar, guardar o empaquetar para GitHub Actions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleCopyAllProject}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2 transition border border-slate-700"
          >
            {copiedAll ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-400" />}
            <span>{copiedAll ? '¡Copiado Todo!' : 'Copiar Todo (Markdown)'}</span>
          </button>

          <button
            onClick={handleDownloadZip}
            disabled={isZipping}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-[#0D0E12] text-xs font-black flex items-center gap-2 transition shadow-lg shadow-cyan-500/20 disabled:opacity-50"
          >
            <Archive className="w-4 h-4" />
            <span>{isZipping ? 'Generando ZIP...' : 'Descargar Proyecto Completo (.ZIP)'}</span>
          </button>
        </div>
      </div>

      {/* Main split: File tree & Code editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* File tree sidebar (Col 4) */}
        <div className="lg:col-span-4 bg-[#141721] rounded-2xl p-4 border border-slate-800 flex flex-col gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Buscar archivo..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-[#0D0E12] border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-cyan-400"
            />
          </div>

          <div className="space-y-1.5 max-h-[560px] overflow-y-auto pr-1">
            {filteredFiles.map(file => {
              const isSelected = file.id === selectedFileId;
              return (
                <button
                  key={file.id}
                  onClick={() => setSelectedFileId(file.id)}
                  className={`w-full text-left p-3 rounded-xl transition flex flex-col gap-1 border ${
                    isSelected
                      ? 'bg-cyan-950/40 border-cyan-400 text-white'
                      : 'bg-[#0D0E12]/60 border-transparent text-slate-400 hover:bg-[#0D0E12] hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold flex items-center gap-2">
                      <FileCode className={`w-3.5 h-3.5 ${isSelected ? 'text-cyan-400' : 'text-slate-500'}`} />
                      <span className={isSelected ? 'text-cyan-300' : 'text-slate-300'}>{file.name}</span>
                    </span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded uppercase font-mono bg-slate-800 text-slate-400">
                      {file.language}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-slate-500 truncate">
                    {file.path}
                  </span>
                  <p className="text-[11px] text-slate-400 line-clamp-1">
                    {file.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Code viewer display (Col 8) */}
        <div className="lg:col-span-8 bg-[#141721] rounded-2xl border border-slate-800 overflow-hidden flex flex-col shadow-2xl">
          {/* Header */}
          <div className="bg-[#0D0E12] px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
              <span className="font-mono text-xs text-white font-bold">{selectedFile.path}</span>
              <span className="text-[10px] text-slate-500">
                ({selectedFile.content.split('\n').length} líneas)
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleCopyCode(selectedFile)}
                className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition"
              >
                {copiedFileId === selectedFile.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">¡Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                    <span>Copiar</span>
                  </>
                )}
              </button>

              <button
                onClick={() => handleDownloadSingleFile(selectedFile)}
                className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition"
                title="Descargar este archivo"
              >
                <Download className="w-3.5 h-3.5 text-slate-400" />
                <span>Descargar</span>
              </button>
            </div>
          </div>

          {/* Description banner */}
          <div className="bg-[#181d2a] px-4 py-2 border-b border-slate-800/80 text-xs text-cyan-200/90 flex items-center gap-2">
            <FileText className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
            <span>{selectedFile.description}</span>
          </div>

          {/* Code text content */}
          <div className="bg-[#090a0e] p-4 overflow-x-auto max-h-[580px] overflow-y-auto">
            <pre className="font-mono text-xs text-slate-300 leading-relaxed">
              {selectedFile.content.split('\n').map((line, index) => (
                <div key={index} className="table-row hover:bg-slate-900/60 transition-colors">
                  <span className="table-cell select-none pr-4 text-right text-slate-600 text-[11px] w-10">
                    {index + 1}
                  </span>
                  <span className="table-cell whitespace-pre">{line}</span>
                </div>
              ))}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
