import React, { useState } from 'react';
import { 
  GitBranch, 
  Terminal, 
  Check, 
  Copy, 
  CheckCircle2, 
  Download, 
  Tv, 
  Cpu, 
  FolderGit2, 
  ArrowRight,
  ShieldCheck,
  PackageCheck
} from 'lucide-react';

export const GitHubActionsGuide: React.FC = () => {
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const gitCommands = `git init
git add .
git commit -m "MiraiPlay: Ready for Android TV & Mobile Build"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/miraiplay.git
git push -u origin main`;

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(id);
    setTimeout(() => setCopiedCmd(null), 2200);
  };

  return (
    <div className="w-full max-w-6xl flex flex-col gap-6">
      {/* Intro Header */}
      <div className="bg-[#141721] rounded-2xl p-5 border border-cyan-500/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
            <GitBranch className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-white font-bold text-lg">
              Compilación Automática con GitHub Actions (CI/CD)
            </h2>
            <p className="text-xs text-slate-400">
              Guía paso a paso para compilar <code className="text-cyan-300 font-mono">MiraiPlay-release.apk</code> en la nube de GitHub con Java 17 y Flutter stable sin requerir Android Studio localmente.
            </p>
          </div>
        </div>
      </div>

      {/* 4-Step Pipeline Flow */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-[#141721] p-4 rounded-2xl border border-slate-800 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/30">
              PASO 1
            </span>
            <h3 className="text-sm font-bold text-white mt-2">Crear Repositorio</h3>
            <p className="text-xs text-slate-400 mt-1">
              Crea un nuevo repositorio vacío en GitHub (público o privado).
            </p>
          </div>
          <div className="mt-4 text-xs text-slate-500 flex items-center gap-1 font-mono">
            <span>github.com/new</span>
          </div>
        </div>

        <div className="bg-[#141721] p-4 rounded-2xl border border-slate-800 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/30">
              PASO 2
            </span>
            <h3 className="text-sm font-bold text-white mt-2">Subir Proyecto</h3>
            <p className="text-xs text-slate-400 mt-1">
              Sube todos los archivos generados con la carpeta <code className="text-cyan-300 font-mono">.github/workflows</code>.
            </p>
          </div>
          <div className="mt-4 text-xs text-slate-500 flex items-center gap-1 font-mono">
            <span>git push origin main</span>
          </div>
        </div>

        <div className="bg-[#141721] p-4 rounded-2xl border border-cyan-500/40 bg-cyan-950/10 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/50">
              PASO 3 (AUTOMÁTICO)
            </span>
            <h3 className="text-sm font-bold text-white mt-2">Compilación en la Nube</h3>
            <p className="text-xs text-slate-300 mt-1">
              GitHub Actions activa Java 17 Temurin, descarga dependencias y compila <code className="text-cyan-300 font-mono">flutter build apk --release</code>.
            </p>
          </div>
          <div className="mt-4 text-xs text-cyan-400 flex items-center gap-1 font-mono">
            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>Ubuntu-latest runner</span>
          </div>
        </div>

        <div className="bg-[#141721] p-4 rounded-2xl border border-slate-800 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/30">
              PASO 4
            </span>
            <h3 className="text-sm font-bold text-white mt-2">Descargar APK</h3>
            <p className="text-xs text-slate-400 mt-1">
              Entra a la pestaña <b>Actions</b> y descarga el artefacto <code className="text-cyan-300 font-mono">MiraiPlay-release-apk</code>.
            </p>
          </div>
          <div className="mt-4 text-xs text-slate-500 flex items-center gap-1 font-mono">
            <span>MiraiPlay-release.apk</span>
          </div>
        </div>
      </div>

      {/* Terminal Command box */}
      <div className="bg-[#090a0e] rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
        <div className="bg-[#0D0E12] px-4 py-3 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-mono font-bold text-white">
              Comandos de Git para Subir el Proyecto
            </span>
          </div>

          <button
            onClick={() => handleCopy(gitCommands, 'git-all')}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition"
          >
            {copiedCmd === 'git-all' ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">¡Copiado!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-400" />
                <span>Copiar Comandos</span>
              </>
            )}
          </button>
        </div>

        <div className="p-4 bg-[#090a0e]">
          <pre className="font-mono text-xs text-cyan-300/90 leading-relaxed overflow-x-auto whitespace-pre">
            {gitCommands}
          </pre>
        </div>
      </div>

      {/* Installing on Caixun Smart TV */}
      <div className="bg-[#141721] rounded-2xl p-5 border border-slate-800 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Tv className="w-5 h-5 text-cyan-400" />
          <span>Cómo Instalar el APK en tu Smart TV Caixun</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-[#0D0E12] rounded-xl border border-slate-800 space-y-2">
            <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-cyan-400/20 text-cyan-400 text-[10px] flex items-center justify-center font-bold">1</span>
              <span>Vía Memoria USB (Recomendado)</span>
            </h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Copia el archivo <code className="text-cyan-300">MiraiPlay-release.apk</code> en una memoria USB formateada en FAT32 o NTFS. Conéctala a tu TV Caixun, abre el Administrador de Archivos de la TV e instálalo con un clic.
            </p>
          </div>

          <div className="p-4 bg-[#0D0E12] rounded-xl border border-slate-800 space-y-2">
            <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-cyan-400/20 text-cyan-400 text-[10px] flex items-center justify-center font-bold">2</span>
              <span>Vía App "Downloader by AFTVnews"</span>
            </h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Instala la aplicación <b>Downloader</b> desde la Google Play Store de tu TV Caixun. Coloca el enlace directo de descarga de tu APK de GitHub Releases para instalarla directamente por internet.
            </p>
          </div>

          <div className="p-4 bg-[#0D0E12] rounded-xl border border-slate-800 space-y-2">
            <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-cyan-400/20 text-cyan-400 text-[10px] flex items-center justify-center font-bold">3</span>
              <span>Vía ADB inalámbrico (Wi-Fi)</span>
            </h4>
            <p className="text-[11px] text-slate-400 leading-relaxed font-mono">
              adb connect 192.168.1.XX:5555<br />
              adb install MiraiPlay-release.apk<br />
              <span className="text-[10px] text-slate-500 font-sans">Ideal para desarrolladores en pruebas directas.</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
