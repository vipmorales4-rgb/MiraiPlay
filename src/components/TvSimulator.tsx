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
  Film,
  Globe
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
  airingStatus: string;
  broadcastSchedule: string;
  timeAgo: string;
}

interface FavoriteItem {
  id: string;
  title: string;
  url: string;
  savedAt: string;
}

const SAMPLE_ANIMES: AnimeItem[] = [
  {
    id: 'dandadan',
    title: 'Dandadan',
    episode: 'Episodio 4 (En Emisión)',
    server: 'Mega [1080p HD]',
    thumbnail: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80',
    genre: 'Acción, Sobrenatural, Comedia',
    rating: '9.8',
    synopsis: 'Momo Ayase y Okarun enfrentan alienígenas, fantasmas y la Turbo Abuela en el fenómeno de la temporada.',
    airingStatus: 'EN EMISIÓN',
    broadcastSchedule: 'Jueves',
    timeAgo: 'Estrenado hoy'
  },
  {
    id: 'dragon-ball-daima',
    title: 'Dragon Ball Daima',
    episode: 'Episodio 3 (En Emisión)',
    server: 'Streamwish [1080p]',
    thumbnail: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80',
    genre: 'Aventura, Shonen, Artes Marciales',
    rating: '9.6',
    synopsis: 'Goku y el Supremo Kaiosama inician su viaje hacia el Reino de los Demonios en su nueva aventura canon.',
    airingStatus: 'EN EMISIÓN',
    broadcastSchedule: 'Viernes',
    timeAgo: 'Estreno reciente'
  },
  {
    id: 'rezero-season-3',
    title: 'Re:Zero kara Hajimeru Isekai Seikatsu 3rd Season',
    episode: 'Episodio 4 (En Emisión)',
    server: 'Streamtape [HD]',
    thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80',
    genre: 'Isekai, Psicológico, Fantasía',
    rating: '9.7',
    synopsis: 'Subaru y Emilia llegan a la ciudad de compuertas de Priestella mientras el Culto de la Bruja prepara una emboscada.',
    airingStatus: 'EN EMISIÓN',
    broadcastSchedule: 'Miércoles',
    timeAgo: 'Estrenado ayer'
  },
  {
    id: 'bleach-tybw-p3',
    title: 'Bleach: Sennen Kessen-hen - Soukoku-tan (Part 3)',
    episode: 'Episodio 4 (En Emisión)',
    server: 'Voe [1080p]',
    thumbnail: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&auto=format&fit=crop&q=80',
    genre: 'Shonen, Acción, Shinigamis',
    rating: '9.5',
    synopsis: 'El Escuadrón Cero de la Guardia Real despliega sus poderes prohibidos para defender el Palacio del Rey Espíritu.',
    airingStatus: 'EN EMISIÓN',
    broadcastSchedule: 'Sábados',
    timeAgo: 'Esta semana'
  },
  {
    id: 'blue-lock-s2',
    title: 'Blue Lock vs. U-20 Japan (Season 2)',
    episode: 'Episodio 4 (En Emisión)',
    server: 'YourUpload [HD]',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
    genre: 'Deportes, Fútbol, Suspense',
    rating: '9.3',
    synopsis: 'Isagi y los delanteros del proyecto Blue Lock disputan los puestos titulares para enfrentar a la Selección Sub-20 de Japón.',
    airingStatus: 'EN EMISIÓN',
    broadcastSchedule: 'Sábados',
    timeAgo: 'Esta semana'
  },
  {
    id: 'ranma-remake',
    title: 'Ranma 1/2 (2024 Remake MAPPA)',
    episode: 'Episodio 3 (En Emisión)',
    server: 'Fembed [720p]',
    thumbnail: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=600&auto=format&fit=crop&q=80',
    genre: 'Comedia, Romance, Artes Marciales',
    rating: '9.2',
    synopsis: 'Ranma Saotome y Akane Tendo intentan convivir entre intensos duelos marciales y las maldiciones de las fuentes de Jusenkyo.',
    airingStatus: 'EN EMISIÓN',
    broadcastSchedule: 'Sábados',
    timeAgo: 'Esta semana'
  },
  {
    id: 'shangri-la-frontier-s2',
    title: 'Shangri-La Frontier Season 2',
    episode: 'Episodio 3 (En Emisión)',
    server: 'Mega [1080p]',
    thumbnail: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80',
    genre: 'Acción, Videojuegos, VRMMO',
    rating: '9.4',
    synopsis: 'Sunraku y sus compañeros continúan su asalto táctico contra los monstruos colosales y únicos de Shangri-La.',
    airingStatus: 'EN EMISIÓN',
    broadcastSchedule: 'Domingos',
    timeAgo: 'Esta semana'
  },
  {
    id: 'sao-ggo-2',
    title: 'Sword Art Online Alternative: Gun Gale Online II',
    episode: 'Episodio 3 (En Emisión)',
    server: 'Streamwish [1080p]',
    thumbnail: 'https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?w=600&auto=format&fit=crop&q=80',
    genre: 'Acción, Disparos, Battle Royale',
    rating: '9.1',
    synopsis: 'LLENN y el escuadrón LPFM regresan al tercer torneo Squad Jam con nuevas reglas y campos de batalla dinámicos.',
    airingStatus: 'EN EMISIÓN',
    broadcastSchedule: 'Viernes',
    timeAgo: 'Estreno reciente'
  },
  {
    id: 'blue-box',
    title: 'Ao no Hako (Blue Box)',
    episode: 'Episodio 4 (En Emisión)',
    server: 'Streamtape [HD]',
    thumbnail: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=600&auto=format&fit=crop&q=80',
    genre: 'Romance, Deportes, Bádminton',
    rating: '9.4',
    synopsis: 'Taiki Inomata entrena bádminton con dedicación mientras comparte casa con Chinatsu Kano de baloncesto.',
    airingStatus: 'EN EMISIÓN',
    broadcastSchedule: 'Jueves',
    timeAgo: 'Estrenado hoy'
  },
  {
    id: 'one-piece-egghead',
    title: 'One Piece: Egghead Arc',
    episode: 'Episodio 1120 (En Emisión)',
    server: 'Mega [1080p]',
    thumbnail: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80',
    genre: 'Shonen, Aventura, Piratas',
    rating: '9.7',
    synopsis: 'La transmisión global del Dr. Vegapunk revela los secretos del Siglo Vacío ante todo el planeta.',
    airingStatus: 'EN EMISIÓN',
    broadcastSchedule: 'Domingos',
    timeAgo: 'Esta semana'
  },
  {
    id: 'rurouni-kenshin-s2',
    title: 'Rurouni Kenshin: Kyoto Douran (Season 2)',
    episode: 'Episodio 3 (En Emisión)',
    server: 'Voe [1080p]',
    thumbnail: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80',
    genre: 'Samuráis, Histórico, Acción',
    rating: '9.3',
    synopsis: 'Kenshin Himura viaja hacia Kioto para detener la conspiración de Shishio Makoto antes de que incinere la paz de Japón.',
    airingStatus: 'EN EMISIÓN',
    broadcastSchedule: 'Jueves',
    timeAgo: 'Estrenado hoy'
  },
  {
    id: 'arifureta-s3',
    title: 'Arifureta Shokugyou de Sekai Saikyou Season 3',
    episode: 'Episodio 2 (En Emisión)',
    server: 'YourUpload [HD]',
    thumbnail: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=600&auto=format&fit=crop&q=80',
    genre: 'Isekai, Acción, Fantasía Oscura',
    rating: '9.0',
    synopsis: 'Hajime Nagumo y sus compañeras avanzan hacia la República de Haltina para conquistar el siguiente laberinto ancestral.',
    airingStatus: 'EN EMISIÓN',
    broadcastSchedule: 'Lunes',
    timeAgo: 'Esta semana'
  },
  {
    id: 'orb-movements',
    title: 'Chi: Chikyuu no Undou ni Tsuite',
    episode: 'Episodio 5 (En Emisión)',
    server: 'Fembed [720p]',
    thumbnail: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&auto=format&fit=crop&q=80',
    genre: 'Histórico, Drama, Filosofía',
    rating: '9.6',
    synopsis: 'Eruditos y astrónomos desafían a la Inquisición arriesgando sus vidas para demostrar la teoría heliocéntrica.',
    airingStatus: 'EN EMISIÓN',
    broadcastSchedule: 'Sábados',
    timeAgo: 'Esta semana'
  },
  {
    id: 'mecha-ude',
    title: 'Mecha-Ude: Mechanical Arms',
    episode: 'Episodio 4 (En Emisión)',
    server: 'Streamwish [1080p]',
    thumbnail: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80',
    genre: 'Ciencia Ficción, Mecha, Acción',
    rating: '8.9',
    synopsis: 'Hikaru y su brazo robótico sensible Arma huyen de corporaciones que buscan convertir a los Mecha-Ude en armas.',
    airingStatus: 'EN EMISIÓN',
    broadcastSchedule: 'Jueves',
    timeAgo: 'Estrenado hoy'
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

  // Sección actual: 'emision' (Inicio) o 'directorio' (Directorio oficial con buscador web)
  const [currentSection, setCurrentSection] = useState<'emision' | 'directorio'>('emision');
  const [directorySearch, setDirectorySearch] = useState<string>('');
  const [selectedGenre, setSelectedGenre] = useState<string>('Todos');
  const [selectedLetter, setSelectedLetter] = useState<string>('TODOS');

  // Favoritos interactivos
  const [activeCategoryTab, setActiveCategoryTab] = useState<'airing' | 'today' | 'favorites'>('airing');
  const [showFavoritesModal, setShowFavoritesModal] = useState<boolean>(false);
  const [favorites, setFavorites] = useState<FavoriteItem[]>([
    {
      id: 'dandadan',
      title: 'Dandadan',
      url: 'https://jkanime.net/dandadan/',
      savedAt: 'Estrenado hoy'
    },
    {
      id: 'dragon-ball-daima',
      title: 'Dragon Ball Daima',
      url: 'https://jkanime.net/dragon-ball-daima/',
      savedAt: 'Esta semana'
    },
    {
      id: 'rezero-season-3',
      title: 'Re:Zero 3rd Season',
      url: 'https://jkanime.net/re-zero-kara-hajimeru-isekai-seikatsu-3rd-season/',
      savedAt: 'Ayer'
    }
  ]);

  const containerRef = useRef<HTMLDivElement>(null);

  // Lista dinámica de Animés mostrada según la sección activa y filtros
  const displayedAnimes = SAMPLE_ANIMES.filter(anime => {
    if (currentSection === 'directorio') {
      // Filtros nativos del directorio de JKAnime
      const matchSearch = !directorySearch.trim() || 
        anime.title.toLowerCase().includes(directorySearch.toLowerCase()) ||
        anime.genre.toLowerCase().includes(directorySearch.toLowerCase()) ||
        anime.synopsis.toLowerCase().includes(directorySearch.toLowerCase());
      
      const matchGenre = selectedGenre === 'Todos' || anime.genre.toLowerCase().includes(selectedGenre.toLowerCase());
      
      const matchLetter = selectedLetter === 'TODOS' || 
        (selectedLetter === '#' && !isNaN(Number(anime.title[0]))) ||
        anime.title.toUpperCase().startsWith(selectedLetter);

      return matchSearch && matchGenre && matchLetter;
    }

    // Modo Emisión
    if (activeCategoryTab === 'favorites') {
      return favorites.some(f => f.id === anime.id);
    }
    if (activeCategoryTab === 'today') {
      const isToday = anime.timeAgo.toLowerCase().includes('hoy') || anime.timeAgo.toLowerCase().includes('reciente') || anime.timeAgo.toLowerCase().includes('ayer');
      if (!isToday) return false;
    }
    return true;
  });

  const currentAnimeId = selectedAnime ? selectedAnime.id : displayedAnimes[focusedIndex]?.id;
  const isCurrentFavorite = favorites.some(f => f.id === currentAnimeId);

  // Mostrar notificación breve tipo SnackBar
  const showToast = (text: string, isFav = false) => {
    setActiveToast({ text, isFav });
    setTimeout(() => {
      setActiveToast(null);
    }, 2500);
  };

  // Abrir y reproducir directamente un anime específico
  const handleSelectAnime = (anime: AnimeItem, idx?: number) => {
    if (idx !== undefined) {
      setFocusedIndex(idx);
    }
    setSelectedAnime(anime);
    setIsPlayingVideo(true);
    setHistoryStack(prev => [...prev, `anime-${anime.id}`]);
    setBlockedAdsCount(prev => prev + 2);
  };

  // Keyboard navigation for TV D-Pad remote control emulation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        if (e.key === 'Escape') {
          (e.target as HTMLElement)?.blur();
        }
        return;
      }

      const totalItems = displayedAnimes.length || 1;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setFocusedIndex(prev => (prev + 1) % totalItems);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setFocusedIndex(prev => (prev - 1 + totalItems) % totalItems);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setFocusedIndex(prev => (prev + 3) % totalItems);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setFocusedIndex(prev => (prev - 3 + totalItems) % totalItems);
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
  }, [focusedIndex, isPlayingVideo, historyStack, showExitDialog, showFavoritesModal, displayedAnimes, currentSection]);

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
    if (displayedAnimes.length > 0) {
      const current = displayedAnimes[Math.min(focusedIndex, displayedAnimes.length - 1)];
      if (current) {
        handleSelectAnime(current);
      }
    }
  };

  const handleBackNavigation = () => {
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
    if (currentSection === 'directorio') {
      setCurrentSection('emision');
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
    setCurrentSection('emision');
    setActiveCategoryTab('airing');
    setHistoryStack(['home']);
    setFocusedIndex(0);
    showToast('Inicio • Animés en Emisión');
  };

  const handleDirectorio = () => {
    setIsPlayingVideo(false);
    setSelectedAnime(null);
    setShowExitDialog(false);
    setShowFavoritesModal(false);
    setCurrentSection('directorio');
    setHistoryStack(prev => [...prev, 'directorio']);
    setFocusedIndex(0);
    showToast('Directorio Oficial • jkanime.net/directorio/');
  };

  // Toggle Favorito para cualquier anime puntual
  const handleToggleSpecificFavorite = (anime: AnimeItem) => {
    if (favorites.some(f => f.id === anime.id)) {
      setFavorites(prev => prev.filter(f => f.id !== anime.id));
      showToast(`Quitado de Favoritos: ${anime.title}`, false);
    } else {
      const newFav: FavoriteItem = {
        id: anime.id,
        title: anime.title,
        url: `https://jkanime.net/${anime.id}/`,
        savedAt: anime.timeAgo || 'Ahora mismo'
      };
      setFavorites(prev => [newFav, ...prev]);
      showToast(`Guardado en Favoritos: ${anime.title}`, true);
    }
  };

  // Toggle Favorito Rápido (Actual)
  const handleToggleFavorite = () => {
    const current = selectedAnime || displayedAnimes[focusedIndex] || SAMPLE_ANIMES[0];
    if (!current) return;
    handleToggleSpecificFavorite(current);
  };

  return (
    <div className="w-full flex flex-col items-center gap-6" ref={containerRef}>
      {/* Control bar / Mode switcher */}
      <div className="w-full max-w-6xl flex flex-wrap items-center justify-between gap-4 p-4 bg-[#141721] rounded-2xl border border-cyan-500/20 backdrop-blur">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-rose-500 animate-ping" />
          <div>
            <h2 className="text-white font-bold text-base flex items-center gap-2">
              <span>MiraiPlay • Animés en Emisión</span>
              <span className="text-[11px] bg-rose-500/20 text-rose-400 border border-rose-500/30 px-2.5 py-0.5 rounded-full font-mono uppercase tracking-wider flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
                Simulcast en Vivo
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Episodios de estreno transmitidos en vivo desde jkanime.net para Smart TV Caixun y Android Móvil.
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

            {/* Top Bar - Con Botón Destacado de Directorio y Favoritos */}
            <div className="h-14 bg-[#0D0E12] border-b border-[#1E2230] px-3 flex items-center justify-between z-30 relative select-none">
              <div className="flex items-center gap-2">
                <div className="px-2 py-0.5 rounded bg-gradient-to-r from-rose-500 via-cyan-400 to-blue-600 text-[#0D0E12] text-[11px] font-black tracking-widest">
                  MIRAI
                </div>
                <span className="text-white font-bold text-sm tracking-wider">PLAY</span>

                {/* Shield badge */}
                <div className="ml-1 hidden sm:flex items-center gap-1.5 bg-[#14272D] border border-cyan-500/40 px-2 py-0.5 rounded-full">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="text-[10px] font-bold text-cyan-400">
                    {blockedAdsCount}
                  </span>
                </div>

                {/* Botón Sección: EN EMISIÓN */}
                <button
                  onClick={handleHome}
                  className={`ml-1 px-2.5 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1.5 border ${
                    currentSection === 'emision' && !isPlayingVideo
                      ? 'bg-rose-950/60 border-rose-500/60 text-rose-300 shadow-sm shadow-rose-500/30'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${currentSection === 'emision' && !isPlayingVideo ? 'bg-rose-500 animate-pulse' : 'bg-slate-500'}`} />
                  <span className="text-[10px] font-black">EN EMISIÓN</span>
                </button>

                {/* 🌟 BOTÓN DESTACADO: DIRECTORIO OFICIAL JKANIME 🌟 */}
                <button
                  onClick={handleDirectorio}
                  className={`px-3 py-1 rounded-lg text-xs font-extrabold transition flex items-center gap-1.5 border ${
                    currentSection === 'directorio' && !isPlayingVideo
                      ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-[#0D0E12] border-cyan-300 shadow-md shadow-cyan-400/40 font-black'
                      : 'bg-[#162A35] text-cyan-300 border-cyan-500/50 hover:bg-cyan-500/20'
                  }`}
                  title="Directorio completo de jkanime.net con buscador y filtros nativos"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span className="text-[11px] tracking-wide">DIRECTORIO</span>
                </button>
              </div>

              {/* Actions: Favorite, List, Home, Reload, Exit */}
              <div className="flex items-center gap-1">
                {/* 1. Guardar / Quitar Favorito Rápido */}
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

                {/* 2. Ver Lista de Favoritos */}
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

                {/* 3. Inicio */}
                <button
                  onClick={handleHome}
                  title="Inicio (Animés en Emisión)"
                  className="p-1.5 rounded-lg text-slate-300 hover:text-cyan-400 hover:bg-slate-800 transition"
                >
                  <Home className="w-4 h-4" />
                </button>

                {/* 4. Recargar */}
                <button
                  onClick={handleReload}
                  title="Recargar página"
                  className="p-1.5 rounded-lg text-slate-300 hover:text-cyan-400 hover:bg-slate-800 transition"
                >
                  <RotateCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-cyan-400' : ''}`} />
                </button>

                {/* 5. Salir */}
                <button
                  onClick={handleBackNavigation}
                  title="Volver / Salir"
                  className="p-1.5 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 transition"
                >
                  <Power className="w-4 h-4" />
                </button>
              </div>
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
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-cyan-300 bg-black/60 px-3 py-1 rounded-full border border-cyan-500/40">
                          {selectedAnime.server}
                        </span>
                        <span className="text-xs font-mono text-rose-300 bg-rose-950/60 px-3 py-1 rounded-full border border-rose-500/40 font-bold">
                          ● EN EMISIÓN
                        </span>
                      </div>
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
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wide">
                          ● Transmisión: {selectedAnime.broadcastSchedule}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">• {selectedAnime.timeAgo}</span>
                      </div>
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
                /* Home Catalog Screen - Animés en Emisión o Directorio Oficial */
                <div className="flex flex-col gap-4">
                  {currentSection === 'directorio' ? (
                    /* Banner de Directorio Oficial de JKAnime */
                    <>
                      <div className="relative rounded-2xl overflow-hidden border border-cyan-500/40 bg-gradient-to-r from-[#102430] via-[#141721] to-[#0D0E12] p-4 flex flex-col justify-end min-h-[125px]">
                        <div className="flex items-center gap-2 mb-1.5">
                          <div className="flex items-center gap-1.5 bg-cyan-500/20 border border-cyan-500/40 px-2.5 py-0.5 rounded-full">
                            <Globe className="w-3.5 h-3.5 text-cyan-400" />
                            <span className="text-[10px] font-black text-cyan-300 uppercase tracking-wider">
                              https://jkanime.net/directorio/
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-400 font-mono hidden sm:inline">
                            Directorio y Buscador Nativo Web
                          </span>
                        </div>
                        <h1 className="text-lg md:text-xl font-black text-white leading-tight">
                          Directorio Completo de Animés
                        </h1>
                        <p className="text-xs text-slate-300 mt-1 max-w-xl">
                          Navega por todo el catálogo general de JKAnime. Utiliza el buscador y los filtros web de géneros y letras sin ventanas emergentes de publicidad.
                        </p>
                      </div>

                      {/* Buscador Nativo del Directorio de la Web */}
                      <div className="bg-[#141721] border border-cyan-500/30 rounded-xl p-3 flex flex-col gap-2.5">
                        <div className="flex items-center gap-2 px-1">
                          <Search className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                          <input
                            type="text"
                            value={directorySearch}
                            onChange={(e) => {
                              setDirectorySearch(e.target.value);
                              setFocusedIndex(0);
                            }}
                            placeholder="Buscador nativo de la web JKAnime (escribe cualquier anime o título)..."
                            className="w-full bg-transparent text-xs text-white placeholder-slate-500 focus:outline-hidden"
                          />
                          {directorySearch && (
                            <button
                              onClick={() => {
                                setDirectorySearch('');
                                setFocusedIndex(0);
                              }}
                              className="text-slate-400 hover:text-white p-1"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>

                        {/* Filtros de Géneros Nativos de JKAnime */}
                        <div className="flex flex-wrap gap-1.5 pt-1.5 border-t border-slate-800">
                          {['Todos', 'Acción', 'Aventura', 'Comedia', 'Fantasía', 'Isekai', 'Shonen', 'Sobrenatural'].map((genre) => (
                            <button
                              key={genre}
                              onClick={() => {
                                setSelectedGenre(genre);
                                setFocusedIndex(0);
                              }}
                              className={`text-[10px] px-2.5 py-0.5 rounded-md font-semibold transition ${
                                selectedGenre === genre
                                  ? 'bg-cyan-400 text-[#0D0E12] font-black shadow-sm shadow-cyan-400/30'
                                  : 'bg-slate-800/80 text-slate-300 hover:text-white'
                              }`}
                            >
                              {genre}
                            </button>
                          ))}
                        </div>

                        {/* Filtro Alfabeto */}
                        <div className="flex flex-wrap gap-1 pt-1.5 border-t border-slate-800/60 overflow-x-auto text-[9px] font-mono">
                          {['TODOS', '#', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'R', 'S', 'T', 'U', 'V', 'W', 'Z'].map((letter) => (
                            <button
                              key={letter}
                              onClick={() => {
                                setSelectedLetter(letter);
                                setFocusedIndex(0);
                              }}
                              className={`px-1.5 py-0.5 rounded transition ${
                                selectedLetter === letter
                                  ? 'bg-cyan-500 text-[#0D0E12] font-black'
                                  : 'text-slate-400 hover:text-white'
                              }`}
                            >
                              {letter}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    /* Hero banner for Airing Animes */
                    <>
                      <div className="relative rounded-2xl overflow-hidden border border-rose-500/30 bg-gradient-to-r from-rose-950/40 via-[#141721] to-[#0D0E12] p-4 flex flex-col justify-end min-h-[135px]">
                        <div className="flex items-center gap-2 mb-1.5">
                          <div className="flex items-center gap-1.5 bg-rose-500/20 border border-rose-500/40 px-2.5 py-0.5 rounded-full">
                            <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                            <span className="text-[10px] font-black text-rose-400 uppercase tracking-wider">
                              Transmisión Simulcast • Temporada Actual
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-400 font-mono hidden sm:inline">
                            Episodios recién subidos a jkanime.net
                          </span>
                        </div>
                        <h1 className="text-lg md:text-xl font-black text-white leading-tight">
                          Cartelera de Animés en Emisión
                        </h1>
                        <p className="text-xs text-slate-300 line-clamp-2 mt-1 max-w-xl">
                          Explora y reproduce los últimos capítulos estrenados esta semana en emisión simultánea. Selecciona con el D-Pad o toca para reproducir directamente.
                        </p>
                      </div>

                      {/* Filter tabs: Todos en Emisión, Estrenos de Hoy, Mis Favoritos */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setActiveCategoryTab('airing');
                              setFocusedIndex(0);
                            }}
                            className={`text-xs px-3 py-1 rounded-lg font-bold transition flex items-center gap-1.5 ${
                              activeCategoryTab === 'airing'
                                ? 'bg-rose-500 text-white shadow-sm shadow-rose-500/30'
                                : 'bg-[#141721] text-slate-400 hover:text-white border border-slate-800'
                            }`}
                          >
                            <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping" />
                            <span>En Emisión ({SAMPLE_ANIMES.length})</span>
                          </button>

                          <button
                            onClick={() => {
                              setActiveCategoryTab('today');
                              setFocusedIndex(0);
                            }}
                            className={`text-xs px-3 py-1 rounded-lg font-bold transition flex items-center gap-1.5 ${
                              activeCategoryTab === 'today'
                                ? 'bg-cyan-500 text-[#0D0E12] shadow-sm shadow-cyan-500/30'
                                : 'bg-[#141721] text-slate-400 hover:text-white border border-slate-800'
                            }`}
                          >
                            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                            <span>Estrenos de Hoy</span>
                          </button>

                          <button
                            onClick={() => {
                              setActiveCategoryTab('favorites');
                              setFocusedIndex(0);
                            }}
                            className={`text-xs px-3 py-1 rounded-lg font-bold transition flex items-center gap-1.5 ${
                              activeCategoryTab === 'favorites'
                                ? 'bg-cyan-500 text-[#0D0E12] shadow-sm shadow-cyan-500/30'
                                : 'bg-[#141721] text-slate-400 hover:text-white border border-slate-800'
                            }`}
                          >
                            <Star className="w-3.5 h-3.5 fill-current" />
                            <span>Favoritos ({favorites.length})</span>
                          </button>
                        </div>

                        <span className="text-[10px] text-slate-500 font-mono hidden sm:inline">
                          D-Pad o Clic para reproducir
                        </span>
                      </div>
                    </>
                  )}

                  {displayedAnimes.length === 0 ? (
                    <div className="py-12 px-4 text-center rounded-2xl bg-[#141721] border border-slate-800 flex flex-col items-center justify-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-400">
                        <Search className="w-6 h-6" />
                      </div>
                      <h4 className="text-sm font-bold text-white">
                        {currentSection === 'directorio'
                          ? `No se encontraron animes en el directorio con los filtros seleccionados`
                          : activeCategoryTab === 'favorites'
                          ? 'No tienes series en emisión guardadas en Favoritos'
                          : 'No se encontraron animes en emisión'}
                      </h4>
                      <p className="text-xs text-slate-400 max-w-sm">
                        {currentSection === 'directorio'
                          ? 'Prueba limpiar el texto de búsqueda o seleccionar "Todos" en géneros.'
                          : 'Toca la estrella en cualquier anime en emisión para agregarlo a tu lista rápida.'}
                      </p>
                      <button
                        onClick={() => {
                          if (currentSection === 'directorio') {
                            setDirectorySearch('');
                            setSelectedGenre('Todos');
                            setSelectedLetter('TODOS');
                          } else {
                            setActiveCategoryTab('airing');
                          }
                          setFocusedIndex(0);
                        }}
                        className="px-4 py-1.5 bg-cyan-400 text-[#0D0E12] text-xs font-bold rounded-lg hover:bg-cyan-300 transition"
                      >
                        Restablecer filtros
                      </button>
                    </div>
                  ) : (
                    <div className={`grid gap-3 ${deviceMode === 'tv' ? 'grid-cols-3' : 'grid-cols-2'}`}>
                      {displayedAnimes.map((anime, idx) => {
                        const isFocused = focusedIndex === idx;
                        const isFav = favorites.some(f => f.id === anime.id);

                        return (
                          <div
                            key={anime.id}
                            onClick={() => handleSelectAnime(anime, idx)}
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
                              
                              {/* Airing badge & Focus */}
                              <div className="absolute top-1.5 left-1.5 flex items-center gap-1 z-10">
                                <span className="bg-rose-600/90 text-white text-[9px] font-black px-1.5 py-0.5 rounded flex items-center gap-1 shadow">
                                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                                  EN EMISIÓN
                                </span>
                                {isFocused && (
                                  <div className="bg-cyan-400 text-[#0D0E12] text-[9px] font-black px-1.5 py-0.5 rounded shadow">
                                    FOCUS
                                  </div>
                                )}
                              </div>

                              {/* Time tag & Favorite Button */}
                              <div className="absolute top-1.5 right-1.5 flex items-center gap-1 z-10">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleToggleSpecificFavorite(anime);
                                  }}
                                  title={isFav ? "Quitar de favoritos" : "Guardar en favoritos"}
                                  className={`p-1 rounded-md backdrop-blur transition ${
                                    isFav
                                      ? 'bg-cyan-500 text-[#0D0E12] shadow-sm shadow-cyan-400/50'
                                      : 'bg-black/70 text-slate-300 hover:text-cyan-400 hover:bg-black/90'
                                  }`}
                                >
                                  <Star className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                                </button>
                                <div className="bg-black/75 backdrop-blur text-[10px] text-rose-300 px-1.5 py-0.5 rounded font-mono font-bold">
                                  {anime.timeAgo}
                                </div>
                              </div>
                            </div>

                            <div className="p-2.5">
                              <div className="flex items-center justify-between text-[10px] mb-1">
                                <span className="text-rose-400 font-bold uppercase tracking-wider text-[9px] flex items-center gap-1">
                                  <span>●</span> {anime.broadcastSchedule}
                                </span>
                                <span className="text-slate-400 font-mono text-[9px]">★ {anime.rating}</span>
                              </div>
                              <h4 className="text-xs font-bold text-white truncate group-hover:text-cyan-300 transition">
                                {anime.title}
                              </h4>
                              <p className="text-[10px] text-slate-400 truncate mb-1">
                                {anime.genre}
                              </p>
                              <div className="flex items-center justify-between text-[10px] pt-1 border-t border-slate-800/80">
                                <span className="text-cyan-400 font-bold">{anime.episode}</span>
                                <span className="text-slate-500">{anime.server}</span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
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
                                handleSelectAnime(item);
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

            {/* Quick Actions Top row: Directorio, Favorite, List */}
            <div className="grid grid-cols-3 gap-2 mb-3">
              <button
                onClick={handleDirectorio}
                className="flex flex-col items-center justify-center gap-1 p-2 rounded-xl bg-[#0D0E12] hover:bg-cyan-950/40 text-slate-300 hover:text-cyan-400 border border-slate-800 transition"
              >
                <Globe className="w-4 h-4 text-cyan-400" />
                <span className="text-[10px] font-bold">DIRECTORIO</span>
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
                onClick={() => setFocusedIndex(prev => (prev - 3 + (displayedAnimes.length || 1)) % (displayedAnimes.length || 1))}
                className="absolute top-2 inset-x-0 mx-auto w-12 h-10 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:bg-slate-800/80 rounded-t-xl transition active:scale-95"
                title="Arriba"
              >
                <ArrowUp className="w-5 h-5" />
              </button>

              <button
                onClick={() => setFocusedIndex(prev => (prev + 3) % (displayedAnimes.length || 1))}
                className="absolute bottom-2 inset-x-0 mx-auto w-12 h-10 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:bg-slate-800/80 rounded-b-xl transition active:scale-95"
                title="Abajo"
              >
                <ArrowDown className="w-5 h-5" />
              </button>

              <button
                onClick={() => setFocusedIndex(prev => (prev - 1 + (displayedAnimes.length || 1)) % (displayedAnimes.length || 1))}
                className="absolute left-2 inset-y-0 my-auto w-10 h-12 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:bg-slate-800/80 rounded-l-xl transition active:scale-95"
                title="Izquierda"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <button
                onClick={() => setFocusedIndex(prev => (prev + 1) % (displayedAnimes.length || 1))}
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
