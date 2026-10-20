import React, { useState } from 'react';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Terminal, 
  Play, 
  Trash2, 
  ExternalLink, 
  CheckCircle2, 
  AlertOctagon, 
  Code,
  Zap,
  Cpu
} from 'lucide-react';

interface LogItem {
  id: string;
  time: string;
  type: 'blocked' | 'allowed' | 'cleaned' | 'info';
  message: string;
  detail?: string;
}

export const AdBlockTester: React.FC = () => {
  const [logs, setLogs] = useState<LogItem[]>([
    {
      id: '1',
      time: '15:02:11',
      type: 'info',
      message: 'Motor AdBlockEngine inicializado para WebView MiraiPlay.',
      detail: 'Inyección de MutationObserver activa en DOM'
    },
    {
      id: '2',
      time: '15:02:12',
      type: 'blocked',
      message: 'window.open() interceptado y anulado.',
      detail: 'URL bloqueada: https://adsterra.com/popunder/stream_302'
    },
    {
      id: '3',
      time: '3',
      type: 'cleaned',
      message: 'Purga de 4 capas CSS transparentes superpuestas sobre el reproductor de video.',
      detail: 'Elementos: div#pop-under, .ad-box, div[style*="z-index: 999999"]'
    }
  ]);

  const [testUrlInput, setTestUrlInput] = useState<string>('https://bet365-tracker.xyz/affiliate/play');
  const [customTestResult, setCustomTestResult] = useState<{ allowed: boolean; reason: string } | null>(null);

  const addLog = (type: LogItem['type'], message: string, detail?: string) => {
    const now = new Date().toTimeString().split(' ')[0];
    const newLog: LogItem = {
      id: Math.random().toString(),
      time: now,
      type,
      message,
      detail
    };
    setLogs(prev => [newLog, ...prev.slice(0, 19)]);
  };

  const handleTestWindowOpen = () => {
    addLog(
      'blocked',
      'Intento de Popup [window.open] interceptado.',
      'Target: https://clickadu.com/redirect?camp=casino_affiliate'
    );
  };

  const handleTestInvisibleOverlay = () => {
    addLog(
      'cleaned',
      'Capa trampa invisible eliminada antes del primer clic.',
      'div[style="position:fixed; z-index:2147483647; background:transparent;"] neutralizado en 0.8ms'
    );
  };

  const handleTestFakeRedirect = () => {
    addLog(
      'blocked',
      'Redirección no autorizada denegada en shouldOverrideUrlLoading.',
      'Dominio denegado: https://1xbet-promos.com/join (Fuera de Whitelist)'
    );
  };

  const handleTestLegitStream = () => {
    addLog(
      'allowed',
      'Stream legítimo aprobado para reproducción HTML5.',
      'CDN autorizado: https://streamtape.com/e/7823901b/stream.mp4 (UsesCleartextTraffic OK)'
    );
  };

  const handleEvaluateCustomUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testUrlInput.trim()) return;

    const lower = testUrlInput.toLowerCase();
    const isBlocked = 
      lower.includes('ad') || 
      lower.includes('bet') || 
      lower.includes('pop') || 
      lower.includes('casino') || 
      lower.includes('track') ||
      lower.includes('click');

    const isAllowedDomain = 
      lower.includes('jkanime.net') || 
      lower.includes('streamtape.com') || 
      lower.includes('mega.nz') || 
      lower.includes('fembed.com') || 
      lower.includes('ok.ru') ||
      lower.includes('yourupload.com') ||
      lower.includes('streamwish.to');

    if (isBlocked || !isAllowedDomain) {
      setCustomTestResult({
        allowed: false,
        reason: 'Bloqueado por AdBlockEngine: Contiene palabras clave prohibidas o no pertenece a la whitelist de streaming.'
      });
      addLog('blocked', `URL Evaluada bloqueada: ${testUrlInput}`, 'Filtro agresivo activo');
    } else {
      setCustomTestResult({
        allowed: true,
        reason: 'URL Permitida: Host reconocido como servidor oficial de video HTML5 en JKAnime.'
      });
      addLog('allowed', `URL Evaluada aprobada: ${testUrlInput}`, 'Tráfico permitido');
    }
  };

  return (
    <div className="w-full max-w-6xl flex flex-col gap-6">
      {/* Intro card */}
      <div className="bg-[#141721] rounded-2xl p-5 border border-cyan-500/20">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-white font-bold text-lg">
              Laboratorio de Pruebas: Motor AdBlock JS Agresivo
            </h2>
            <p className="text-xs text-slate-400">
              Prueba en tiempo real cómo MiraiPlay aniquila ventanas emergentes, capas invisibles de clickjacking y trampas en Smart TV.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive trigger buttons & URL validator (Col 6) */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="bg-[#141721] rounded-2xl p-5 border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span>Simular Ataques y Anuncios de Streaming</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={handleTestWindowOpen}
                className="p-3.5 rounded-xl bg-[#0D0E12] border border-rose-500/30 hover:border-rose-500 text-left transition group"
              >
                <div className="flex items-center justify-between text-xs font-bold text-rose-400 mb-1">
                  <span>1. Disparar window.open</span>
                  <AlertOctagon className="w-3.5 h-3.5" />
                </div>
                <p className="text-[11px] text-slate-400 group-hover:text-slate-300">
                  Simula la apertura de una pestaña emergente de publicidad al pulsar reproducir.
                </p>
              </button>

              <button
                onClick={handleTestInvisibleOverlay}
                className="p-3.5 rounded-xl bg-[#0D0E12] border border-amber-500/30 hover:border-amber-500 text-left transition group"
              >
                <div className="flex items-center justify-between text-xs font-bold text-amber-400 mb-1">
                  <span>2. Inyectar Capa Invisible</span>
                  <AlertOctagon className="w-3.5 h-3.5" />
                </div>
                <p className="text-[11px] text-slate-400 group-hover:text-slate-300">
                  Simula un div transparente con z-index 999999 que atrapa el clic del usuario.
                </p>
              </button>

              <button
                onClick={handleTestFakeRedirect}
                className="p-3.5 rounded-xl bg-[#0D0E12] border border-rose-500/30 hover:border-rose-500 text-left transition group"
              >
                <div className="flex items-center justify-between text-xs font-bold text-rose-400 mb-1">
                  <span>3. Redirección Maliciosa</span>
                  <AlertOctagon className="w-3.5 h-3.5" />
                </div>
                <p className="text-[11px] text-slate-400 group-hover:text-slate-300">
                  Simula un intento de escape a un portal de apuestas deportivas externo.
                </p>
              </button>

              <button
                onClick={handleTestLegitStream}
                className="p-3.5 rounded-xl bg-[#0D0E12] border border-emerald-500/30 hover:border-emerald-500 text-left transition group"
              >
                <div className="flex items-center justify-between text-xs font-bold text-emerald-400 mb-1">
                  <span>4. Stream Legítimo</span>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <p className="text-[11px] text-slate-400 group-hover:text-slate-300">
                  Verifica que el reproductor de video oficial (Streamtape, Mega, etc.) fluya sin cortes.
                </p>
              </button>
            </div>
          </div>

          {/* Custom URL Tester */}
          <div className="bg-[#141721] rounded-2xl p-5 border border-slate-800 space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Code className="w-4 h-4 text-cyan-400" />
              <span>Probar URL con el Filtro de Whitelist</span>
            </h3>

            <form onSubmit={handleEvaluateCustomUrl} className="flex gap-2">
              <input
                type="text"
                value={testUrlInput}
                onChange={(e) => setTestUrlInput(e.target.value)}
                placeholder="Ingresa una URL a evaluar..."
                className="flex-1 px-3 py-2 bg-[#0D0E12] border border-slate-800 rounded-xl text-xs text-white focus:outline-hidden focus:border-cyan-400"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-cyan-400 text-[#0D0E12] text-xs font-bold rounded-xl hover:bg-cyan-300 transition"
              >
                Evaluar
              </button>
            </form>

            {customTestResult && (
              <div
                className={`p-3 rounded-xl border text-xs flex items-start gap-2.5 ${
                  customTestResult.allowed
                    ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
                    : 'bg-rose-950/30 border-rose-500/40 text-rose-300'
                }`}
              >
                {customTestResult.allowed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                ) : (
                  <ShieldAlert className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                )}
                <div>
                  <span className="font-bold block">
                    {customTestResult.allowed ? 'TRÁFICO PERMITIDO' : 'TRÁFICO BLOQUEADO'}
                  </span>
                  <span className="text-[11px] opacity-90">{customTestResult.reason}</span>
                </div>
              </div>
            )}
          </div>

          {/* Architecture info */}
          <div className="bg-[#141721] rounded-2xl p-5 border border-slate-800 text-xs text-slate-300 space-y-2">
            <div className="flex items-center gap-2 text-cyan-400 font-bold">
              <Cpu className="w-4 h-4" />
              <span>Optimización Crítica para Smart TV Caixun</span>
            </div>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              Los televisores Smart TV suelen contar con 1GB a 1.5GB de memoria RAM. Los sitios de anime cargan cientos de megabytes de scripts de rastreo publicitario si no son neutralizados. MiraiPlay inyecta el script <span className="text-cyan-300 font-mono">AdBlockEngine</span> en <span className="text-cyan-300 font-mono">onWebViewCreated</span> antes de que los anuncios comiencen a consumir memoria, garantizando reproducción a 60 FPS estables.
            </p>
          </div>
        </div>

        {/* Right: Real-time Terminal Log (Col 6) */}
        <div className="lg:col-span-6 bg-[#090a0e] rounded-2xl border border-slate-800 overflow-hidden flex flex-col shadow-2xl">
          <div className="bg-[#0D0E12] px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-mono font-bold text-white">
                Consola en Vivo • AdBlockEngine Interceptor
              </span>
            </div>
            <button
              onClick={() => setLogs([])}
              className="text-slate-500 hover:text-slate-300 p-1 transition"
              title="Limpiar logs"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-4 space-y-2.5 max-h-[520px] overflow-y-auto font-mono text-xs">
            {logs.length === 0 ? (
              <div className="py-12 text-center text-slate-600">
                Consola limpia. Haz clic en las pruebas de la izquierda para emitir eventos.
              </div>
            ) : (
              logs.map(log => {
                let badgeClass = 'text-cyan-400 border-cyan-500/30 bg-cyan-950/40';
                if (log.type === 'blocked') badgeClass = 'text-rose-400 border-rose-500/30 bg-rose-950/40';
                if (log.type === 'cleaned') badgeClass = 'text-amber-400 border-amber-500/30 bg-amber-950/40';
                if (log.type === 'allowed') badgeClass = 'text-emerald-400 border-emerald-500/30 bg-emerald-950/40';

                return (
                  <div key={log.id} className="p-2.5 rounded-lg bg-[#0D0E12]/80 border border-slate-800/80">
                    <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1">
                      <span className={`px-1.5 py-0.5 rounded border uppercase font-bold text-[9px] ${badgeClass}`}>
                        {log.type}
                      </span>
                      <span>{log.time}</span>
                    </div>
                    <p className="text-slate-200 text-xs font-semibold">{log.message}</p>
                    {log.detail && (
                      <p className="text-slate-400 text-[11px] mt-1 break-all bg-black/40 p-1.5 rounded">
                        {log.detail}
                      </p>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
