import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_inappwebview/flutter_inappwebview.dart';
import 'package:flutter_spinkit/flutter_spinkit.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../services/adblock_engine.dart';

/// Modelo de datos para las series guardadas en Favoritos
class FavoriteAnime {
  final String title;
  final String url;
  final String savedAt;

  FavoriteAnime({
    required this.title,
    required this.url,
    required this.savedAt,
  });

  Map<String, dynamic> toMap() => {
    'title': title,
    'url': url,
    'savedAt': savedAt,
  };

  factory FavoriteAnime.fromMap(Map<String, dynamic> map) {
    return FavoriteAnime(
      title: map['title'] ?? 'Anime sin título',
      url: map['url'] ?? 'https://jkanime.net/',
      savedAt: map['savedAt'] ?? '',
    );
  }

  String toJson() => json.encode(toMap());
  factory FavoriteAnime.fromJson(String source) => FavoriteAnime.fromMap(json.decode(source));
}

/// Pantalla Principal MiraiPlay: Navegador Dedicado de Sitio Único (Single-Site Browser)
/// Restringido exclusivamente al ecosistema de jkanime.net.
/// Optimizado para Android Móvil y Android TV (Caixun Smart TV con D-Pad).
class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  InAppWebViewController? _webViewController;
  
  // 1. RESTRICCIÓN ESTRICTA DE SITIO ÚNICO: URL base fija
  static const String _initialUrl = 'https://jkanime.net/';
  String _currentUrl = 'https://jkanime.net/';
  String _currentTitle = 'JKAnime';

  // Estados de carga y visualización
  bool _isLoading = true;
  double _loadProgress = 0.0;
  bool _hasError = false;
  String _errorMessage = '';
  int _blockedAdsCount = 0;
  bool _isFirstLoad = true;

  // Sistema de Favoritos con persistencia local
  List<FavoriteAnime> _favorites = [];
  bool _isCurrentUrlFavorite = false;
  static const String _favoritesStorageKey = 'miraiplay_favorites_v1';

  // Nodo de foco exclusivo para control remoto D-Pad (Smart TV Caixun)
  final FocusNode _tvFocusNode = FocusNode();

  /// Configuración optimizada del WebView para streaming fluido y sin pop-ups
  final InAppWebViewSettings _webViewSettings = InAppWebViewSettings(
    javaScriptEnabled: true,
    domStorageEnabled: true,
    databaseEnabled: true,
    javaScriptCanOpenWindowsAutomatically: true,
    useShouldOverrideUrlLoading: true,
    mediaPlaybackRequiresUserGesture: false,
    allowsInlineMediaPlayback: true,
    supportMultipleWindows: false, // Forzar a que todo enlace abra en el mismo visor
    cacheEnabled: true,
    clearCache: false,
    hardwareAcceleration: true,
    useHybridComposition: true,
    mixedContentMode: MixedContentMode.MIXED_CONTENT_ALWAYS_ALLOW,
    allowFileAccessFromFileURLs: true,
    allowUniversalAccessFromFileURLs: true,
    verticalScrollBarEnabled: false,
    horizontalScrollBarEnabled: false,
    transparentBackground: false,
    userAgent: 'Mozilla/5.0 (Linux; Android 11; SmartTV Build/RQ3A.210905.001) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36 MiraiPlay/1.0',
  );

  @override
  void initState() {
    super.initState();
    SystemChrome.setEnabledSystemUIMode(SystemUiMode.immersiveSticky);
    _loadFavoritesFromStorage();

    // Desactivar spinner inicial tras tiempo prudente de arranque
    Future.delayed(const Duration(seconds: 3), () {
      if (mounted && _isFirstLoad) {
        setState(() => _isFirstLoad = false);
      }
    });
  }

  @override
  void dispose() {
    _tvFocusNode.dispose();
    super.dispose();
  }

  // =========================================================================
  // GESTIÓN DE FAVORITOS (SHARED PREFERENCES)
  // =========================================================================

  Future<void> _loadFavoritesFromStorage() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final List<String>? rawList = prefs.getStringList(_favoritesStorageKey);
      if (rawList != null && mounted) {
        setState(() {
          _favorites = rawList.map((item) => FavoriteAnime.fromJson(item)).toList();
          _checkIfCurrentUrlIsFavorite();
        });
      }
    } catch (e) {
      debugPrint('[MiraiPlay Favoritos] Error al cargar: $e');
    }
  }

  Future<void> _saveFavoritesToStorage() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final List<String> rawList = _favorites.map((fav) => fav.toJson()).toList();
      await prefs.setStringList(_favoritesStorageKey, rawList);
    } catch (e) {
      debugPrint('[MiraiPlay Favoritos] Error al guardar: $e');
    }
  }

  String _cleanUrlForComparison(String url) {
    var cleaned = url.trim().toLowerCase();
    if (cleaned.endsWith('/')) {
      cleaned = cleaned.substring(0, cleaned.length - 1);
    }
    return cleaned;
  }

  void _checkIfCurrentUrlIsFavorite() {
    final cleanCurrent = _cleanUrlForComparison(_currentUrl);
    final exists = _favorites.any(
      (fav) => _cleanUrlForComparison(fav.url) == cleanCurrent,
    );
    if (_isCurrentUrlFavorite != exists) {
      setState(() => _isCurrentUrlFavorite = exists);
    }
  }

  Future<void> _toggleQuickFavorite() async {
    if (_webViewController == null) return;

    String pageTitle = _currentTitle;
    try {
      final webTitle = await _webViewController!.getTitle();
      if (webTitle != null && webTitle.trim().isNotEmpty) {
        pageTitle = webTitle
            .replaceAll(RegExp(r'(-|—)\s*JKAnime', caseSensitive: false), '')
            .replaceAll('JKAnime', '')
            .replaceAll('| Ver Online', '')
            .trim();
        if (pageTitle.isEmpty) pageTitle = 'Anime JKAnime';
      }
    } catch (_) {}

    final cleanCurrent = _cleanUrlForComparison(_currentUrl);
    final existingIndex = _favorites.indexWhere(
      (fav) => _cleanUrlForComparison(fav.url) == cleanCurrent,
    );

    if (existingIndex >= 0) {
      final removed = _favorites.removeAt(existingIndex);
      await _saveFavoritesToStorage();
      setState(() => _isCurrentUrlFavorite = false);

      if (mounted) {
        ScaffoldMessenger.of(context).hideCurrentSnackBar();
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            backgroundColor: const Color(0xFF1E2230),
            content: Row(
              children: [
                const Icon(Icons.star_outline_rounded, color: Colors.white70, size: 20),
                const SizedBox(width: 10),
                Expanded(
                  child: Text(
                    'Eliminado de Favoritos: ${removed.title}',
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(color: Colors.white70),
                  ),
                ),
              ],
            ),
            duration: const Duration(seconds: 2),
          ),
        );
      }
    } else {
      final now = DateTime.now();
      final formattedDate =
          '${now.day.toString().padLeft(2, '0')}/${now.month.toString().padLeft(2, '0')} ${now.hour.toString().padLeft(2, '0')}:${now.minute.toString().padLeft(2, '0')}';

      final newFavorite = FavoriteAnime(
        title: pageTitle,
        url: _currentUrl,
        savedAt: formattedDate,
      );

      _favorites.insert(0, newFavorite);
      await _saveFavoritesToStorage();
      setState(() => _isCurrentUrlFavorite = true);

      if (mounted) {
        ScaffoldMessenger.of(context).hideCurrentSnackBar();
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            backgroundColor: const Color(0xFF141721),
            content: Row(
              children: [
                const Icon(Icons.star_rounded, color: Color(0xFF00F0FF), size: 20),
                const SizedBox(width: 10),
                Expanded(
                  child: Text(
                    'Guardado en Favoritos: $pageTitle',
                    style: const TextStyle(
                      color: Color(0xFF00F0FF),
                      fontWeight: FontWeight.bold,
                    ),
                    overflow: TextOverflow.ellipsis,
                  ),
                ),
              ],
            ),
            duration: const Duration(seconds: 2),
          ),
        );
      }
    }
  }

  void _openFavoritesSheet() {
    showModalBottomSheet(
      context: context,
      backgroundColor: const Color(0xFF0D0E12),
      isScrollControlled: true,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
        side: BorderSide(color: Color(0xFF1E2230), width: 1.2),
      ),
      builder: (context) {
        return StatefulBuilder(
          builder: (context, setSheetState) {
            return Container(
              padding: const EdgeInsets.all(20),
              constraints: BoxConstraints(
                maxHeight: MediaQuery.of(context).size.height * 0.75,
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                mainAxisSize: MainAxisSize.min,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Row(
                        children: [
                          Container(
                            padding: const EdgeInsets.all(8),
                            decoration: BoxDecoration(
                              color: const Color(0xFF14272D),
                              borderRadius: BorderRadius.circular(10),
                              border: Border.all(
                                color: const Color(0xFF00F0FF).withValues(alpha: 0.4),
                              ),
                            ),
                            child: const Icon(
                              Icons.star_rounded,
                              color: Color(0xFF00F0FF),
                              size: 22,
                            ),
                          ),
                          const SizedBox(width: 12),
                          Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              const Text(
                                'Mis Favoritos',
                                style: TextStyle(
                                  color: Colors.white,
                                  fontSize: 18,
                                  fontWeight: FontWeight.bold,
                                ),
                              ),
                              Text(
                                '${_favorites.length} series guardadas',
                                style: const TextStyle(
                                  color: Colors.white54,
                                  fontSize: 12,
                                ),
                              ),
                            ],
                          ),
                        ],
                      ),
                      IconButton(
                        icon: const Icon(Icons.close_rounded, color: Colors.white70),
                        onPressed: () => Navigator.of(context).pop(),
                      ),
                    ],
                  ),
                  const SizedBox(height: 16),
                  const Divider(color: Color(0xFF1E2230), height: 1),
                  const SizedBox(height: 12),

                  if (_favorites.isEmpty)
                    const Padding(
                      padding: EdgeInsets.symmetric(vertical: 40),
                      child: Center(
                        child: Column(
                          children: [
                            Icon(Icons.bookmark_border_rounded, color: Colors.white30, size: 54),
                            SizedBox(height: 12),
                            Text(
                              'Aún no has guardado ninguna serie',
                              style: TextStyle(
                                color: Colors.white70,
                                fontSize: 15,
                                fontWeight: FontWeight.bold,
                              ),
                            ),
                            SizedBox(height: 6),
                            Text(
                              'Presiona la estrella en la barra superior mientras ves un anime para guardarlo.',
                              textAlign: TextAlign.center,
                              style: TextStyle(color: Colors.white38, fontSize: 12),
                            ),
                          ],
                        ),
                      ),
                    )
                  else
                    Flexible(
                      child: ListView.separated(
                        shrinkWrap: true,
                        itemCount: _favorites.length,
                        separatorBuilder: (_, __) => const SizedBox(height: 8),
                        itemBuilder: (context, index) {
                          final fav = _favorites[index];
                          return Container(
                            decoration: BoxDecoration(
                              color: const Color(0xFF141721),
                              borderRadius: BorderRadius.circular(12),
                              border: Border.all(color: const Color(0xFF1E2230)),
                            ),
                            child: ListTile(
                              contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
                              leading: Container(
                                width: 40,
                                height: 40,
                                decoration: BoxDecoration(
                                  color: const Color(0xFF0D0E12),
                                  borderRadius: BorderRadius.circular(8),
                                  border: Border.all(
                                    color: const Color(0xFF00F0FF).withValues(alpha: 0.3),
                                  ),
                                ),
                                child: const Icon(
                                  Icons.play_arrow_rounded,
                                  color: Color(0xFF00F0FF),
                                  size: 24,
                                ),
                              ),
                              title: Text(
                                fav.title,
                                style: const TextStyle(
                                  color: Colors.white,
                                  fontWeight: FontWeight.bold,
                                  fontSize: 14,
                                ),
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                              ),
                              subtitle: Text(
                                'Guardado: ${fav.savedAt}',
                                style: const TextStyle(color: Colors.white38, fontSize: 11),
                              ),
                              trailing: IconButton(
                                icon: const Icon(
                                  Icons.delete_outline_rounded,
                                  color: Color(0xFFFF5252),
                                  size: 20,
                                ),
                                tooltip: 'Eliminar de favoritos',
                                onPressed: () async {
                                  _favorites.removeAt(index);
                                  await _saveFavoritesToStorage();
                                  setSheetState(() {});
                                  setState(() => _checkIfCurrentUrlIsFavorite());
                                },
                              ),
                              onTap: () {
                                Navigator.of(context).pop();
                                _loadUrlInWebView(fav.url);
                              },
                            ),
                          );
                        },
                      ),
                    ),
                ],
              ),
            );
          },
        );
      },
    );
  }

  void _loadUrlInWebView(String url) {
    if (_webViewController != null) {
      _webViewController!.loadUrl(
        urlRequest: URLRequest(url: WebUri(url)),
      );
    }
  }

  // =========================================================================
  // CONTROL REMOTO D-PAD (SMART TV CAIXUN / ANDROID TV)
  // =========================================================================

  KeyEventResult _handleTvRemoteKeyEvent(FocusNode node, KeyEvent event) {
    if (event is! KeyDownEvent) return KeyEventResult.ignored;

    final key = event.logicalKey;

    // Desplazamiento vertical fluido
    if (key == LogicalKeyboardKey.arrowUp) {
      _webViewController?.scrollBy(x: 0, y: -220, animated: true);
      return KeyEventResult.handled;
    }
    if (key == LogicalKeyboardKey.arrowDown) {
      _webViewController?.scrollBy(x: 0, y: 220, animated: true);
      return KeyEventResult.handled;
    }

    // Desplazamiento horizontal
    if (key == LogicalKeyboardKey.arrowLeft) {
      _webViewController?.scrollBy(x: -180, y: 0, animated: true);
      return KeyEventResult.handled;
    }
    if (key == LogicalKeyboardKey.arrowRight) {
      _webViewController?.scrollBy(x: 180, y: 0, animated: true);
      return KeyEventResult.handled;
    }

    // Tecla SELECT / ENTER: Clic sobre elemento enfocado, botón play o servidor
    if (key == LogicalKeyboardKey.select ||
        key == LogicalKeyboardKey.enter ||
        key == LogicalKeyboardKey.numpadEnter) {
      _webViewController?.evaluateJavascript(
        source: '''
        (function() {
          const activeEl = document.activeElement;
          if (activeEl && typeof activeEl.click === 'function' && activeEl !== document.body) {
            activeEl.click();
          } else {
            const clickable = document.querySelector('.vjs-big-play-button, button.play, .play-button, .btn-server, [data-server], .anime__item a, #listado a');
            if (clickable) clickable.click();
          }
        })();
        ''',
      );
      return KeyEventResult.handled;
    }

    return KeyEventResult.ignored;
  }

  // =========================================================================
  // NAVEGACIÓN HACIA ATRÁS (POPSCOPE)
  // =========================================================================

  Future<void> _handleBackNavigation(bool didPop, [dynamic result]) async {
    if (didPop) return;

    if (_webViewController != null) {
      final canGoBack = await _webViewController!.canGoBack();
      if (canGoBack) {
        await _webViewController!.goBack();
        return;
      }
    }

    if (!mounted) return;

    final shouldExit = await showDialog<bool>(
      context: context,
      barrierColor: Colors.black.withValues(alpha: 0.85),
      builder: (context) => AlertDialog(
        backgroundColor: const Color(0xFF141721),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(16),
          side: const BorderSide(color: Color(0xFF00F0FF), width: 1.2),
        ),
        title: const Row(
          children: [
            Icon(Icons.live_tv_rounded, color: Color(0xFF00F0FF), size: 26),
            SizedBox(width: 10),
            Text(
              'MiraiPlay',
              style: TextStyle(
                color: Colors.white,
                fontWeight: FontWeight.bold,
                fontSize: 18,
              ),
            ),
          ],
        ),
        content: const Text(
          '¿Deseas salir de MiraiPlay y volver al inicio?',
          style: TextStyle(color: Color(0xFFB0B3C6), fontSize: 14),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: const Text(
              'CANCELAR',
              style: TextStyle(color: Colors.white70, fontWeight: FontWeight.bold),
            ),
          ),
          ElevatedButton(
            style: ElevatedButton.styleFrom(
              backgroundColor: const Color(0xFF00F0FF),
              foregroundColor: const Color(0xFF0D0E12),
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
            ),
            onPressed: () => Navigator.of(context).pop(true),
            child: const Text(
              'SALIR',
              style: TextStyle(fontWeight: FontWeight.w900),
            ),
          ),
        ],
      ),
    );

    if (shouldExit == true) {
      SystemNavigator.pop();
    }
  }

  // =========================================================================
  // BUILD PRINCIPAL
  // =========================================================================

  @override
  Widget build(BuildContext context) {
    return PopScope(
      canPop: false,
      onPopInvokedWithResult: (didPop, result) {
        _handleBackNavigation(didPop, result);
      },
      child: Scaffold(
        backgroundColor: const Color(0xFF0D0E12),
        body: Focus(
          focusNode: _tvFocusNode,
          autofocus: true,
          onKeyEvent: _handleTvRemoteKeyEvent,
          child: SafeArea(
            child: Column(
              children: [
                // 4. BARRA SUPERIOR MINIMALISTA (SIN BARRA DE URL LIBRE)
                _buildTopBar(),

                // Barra de progreso delgada
                if (_isLoading)
                  LinearProgressIndicator(
                    value: _loadProgress > 0 ? _loadProgress : null,
                    backgroundColor: const Color(0xFF141721),
                    valueColor: const AlwaysStoppedAnimation<Color>(Color(0xFF00F0FF)),
                    minHeight: 2.5,
                  ),

                Expanded(
                  child: Stack(
                    children: [
                      // VISOR INAPPWEBVIEW RESTRINGIDO A SITIO ÚNICO
                      InAppWebView(
                        initialUrlRequest: URLRequest(
                          url: WebUri(_initialUrl),
                        ),
                        initialSettings: _webViewSettings,
                        onWebViewCreated: (controller) {
                          _webViewController = controller;
                          _webViewController?.evaluateJavascript(source: AdBlockEngine.aggressiveAdBlockScript);
                        },
                        onLoadStart: (controller, url) {
                          if (url != null) {
                            _currentUrl = url.toString();
                            _checkIfCurrentUrlIsFavorite();
                          }
                          setState(() {
                            _isLoading = true;
                            _hasError = false;
                          });
                          _webViewController?.evaluateJavascript(source: AdBlockEngine.aggressiveAdBlockScript);
                        },
                        onProgressChanged: (controller, progress) {
                          setState(() {
                            _loadProgress = progress / 100.0;
                            if (progress >= 85) {
                              _isLoading = false;
                              _isFirstLoad = false;
                            }
                          });
                        },
                        onLoadStop: (controller, url) async {
                          if (url != null) {
                            _currentUrl = url.toString();
                          }
                          final title = await controller.getTitle();
                          if (title != null && title.trim().isNotEmpty) {
                            _currentTitle = title;
                          }
                          _checkIfCurrentUrlIsFavorite();
                          setState(() {
                            _isLoading = false;
                            _isFirstLoad = false;
                          });
                          _webViewController?.evaluateJavascript(source: AdBlockEngine.aggressiveAdBlockScript);
                        },
                        onReceivedError: (controller, request, error) {
                          if (request.isForMainFrame ?? false) {
                            setState(() {
                              _hasError = true;
                              _errorMessage = error.description;
                              _isLoading = false;
                              _isFirstLoad = false;
                            });
                          }
                        },

                        // 2. BLINDAJE DE URLS Y FILTRADO ESTRICTO DE SITIO ÚNICO
                        shouldOverrideUrlLoading: (controller, navigationAction) async {
                          final uri = navigationAction.request.url;
                          if (uri == null) return NavigationActionPolicy.CANCEL;

                          final scheme = uri.scheme.toLowerCase();
                          // Permitir esquemas internos seguros
                          if (scheme == 'javascript' || scheme == 'about' || scheme == 'data' || scheme == 'blob') {
                            return NavigationActionPolicy.ALLOW;
                          }

                          // Bloquear cualquier esquema no web
                          if (scheme != 'http' && scheme != 'https') {
                            return NavigationActionPolicy.CANCEL;
                          }

                          final urlString = uri.toString();
                          final host = uri.host.toLowerCase();

                          // PERMITIR EXCLUSIVAMENTE JKANIME Y SUS RUTAS INTERNAS
                          if (host == 'jkanime.net' || host.endsWith('.jkanime.net') || host.contains('jkanime')) {
                            return NavigationActionPolicy.ALLOW;
                          }

                          // PERMITIR SERVIDORES DE VIDEO LEGÍTIMOS
                          if (AdBlockEngine.isUrlAllowed(urlString)) {
                            return NavigationActionPolicy.ALLOW;
                          }

                          // SI ES UN IFRAME EMBEBIDO INTERNO Y NO ES PUBLICIDAD CONOCIDA
                          final isMainFrame = navigationAction.isForMainFrame;
                          if (!isMainFrame && !AdBlockEngine.isBlockedUrl(urlString)) {
                            return NavigationActionPolicy.ALLOW;
                          }

                          // BLOQUEO SILENCIOSO DE ANUNCIOS Y REDIRECCIONES EXTERNAS
                          debugPrint('[MiraiPlay AdBlock] Anuncio externo bloqueado: $urlString');
                          if (mounted) {
                            setState(() => _blockedAdsCount++);
                          }
                          return NavigationActionPolicy.CANCEL;
                        },
                      ),

                      // Animación de bienvenida inicial no bloqueante
                      if (_isFirstLoad && _isLoading)
                        IgnorePointer(
                          ignoring: true,
                          child: Container(
                            color: const Color(0xFF0D0E12).withValues(alpha: 0.65),
                            child: const Center(
                              child: Column(
                                mainAxisSize: MainAxisSize.min,
                                children: [
                                  SpinKitDoubleBounce(
                                    color: Color(0xFF00F0FF),
                                    size: 50.0,
                                  ),
                                  SizedBox(height: 16),
                                  Text(
                                    'MiraiPlay — Conectando con JKAnime...',
                                    style: TextStyle(
                                      color: Colors.white70,
                                      fontSize: 13,
                                      letterSpacing: 0.6,
                                    ),
                                  ),
                                ],
                              ),
                            ),
                          ),
                        ),

                      if (_hasError) _buildErrorScreen(),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  // =========================================================================
  // BARRA SUPERIOR MINIMALISTA
  // =========================================================================

  Widget _buildTopBar() {
    return Container(
      height: 50,
      padding: const EdgeInsets.symmetric(horizontal: 12),
      decoration: const BoxDecoration(
        color: Color(0xFF0D0E12),
        border: Border(bottom: BorderSide(color: Color(0xFF1E2230), width: 1)),
      ),
      child: Row(
        children: [
          // 1. Logotipo MiraiPlay
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
            decoration: BoxDecoration(
              gradient: const LinearGradient(
                colors: [Color(0xFF00F0FF), Color(0xFF0072FF)],
              ),
              borderRadius: BorderRadius.circular(6),
            ),
            child: const Text(
              'MIRAI',
              style: TextStyle(
                color: Color(0xFF0D0E12),
                fontWeight: FontWeight.w900,
                fontSize: 12,
                letterSpacing: 1.4,
              ),
            ),
          ),
          const SizedBox(width: 6),
          const Text(
            'PLAY',
            style: TextStyle(
              color: Colors.white,
              fontWeight: FontWeight.bold,
              fontSize: 14,
              letterSpacing: 1.1,
            ),
          ),
          const SizedBox(width: 10),

          // 2. Contador Visual de Anuncios Bloqueados
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 2),
            decoration: BoxDecoration(
              color: const Color(0xFF14272D),
              borderRadius: BorderRadius.circular(10),
              border: Border.all(color: const Color(0xFF00F0FF).withValues(alpha: 0.4)),
            ),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                const Icon(Icons.shield_rounded, color: Color(0xFF00F0FF), size: 12),
                const SizedBox(width: 4),
                Text(
                  '$_blockedAdsCount',
                  style: const TextStyle(
                    color: Color(0xFF00F0FF),
                    fontSize: 10,
                    fontWeight: FontWeight.bold,
                  ),
                ),
              ],
            ),
          ),

          const Spacer(),

          // 3. Botón de Favorito Rápido (Estrella)
          IconButton(
            tooltip: _isCurrentUrlFavorite ? 'Quitar de Favoritos' : 'Guardar en Favoritos',
            icon: Icon(
              _isCurrentUrlFavorite ? Icons.star_rounded : Icons.star_border_rounded,
              color: _isCurrentUrlFavorite ? const Color(0xFF00F0FF) : Colors.white70,
              size: 22,
            ),
            onPressed: _toggleQuickFavorite,
          ),

          // 4. Lista de Favoritos Guardados
          IconButton(
            tooltip: 'Mis Favoritos',
            icon: Stack(
              clipBehavior: Clip.none,
              children: [
                const Icon(Icons.bookmark_rounded, color: Colors.white70, size: 21),
                if (_favorites.isNotEmpty)
                  Positioned(
                    right: -2,
                    top: -2,
                    child: Container(
                      padding: const EdgeInsets.all(2.5),
                      decoration: const BoxDecoration(
                        color: Color(0xFF00F0FF),
                        shape: BoxShape.circle,
                      ),
                      constraints: const BoxConstraints(minWidth: 8, minHeight: 8),
                    ),
                  ),
              ],
            ),
            onPressed: _openFavoritesSheet,
          ),

          // 5. Botón de Inicio (Vuelve a jkanime.net)
          IconButton(
            tooltip: 'Ir a Inicio JKAnime',
            icon: const Icon(Icons.home_rounded, color: Colors.white70, size: 21),
            onPressed: () => _loadUrlInWebView(_initialUrl),
          ),

          // 6. Botón de Recarga
          IconButton(
            tooltip: 'Recargar página',
            icon: const Icon(Icons.refresh_rounded, color: Colors.white70, size: 21),
            onPressed: () => _webViewController?.reload(),
          ),

          // 7. Salir de la app
          IconButton(
            tooltip: 'Salir',
            icon: const Icon(Icons.power_settings_new_rounded, color: Color(0xFFFF5252), size: 20),
            onPressed: () => _handleBackNavigation(false),
          ),
        ],
      ),
    );
  }

  Widget _buildErrorScreen() {
    return Container(
      color: const Color(0xFF0D0E12),
      width: double.infinity,
      padding: const EdgeInsets.all(24),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const Icon(Icons.wifi_off_rounded, color: Color(0xFFFF5252), size: 64),
          const SizedBox(height: 16),
          const Text(
            'Error de Conexión',
            style: TextStyle(
              color: Colors.white,
              fontSize: 20,
              fontWeight: FontWeight.bold,
            ),
          ),
          const SizedBox(height: 8),
          Text(
            _errorMessage.isNotEmpty
                ? _errorMessage
                : 'No se pudo conectar a los servidores de JKAnime. Revisa la conexión de tu dispositivo o Smart TV.',
            textAlign: TextAlign.center,
            style: const TextStyle(color: Colors.white60, fontSize: 13),
          ),
          const SizedBox(height: 24),
          ElevatedButton.icon(
            style: ElevatedButton.styleFrom(
              backgroundColor: const Color(0xFF00F0FF),
              foregroundColor: const Color(0xFF0D0E12),
              padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 12),
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
            ),
            icon: const Icon(Icons.refresh_rounded),
            label: const Text(
              'REINTENTAR',
              style: TextStyle(fontWeight: FontWeight.bold),
            ),
            onPressed: () {
              setState(() {
                _hasError = false;
                _isLoading = true;
              });
              _webViewController?.reload();
            },
          ),
        ],
      ),
    );
  }
}
