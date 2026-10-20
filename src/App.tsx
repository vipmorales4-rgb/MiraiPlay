/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Tv, 
  Code2, 
  ShieldCheck, 
  GitBranch, 
  Download, 
  Copy, 
  Check, 
  ExternalLink,
  Layers,
  Sparkles,
  Smartphone,
  PlaySquare
} from 'lucide-react';
import JSZip from 'jszip';
import { TvSimulator } from './components/TvSimulator';
import { CodeViewer } from './components/CodeViewer';
import { AdBlockTester } from './components/AdBlockTester';
import { GitHubActionsGuide } from './components/GitHubActionsGuide';
import { PROJECT_FILES } from './data/projectFiles';

type ActiveTab = 'simulator' | 'code' | 'adblock' | 'github';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('simulator');
  const [copiedAll, setCopiedAll] = useState<boolean>(false);
  const [isZipping, setIsZipping] = useState<boolean>(false);

  const handleDownloadAllZip = async () => {
    setIsZipping(true);
    try {
      const zip = new JSZip();
      PROJECT_FILES.forEach(file => {
        zip.file(file.path, file.content);
      });
      const content = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(content);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'miraiplay-flutter-tv-project.zip';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error(e);
    } finally {
      setIsZipping(false);
    }
  };

  const handleCopyAllCode = () => {
    const markdownContent = PROJECT_FILES.map(file => {
      return `### Archivo: \`${file.path}\`\n\`\`\`${file.language}\n${file.content}\n\`\`\`\n`;
    }).join('\n\n---\n\n');

    navigator.clipboard.writeText(markdownContent);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2400);
  };

  return (
    <div className="min-h-screen bg-[#0D0E12] text-slate-100 flex flex-col selection:bg-cyan-500 selection:text-black">
      {/* Top Global Navigation Bar */}
      <header className="sticky top-0 z-50 bg-[#0D0E12]/95 backdrop-blur-md border-b border-[#1E2230]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Brand Identity */}
          <div className="flex items-center gap-3">
            <div className="flex items-center">
              <span className="px-2.5 py-1 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-600 text-[#0D0E12] font-black text-sm tracking-widest shadow-lg shadow-cyan-500/20">
                MIRAI
              </span>
              <span className="text-white font-extrabold text-lg tracking-wider ml-1.5">
                PLAY
              </span>
            </div>
            <div className="hidden sm:block h-5 w-px bg-slate-800" />
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400">
              <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded-full font-mono font-medium">
                Lead Android & Flutter TV Suite
              </span>
            </div>
          </div>

          {/* Quick Global Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyAllCode}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs text-slate-300 font-semibold transition"
            >
              {copiedAll ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
              <span>{copiedAll ? '¡Copiado!' : 'Copiar Todo'}</span>
            </button>

            <button
              onClick={handleDownloadAllZip}
              disabled={isZipping}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-[#0D0E12] font-black text-xs shadow-lg shadow-cyan-500/25 transition disabled:opacity-50"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{isZipping ? 'Empaquetando...' : 'Descargar ZIP'}</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex space-x-1 border-t border-slate-900 overflow-x-auto py-1">
          <button
            onClick={() => setActiveTab('simulator')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              activeTab === 'simulator'
                ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/40'
                : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
            }`}
          >
            <Tv className="w-4 h-4" />
            <span>Simulador Smart TV (D-Pad)</span>
          </button>

          <button
            onClick={() => setActiveTab('code')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              activeTab === 'code'
                ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/40'
                : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>Código Fuente Completo ({PROJECT_FILES.length} archivos)</span>
          </button>

          <button
            onClick={() => setActiveTab('adblock')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              activeTab === 'adblock'
                ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/40'
                : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Motor AdBlocker JS</span>
          </button>

          <button
            onClick={() => setActiveTab('github')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              activeTab === 'github'
                ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/40'
                : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
            }`}
          >
            <GitBranch className="w-4 h-4" />
            <span>GitHub Actions CI/CD</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 flex flex-col items-center">
        {activeTab === 'simulator' && <TvSimulator />}
        {activeTab === 'code' && <CodeViewer />}
        {activeTab === 'adblock' && <AdBlockTester />}
        {activeTab === 'github' && <GitHubActionsGuide />}
      </main>

      {/* Technical Footer */}
      <footer className="border-t border-[#1E2230] bg-[#0A0B0E] py-6 px-4 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-300">MiraiPlay v1.0.0</span>
            <span>•</span>
            <span>Motor Flutter Stable + InAppWebView 6.1</span>
            <span>•</span>
            <span>Java 17 (Temurin) CI/CD</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="flex items-center gap-1 text-cyan-400">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping inline-block" />
              Compatible Smart TV Caixun & Android TV Leanback
            </span>
            <span className="hidden sm:inline">•</span>
            <span className="text-slate-400">UsesCleartextTraffic: Habilitado</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
