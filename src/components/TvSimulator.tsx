import React, { useState, useEffect, useRef } from 'react';
import { 
  Tv, 
  Smartphone, 
  ShieldCheck, 
  RotateCw, 
  Home, 
  Power, 
  Play, 
  ArrowUp, 
  ArrowDown, 
  ArrowLeft, 
  ArrowRight, 
  CornerDownLeft, 
  Sliders, 
  Volume2, 
  Search,
  Star,
  Bookmark,
  Trash2,
  Sparkles,
  CheckCircle2,
  X,
  Film
} from 'lucide-react';

interface AnimeItem {
  id: string;
  title: string;
  episode: string;
  server: string;
  thumbnail: string;
  genre: string;
  rating: string;
  synopsis: string;
}

interface FavoriteItem {
  id: string;
  title: string;
  url: string;
  savedAt: string;
}

const SAMPLE_ANIMES: AnimeItem[] = [
  {
    id: 'solo-leveling',
    title: 'Solo Leveling: Arise',
    episode: 'Episodio 12 (Final)',
    server: 'Streamtape [HD]',
    thumbnail: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80',
    genre: 'Acción, Fantasía',
    rating: '9.4',
    synopsis: 'Sung Jinwoo enfrenta su destino mientras las mazmorras de rango S amenazan con quebrar la realidad.'
  },
  {
    id: 'demon-slayer',
    title: 'Kimetsu no Yaiba: Hashira Arc',
    episode: 'Episodio 8 (Sub Español)',
    server: 'Mega [1080p]',
    thumbnail: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=600&auto=format&fit=crop&q=80',
    genre: 'Shonen, Sobrenatural',
    rating: '9.6',
    synopsis: 'Tanjiro entrena sin descanso junto a los pilares antes del enfrentamiento final contra Muzan.'
  },
  {
    id: 'jujutsu-kaisen',
    title: 'Jujutsu Kaisen: Shibuya',
    episode: 'Episodio 23 (Sub Español)',
    server: 'Fembed [720p]',
    thumbnail: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80',
    genre: 'Sobrenatural, Acción',
    rating: '9.2',
    synopsis: 'La batalla en el metro de Shibuya alcanza su punto más álgido con maldiciones de grado especial.'
  },
  {
    id: 'one-piece',
    title: 'One Piece: Egghead Arc',
    episode: 'Episodio 1115 (Estreno)',
    server: 'Streamwish [1080p]',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
    genre: 'Aventura, Shonen',
    rating: '9.1',
    synopsis: 'Luffy y los Sombreros de Paja descubren los misterios tecnológicos del Dr. Vegapunk.'
  },
  {
    id: 'bleach-tybw',
    title: 'Bleach: Thousand-Year Blood War',
    episode: 'Episodio 26 (HD)',
    server: 'YourUpload [HD]',
    thumbnail: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80',
    genre: 'Shonen, Acción',
    rating: '9.3',
    synopsis: 'La Sociedad de Almas despliega su Bankai contra el ejército del Wandenreich.'
  },
  {
    id: 'frieren',
    title: 'Sousou no Frieren',
    episode: 'Episodio 28 (Sub Español)',
    server: 'Voe [1080p]',
    thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80',
    genre: 'Fantasía, Drama',
    rating: '9.5',
    synopsis: 'Frieren reflexiona sobre el significado del tiempo y las conexiones humanas en su viaje al norte.'
  }
];

export const TvSimulator: React.FC = () => {
  const [deviceMode, setDeviceMode] = useState<'tv' | 'mobile'>('tv');
  const [focusedIndex, setFocusedIndex] = useState<number>(0);
  const [selectedAnime, setSelectedAnime] = useState<AnimeItem | null>(null);
  const [isPlayingVideo, setIsPlayingVideo] = useState<boolean>(false);
  const [showExitDialog, setShowExitDialog] = useState<boolean>(false);
  const [blockedAdsCount, setBlockedAdsCount] = useState<number>(14);
  const [activeToast, setActiveToast] = useState<{ text: string; isFav?: boolean } | null>(null);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [historyStack, setHistoryStack] = useState<string[]>(['home']);

  // Nuevas funcionalidades: Buscador y Favoritos
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showFavoritesModal, setShowFavoritesModal] = useState<boolean>(false);
  const [favorites, setFavorites] = useState<FavoriteItem[]>([
    {
      id: 'solo-leveling',
      title: 'Solo Leveling: Arise',
      url: 'https://jkanime.net/solo-leveling/',
      savedAt: '20/10 19:45'
    },
    {
      id: 'demon-slayer',
      title: 'Kimetsu no Yaiba: Hashira Arc',
      url: 'https://jkanime.net/kimetsu-no-yaiba-hashira-geiko-hen/',
      savedAt: '20/10 20:12'
    }
  ]);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentAnimeId = selectedAnime ? selectedAnime.id : SAMPLE_ANIMES[focusedIndex]?.id;
  const isCurrentFavorite = favorites.some(f => f.id === currentAnimeId);

  // Mostrar notificación breve tipo SnackBar
  const showToast = (text: string, isFav = false) => {
    setActiveToast({ text, isFav });
    setTimeout(() => {
      setActiveToast(null);
    }, 2500);
  };

  // Keyboard navigation for TV D-Pad remote control emulation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        if (e.key === 'Escape') {
          setIsSearchOpen(false);
        }
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setFocusedIndex(prev => (prev + 1) % SAMPLE_ANIMES.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setFocusedIndex(prev => (prev - 1 + SAMPLE_ANIMES.length) % SAMPLE_ANIMES.length);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setFocusedIndex(prev => (prev + 3) % SAMPLE_ANIMES.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setFocusedIndex(prev => (prev - 3 + SAMPLE_ANIMES.length) % SAMPLE_ANIMES.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleSelectCurrent();
      } else if (e.key === 'Escape' || e.key === 'Backspace') {
        e.preventDefault();
        handleBackNavigation();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [focusedIndex, isPlayingVideo, historyStack, showExitDialog, isSearchOpen, showFavoritesModal]);

  const handleSelectCurrent = () => {
    if (showExitDialog) {
      setShowExitDialog(false);
      return;
    }
    if (showFavoritesModal) {
      return;
    }
    if (isPlayingVideo) {
      return;
    }
    const current = SAMPLE_ANIMES[focusedIndex];
    setSelectedAnime(current);
    setIsPlayingVideo(true);
    setHistoryStack(prev => [...prev, `anime-${current.id}`]);
    setBlockedAdsCount(prev => prev + 2);
  };

  const handleBackNavigation = () => {
    if (isSearchOpen) {
      setIsSearchOpen(false);
      return;
    }
    if (showFavoritesModal) {
      setShowFavoritesModal(false);
      return;
    }
    if (showExitDialog) {
      setShowExitDialog(false);
      return;
    }
    if (isPlayingVideo) {
      setIsPlayingVideo(false);
      setSelectedAnime(null);
      setHistoryStack(prev => (prev.length > 1 ? prev.slice(0, -1) : ['home']));
      return;
    }
    if (historyStack.length > 1) {
      setHistoryStack(prev => prev.slice(0, -1));
    } else {
      setShowExitDialog(true);
    }
  };

  const handleReload = () => {
    setIsRefreshing(true);
    showToast('Página recargada • AdBlock activo');
    setTimeout(() => {
      setIsRefreshing(false);
    }, 600);
  };

  const handleHome = () => {
    setIsPlayingVideo(false);
    setSelectedAnime(null);
    setShowExitDialog(false);
    setShowFavoritesModal(false);
    setIsSearchOpen(false);
    setHistoryStack(['home']);
    setFocusedIndex(0);
  };

  // Toggle Favorito Rápido (Sin preguntas)
  const handleToggleFavorite = () => {
    const current = selectedAnime || SAMPLE_ANIMES[focusedIndex];
    if (!current) return;

    if (favorites.some(f => f.id === current.id)) {
      setFavorites(prev => prev.filter(f => f.id !== current.id));
      showToast(`Eliminado de Favoritos: ${current.title}`, false);
    } else {
      const newFav: FavoriteItem = {
        id: current.id,
        title: current.title,
        url: `https://jkanime.net/${current.id}/`,
        savedAt: 'Ahora mismo'
      };
      setFavorites(prev => [newFav, ...prev]);
      showToast(`Guardado en Favoritos: ${current.title}`, true);
    }
  };

  // Ejecutar Búsqueda
  const handleExecuteSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchQuery.trim()) return;

    const query = searchQuery.trim();
    setIsSearchOpen(false);
    showToast(`Buscando "${query}" en jkanime.net/buscar/${encodeURIComponent(query)}/`);
    setHistoryStack(prev => [...prev, `search-${query}`]);
    setSearchQuery('');
  };

  return (
    <div className="w-full flex flex-col items-center gap-6" ref={containerRef}>
      {/* Control bar / Mode switcher */}
      <div className="w-full max-w-6xl flex flex-wrap items-center justify-between gap-4 p-4 bg-[#141721] rounded-2xl border border-cyan-500/20 backdrop-blur">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />
          <div>
            <h2 className="text-white font-bold text-base flex items-center gap-2">
              <span>Emulador en Tiempo Real MiraiPlay</span>
              <span className="text-[11px] bg-cyan-500/20 text-cyan-400 px-2.5 py-0.5 rounded-full font-mono uppercase tracking-wider">
                Buscador + Favoritos
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Compatible con Smart TV Caixun, Android TV (Leanback) y Celulares Android.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 hidden sm:inline">Dispositivo:</span>
          <div className="inline-flex bg-[#0D0E12] p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setDeviceMode('tv')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                deviceMode === 'tv'
                  ? 'bg-cyan-500 text-[#0D0E12] shadow-lg shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Tv className="w-3.5 h-3.5" />
              <span>Smart TV (16:9)</span>
            </button>
            <button
              onClick={() => setDeviceMode('mobile')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                deviceMode === 'mobile'
                  ? 'bg-cyan-500 text-[#0D0E12] shadow-lg shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Android Móvil</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Viewport & D-Pad Remote Container */}
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Screen Area */}
        <div className={`${deviceMode === 'tv' ? 'lg:col-span-8' : 'lg:col-span-7 flex justify-center'} w-full`}>
          <div
            className={`relative bg-[#0D0E12] rounded-3xl border-2 border-slate-800 shadow-2xl shadow-cyan-950/40 overflow-hidden transition-all duration-300 ${
              deviceMode === 'tv'
                ? 'w-full aspect-video'
                : 'w-[360px] h-[640px] max-w-full'
            }`}
          >
            {/* Screen Glass effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-cyan-500/[0.02] to-white/[0.04] pointer-events-none z-20" />

            {/* Top Bar - With Search Bar and Quick Favorite Button */}
            <div className="h-14 bg-[#0D0E12] border-b border-[#1E2230] px-3 flex items-center justify-between z-30 relative select-none">
              {isSearchOpen ? (
                /* Search Field View */
                <form onSubmit={handleExecuteSearch} className="flex-1 flex items-center gap-2">
                  <Search className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Escribe el nombre del anime..."
                    autoFocus
                    className="flex-1 bg-transparent text-xs text-white placeholder-slate-500 focus:outline-hidden"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1 bg-cyan-400 text-[#0D0E12] text-[10px] font-black rounded-lg hover:bg-cyan-300 transition"
                  >
                    BUSCAR
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsSearchOpen(false)}
                    className="p-1 text-slate-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                /* Standard Top Bar View */
                <>
                  <div className="flex items-center gap-2">
                    <div className="px-2 py-0.5 rounded bg-gradient-to-r from-cyan-400 to-blue-600 text-[#0D0E12] text-[11px] font-black tracking-widest">
                      MIRAI
                    </div>
                    <span className="text-white font-bold text-sm tracking-wider">PLAY</span>
                    
                    {/* Shield badge */}
                    <div className="ml-2 hidden sm:flex items-center gap-1.5 bg-[#14272D] border border-cyan-500/40 px-2 py-0.5 rounded-full">
                      <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                      <span className="text-[10px] font-bold text-cyan-400">
                        {blockedAdsCount}
                      </span>
                    </div>
                  </div>

                  {/* Actions: Search, Favorite, List, Home, Reload, Exit */}
                  <div className="flex items-center gap-1">
                    {/* 1. Buscador */}
                    <button
                      onClick={() => {
                        setIsSearchOpen(true);
                        setTimeout(() => searchInputRef.current?.focus(), 50);
                      }}
                      title="Buscar Anime"
                      className="p-1.5 rounded-lg text-slate-300 hover:text-cyan-400 hover:bg-slate-800 transition"
                    >
                      <Search className="w-4 h-4" />
                    </button>

                    {/* 2. Guardar / Quitar Favorito Rápido */}
                    <button
                      onClick={handleToggleFavorite}
                      title={isCurrentFavorite ? 'Quitar de Favoritos' : 'Guardar en Favoritos (Rápido)'}
                      className={`p-1.5 rounded-lg transition ${
                        isCurrentFavorite 
                          ? 'text-cyan-400 bg-cyan-950/40' 
                          : 'text-slate-400 hover:text-cyan-400 hover:bg-slate-800'
                      }`}
                    >
                      <Star className={`w-4 h-4 ${isCurrentFavorite ? 'fill-current' : ''}`} />
                    </button>

                    {/* 3. Ver Lista de Favoritos */}
                    <button
                      onClick={() => setShowFavoritesModal(true)}
                      title="Ver lista de favoritos"
                      className="p-1.5 rounded-lg text-slate-300 hover:text-cyan-400 hover:bg-slate-800 transition relative"
                    >
                      <Bookmark className="w-4 h-4" />
                      {favorites.length > 0 && (
                        <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-cyan-400" />
                      )}
                    </button>

                    {/* 4. Inicio */}
                    <button
                      onClick={handleHome}
                      title="Inicio"
                      className="p-1.5 rounded-lg text-slate-300 hover:text-cyan-400 hover:bg-slate-800 transition"
                    >
                      <Home className="w-4 h-4" />
                    </button>

                    {/* 5. Recargar */}
                    <button
                      onClick={handleReload}
                      title="Recargar"
                      className="p-1.5 rounded-lg text-slate-300 hover:text-cyan-400 hover:bg-slate-800 transition"
                    >
                      <RotateCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-cyan-400' : ''}`} />
                    </button>

                    {/* 6. Salir */}
                    <button
                      onClick={handleBackNavigation}
                      title="Volver / Salir"
                      className="p-1.5 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 transition"
                    >
                      <Power className="w-4 h-4" />
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* SnackBar Floating Toast Notification */}
            {activeToast && (
              <div className="absolute top-16 inset-x-4 mx-auto max-w-sm z-50 bg-[#141721] border border-cyan-400 text-cyan-200 text-xs px-3.5 py-2 rounded-xl shadow-2xl backdrop-blur flex items-center gap-2.5 animate-bounce">
                {activeToast.isFav ? (
                  <Star className="w-4 h-4 text-cyan-400 fill-current flex-shrink-0" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                )}
                <span className="font-semibold truncate">{activeToast.text}</span>
              </div>
            )}

            {/* Main Screen Content */}
            <div className="relative w-full h-[calc(100%-56px)] overflow-y-auto overflow-x-hidden p-4 text-white">
              {isPlayingVideo && selectedAnime ? (
                /* Player view */
                <div className="w-full h-full flex flex-col gap-3">
                  <div className="relative w-full flex-1 bg-black rounded-xl overflow-hidden border border-cyan-500/30 flex items-center justify-center group">
                    <img
                      src={selectedAnime.thumbnail}
                      alt={selectedAnime.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-60 filter blur-xs"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                    
                    <div className="relative z-10 flex flex-col items-center gap-3">
                      <div className="w-16 h-16 rounded-full bg-cyan-400 text-[#0D0E12] flex items-center justify-center shadow-lg shadow-cyan-400/40 animate-pulse cursor-pointer">
                        <Play className="w-8 h-8 fill-current ml-1" />
                      </div>
                      <span className="text-xs font-mono text-cyan-300 bg-black/60 px-3 py-1 rounded-full border border-cyan-500/40">
                        Reproduciendo: {selectedAnime.server}
                      </span>
                    </div>

                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black to-transparent p-3 flex items-center justify-between text-xs text-slate-300">
                      <div className="flex items-center gap-3">
                        <Play className="w-4 h-4 fill-current text-cyan-400" />
                        <Volume2 className="w-4 h-4 text-slate-300" />
                        <span>04:18 / 24:00</span>
                      </div>
                      <span className="bg-slate-800 text-[10px] px-2 py-0.5 rounded text-cyan-300 font-mono">
                        1080p FHD
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between bg-[#141721] p-3 rounded-xl border border-slate-800">
                    <div>
                      <h3 className="font-bold text-sm text-white">{selectedAnime.title}</h3>
                      <p className="text-xs text-cyan-400">{selectedAnime.episode}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleToggleFavorite}
                        className={`text-xs px-3 py-1.5 rounded-lg border flex items-center gap-1.5 transition ${
                          isCurrentFavorite
                            ? 'bg-cyan-400 text-[#0D0E12] border-cyan-400 font-bold'
                            : 'bg-slate-800 text-slate-200 border-slate-700 hover:border-cyan-400'
                        }`}
                      >
                        <Star className={`w-3.5 h-3.5 ${isCurrentFavorite ? 'fill-current' : ''}`} />
                        <span>{isCurrentFavorite ? 'En Favoritos' : 'Favorito'}</span>
                      </button>

                      <button
                        onClick={handleBackNavigation}
                        className="bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs px-3 py-1.5 rounded-lg hover:bg-cyan-500 hover:text-black transition flex items-center gap-1"
                      >
                        <CornerDownLeft className="w-3.5 h-3.5" />
                        <span>Volver</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                /* Home Catalog Screen */
                <div className="flex flex-col gap-4">
                  <div className="relative rounded-2xl overflow-hidden border border-cyan-500/30 bg-gradient-to-r from-blue-950 via-[#141721] to-[#0D0E12] p-4 flex flex-col justify-end min-h-[130px]">
                    <div className="flex items-center gap-2 mb-1">
                      <Sparkles className="w-4 h-4 text-cyan-400" />
                      <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider">
                        Buscador y Favoritos Integrados
                      </span>
                    </div>
                    <h1 className="text-lg md:text-xl font-black text-white leading-tight">
                      MiraiPlay Cinema Streaming
                    </h1>
                    <p className="text-xs text-slate-300 line-clamp-2 mt-1 max-w-xl">
                      Usa la lupa para buscar animes en JKAnime o la estrella para guardar tus series preferidas en la memoria de tu TV Caixun.
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <h2 className="text-xs font-bold text-slate-400 tracking-wider uppercase flex items-center gap-1.5">
                      <Film className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Catálogo de Episodios Recientes</span>
                    </h2>
                    <span className="text-[10px] text-slate-500">
                      D-Pad para navegar
                    </span>
                  </div>

                  <div className={`grid gap-3 ${deviceMode === 'tv' ? 'grid-cols-3' : 'grid-cols-2'}`}>
                    {SAMPLE_ANIMES.map((anime, idx) => {
                      const isFocused = focusedIndex === idx;
                      const isFav = favorites.some(f => f.id === anime.id);

                      return (
                        <div
                          key={anime.id}
                          onClick={() => {
                            setFocusedIndex(idx);
                            handleSelectCurrent();
                          }}
                          className={`group relative rounded-xl overflow-hidden cursor-pointer transition-all duration-200 border ${
                            isFocused
                              ? 'border-cyan-400 ring-4 ring-cyan-400/30 scale-[1.03] shadow-lg shadow-cyan-500/30 bg-[#181d2a]'
                              : 'border-slate-800 bg-[#141721] hover:border-slate-700'
                          }`}
                        >
                          <div className="aspect-video w-full overflow-hidden relative">
                            <img
                              src={anime.thumbnail}
                              alt={anime.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0E12] via-transparent to-transparent" />
                            <div className="absolute top-1.5 right-1.5 bg-black/70 backdrop-blur text-[10px] text-cyan-300 px-1.5 py-0.5 rounded font-mono font-bold flex items-center gap-1">
                              {isFav && <Star className="w-3 h-3 text-cyan-400 fill-current" />}
                              <span>★ {anime.rating}</span>
                            </div>
                            {isFocused && (
                              <div className="absolute top-1.5 left-1.5 bg-cyan-400 text-[#0D0E12] text-[9px] font-black px-1.5 py-0.5 rounded shadow">
                                FOCUS
                              </div>
                            )}
                          </div>

                          <div className="p-2.5">
                            <h4 className="text-xs font-bold text-white truncate group-hover:text-cyan-300 transition">
                              {anime.title}
                            </h4>
                            <div className="flex items-center justify-between mt-1 text-[10px]">
                              <span className="text-cyan-400 font-medium">{anime.episode}</span>
                              <span className="text-slate-500">{anime.server}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Favorites Modal Sheet Emulation */}
            {showFavoritesModal && (
              <div className="absolute inset-0 bg-black/85 backdrop-blur-xs flex items-end sm:items-center justify-center p-3 z-50">
                <div className="bg-[#141721] border border-cyan-400 rounded-2xl p-4 max-w-md w-full shadow-2xl flex flex-col max-h-[85%]">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-cyan-400 fill-current" />
                      <h3 className="text-sm font-bold text-white">Mis Favoritos ({favorites.length})</h3>
                    </div>
                    <button
                      onClick={() => setShowFavoritesModal(false)}
                      className="text-slate-400 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="py-2 overflow-y-auto space-y-2 flex-1 my-2">
                    {favorites.length === 0 ? (
                      <div className="py-8 text-center text-xs text-slate-500">
                        No tienes series guardadas en favoritos.
                      </div>
                    ) : (
                      favorites.map(fav => (
                        <div
                          key={fav.id}
                          className="p-2.5 rounded-xl bg-[#0D0E12] border border-slate-800 flex items-center justify-between gap-2"
                        >
                          <div
                            onClick={() => {
                              const item = SAMPLE_ANIMES.find(a => a.id === fav.id);
                              if (item) {
                                setSelectedAnime(item);
                                setIsPlayingVideo(true);
                                setShowFavoritesModal(false);
                              }
                            }}
                            className="flex-1 cursor-pointer"
                          >
                            <h5 className="text-xs font-bold text-white hover:text-cyan-400 truncate">
                              {fav.title}
                            </h5>
                            <span className="text-[10px] text-slate-500 font-mono">
                              {fav.savedAt}
                            </span>
                          </div>

                          <button
                            onClick={() => {
                              setFavorites(prev => prev.filter(f => f.id !== fav.id));
                              showToast(`Eliminado de Favoritos: ${fav.title}`);
                            }}
                            className="text-rose-400 hover:text-rose-300 p-1.5"
                            title="Eliminar de favoritos"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>

                  <button
                    onClick={() => setShowFavoritesModal(false)}
                    className="w-full py-2 bg-slate-800 text-slate-200 text-xs font-bold rounded-xl hover:bg-slate-700 transition"
                  >
                    CERRAR
                  </button>
                </div>
              </div>
            )}

            {/* Exit confirmation dialog */}
            {showExitDialog && (
              <div className="absolute inset-0 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 z-50">
                <div className="bg-[#141721] border border-cyan-400 rounded-2xl p-5 max-w-sm w-full text-center shadow-2xl">
                  <div className="w-12 h-12 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center mx-auto mb-3">
                    <Tv className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-1">
                    ¿Deseas salir de MiraiPlay?
                  </h3>
                  <p className="text-xs text-slate-400 mb-5">
                    Volverás al menú de tu televisor Caixun / Smart TV.
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowExitDialog(false)}
                      className="flex-1 px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold hover:bg-slate-700"
                    >
                      CANCELAR
                    </button>
                    <button
                      onClick={() => {
                        setShowExitDialog(false);
                        handleHome();
                      }}
                      className="flex-1 px-4 py-2 rounded-xl bg-cyan-400 text-[#0D0E12] text-xs font-black shadow-lg shadow-cyan-400/30"
                    >
                      SALIR
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Remote Control Panel */}
        <div className={`${deviceMode === 'tv' ? 'lg:col-span-4' : 'lg:col-span-5'} w-full flex flex-col gap-4`}>
          <div className="bg-[#141721] rounded-3xl p-5 border border-slate-800 shadow-xl">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-cyan-400" />
                <h3 className="text-sm font-bold text-white">Control Remoto TV</h3>
              </div>
              <span className="text-[10px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded font-mono">
                D-Pad Caixun
              </span>
            </div>

            {/* Quick Actions Top row: Search, Favorite, List */}
            <div className="grid grid-cols-3 gap-2 mb-3">
              <button
                onClick={() => {
                  setIsSearchOpen(true);
                  setTimeout(() => searchInputRef.current?.focus(), 50);
                }}
                className="flex flex-col items-center justify-center gap-1 p-2 rounded-xl bg-[#0D0E12] hover:bg-cyan-950/40 text-slate-300 hover:text-cyan-400 border border-slate-800 transition"
              >
                <Search className="w-4 h-4" />
                <span className="text-[10px] font-bold">BUSCAR</span>
              </button>

              <button
                onClick={handleToggleFavorite}
                className={`flex flex-col items-center justify-center gap-1 p-2 rounded-xl border transition ${
                  isCurrentFavorite
                    ? 'bg-cyan-950/60 text-cyan-400 border-cyan-400/60'
                    : 'bg-[#0D0E12] text-slate-300 hover:text-cyan-400 border-slate-800'
                }`}
              >
                <Star className={`w-4 h-4 ${isCurrentFavorite ? 'fill-current' : ''}`} />
                <span className="text-[10px] font-bold">FAVORITO</span>
              </button>

              <button
                onClick={() => setShowFavoritesModal(true)}
                className="flex flex-col items-center justify-center gap-1 p-2 rounded-xl bg-[#0D0E12] hover:bg-cyan-950/40 text-slate-300 hover:text-cyan-400 border border-slate-800 transition"
              >
                <Bookmark className="w-4 h-4" />
                <span className="text-[10px] font-bold">LISTA</span>
              </button>
            </div>

            {/* D-Pad Circle */}
            <div className="relative w-44 h-44 mx-auto my-3 bg-[#0D0E12] rounded-full border-4 border-slate-800 p-2 shadow-inner flex items-center justify-center">
              <button
                onClick={() => setFocusedIndex(prev => (prev - 3 + SAMPLE_ANIMES.length) % SAMPLE_ANIMES.length)}
                className="absolute top-2 inset-x-0 mx-auto w-12 h-10 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:bg-slate-800/80 rounded-t-xl transition active:scale-95"
                title="Arriba"
              >
                <ArrowUp className="w-5 h-5" />
              </button>

              <button
                onClick={() => setFocusedIndex(prev => (prev + 3) % SAMPLE_ANIMES.length)}
                className="absolute bottom-2 inset-x-0 mx-auto w-12 h-10 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:bg-slate-800/80 rounded-b-xl transition active:scale-95"
                title="Abajo"
              >
                <ArrowDown className="w-5 h-5" />
              </button>

              <button
                onClick={() => setFocusedIndex(prev => (prev - 1 + SAMPLE_ANIMES.length) % SAMPLE_ANIMES.length)}
                className="absolute left-2 inset-y-0 my-auto w-10 h-12 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:bg-slate-800/80 rounded-l-xl transition active:scale-95"
                title="Izquierda"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <button
                onClick={() => setFocusedIndex(prev => (prev + 1) % SAMPLE_ANIMES.length)}
                className="absolute right-2 inset-y-0 my-auto w-10 h-12 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:bg-slate-800/80 rounded-r-xl transition active:scale-95"
                title="Derecha"
              >
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={handleSelectCurrent}
                className="w-16 h-16 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 text-[#0D0E12] font-black text-sm flex items-center justify-center shadow-lg shadow-cyan-500/30 hover:scale-105 active:scale-95 transition"
                title="OK"
              >
                OK
              </button>
            </div>

            {/* Back, Home, Reload bottom row */}
            <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-slate-800">
              <button
                onClick={handleHome}
                className="py-1.5 rounded-lg bg-[#0D0E12] text-slate-300 hover:text-cyan-400 text-xs font-semibold flex items-center justify-center gap-1"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </button>
              <button
                onClick={handleReload}
                className="py-1.5 rounded-lg bg-[#0D0E12] text-slate-300 hover:text-cyan-400 text-xs font-semibold flex items-center justify-center gap-1"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>Reload</span>
              </button>
              <button
                onClick={handleBackNavigation}
                className="py-1.5 rounded-lg bg-[#0D0E12] text-rose-400 text-xs font-semibold flex items-center justify-center gap-1"
              >
                <CornerDownLeft className="w-3.5 h-3.5" />
                <span>Atrás</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
