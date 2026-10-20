import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_inappwebview/flutter_inappwebview.dart';
import 'package:flutter_spinkit/flutter_spinkit.dart';
import '../services/adblock_engine.dart';

/// Pantalla Principal MiraiPlay:
/// - Visor en tiempo real de JKAnime con InAppWebView
/// - Motor agresivo de bloqueo de publicidad y redirecciones en tiempo real
/// - Control y navegación mediante D-Pad para Smart TV (Caixun) y Móvil
/// - Gestión de navegación segura con PopScope
class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  InAppWebViewController? _webViewController;
  final String _initialUrl = 'https://jkanime.net/';
  
  bool _isLoading = true;
  double _loadProgress = 0.0;
  bool _hasError = false;
  String _errorMessage = '';
  int _blockedAdsCount = 0;
  bool _isTvMode = false;
  bool _showTopBar = true;

  // Nodo de foco exclusivo para captura de eventos de control remoto D-Pad
  final FocusNode _tvFocusNode = FocusNode();

  final InAppWebViewSettings _webViewSettings = InAppWebViewSettings(
    useShouldOverrideUrlLoading: true,
    mediaPlaybackRequiresUserGesture: false,
    allowsInlineMediaPlayback: true,
    javaScriptEnabled: true,
    javaScriptCanOpenWindowsAutomatically: false, // Bloqueo nativo de window.open
    supportMultipleWindows: false, // Impedir apertura de nuevas pestañas publicitarias
    transparentBackground: false,
    useHybridComposition: true,
    hardwareAcceleration: true,
    clearCache: false,
    cacheEnabled: true,
    verticalScrollBarEnabled: false,
    horizontalScrollBarEnabled: false,
    mixedContentMode: MixedContentMode.MIXED_CONTENT_ALWAYS_ALLOW, // Vital para videos en CDNs HTTP
    userAgent: 'Mozilla/5.0 (Linux; Android 10; SmartTV) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 MiraiPlay/1.0',
  );

  @override
  void initState() {
    super.initState();
    // Ocultar barras de sistema para modo cine inmersivo
    SystemChrome.setEnabledSystemUIMode(SystemUiMode.immersiveSticky);
  }

  @override
  void dispose() {
    _tvFocusNode.dispose();
    super.dispose();
  }

  /// Inyecta el script JavaScript de bloqueo agresivo en el contexto de navegación
  Future<void> _injectAggressiveAdBlocker() async {
    if (_webViewController == null) return;
    try {
      await _webViewController!.evaluateJavascript(
        source: AdBlockEngine.aggressiveAdBlockScript,
      );
      if (mounted) {
        setState(() {
          _blockedAdsCount += 3;
        });
      }
    } catch (e) {
      debugPrint('[MiraiPlay] Error inyectando AdBlocker: $e');
    }
  }

  /// Manejo de teclas del control remoto físico (D-Pad de Smart TV Caixun)
  KeyEventResult _handleTvRemoteKeyEvent(FocusNode node, KeyEvent event) {
    if (event is! KeyDownEvent) {
      return KeyEventResult.ignored;
    }

    final key = event.logicalKey;

    // Desplazamiento D-Pad hacia Arriba
    if (key == LogicalKeyboardKey.arrowUp) {
      _webViewController?.scrollBy(x: 0, y: -180, animated: true);
      return KeyEventResult.handled;
    }

    // Desplazamiento D-Pad hacia Abajo
    if (key == LogicalKeyboardKey.arrowDown) {
      _webViewController?.scrollBy(x: 0, y: 180, animated: true);
      return KeyEventResult.handled;
    }

    // Desplazamiento D-Pad hacia Izquierda
    if (key == LogicalKeyboardKey.arrowLeft) {
      _webViewController?.scrollBy(x: -120, y: 0, animated: true);
      return KeyEventResult.handled;
    }

    // Desplazamiento D-Pad hacia Derecha
    if (key == LogicalKeyboardKey.arrowRight) {
      _webViewController?.scrollBy(x: 120, y: 0, animated: true);
      return KeyEventResult.handled;
    }

    // Botón Centro / OK del control remoto (Simula un click o activa reproductor)
    if (key == LogicalKeyboardKey.select ||
        key == LogicalKeyboardKey.enter ||
        key == LogicalKeyboardKey.numpadEnter) {
      _webViewController?.evaluateJavascript(
        source: '''
        (function() {
          const activeEl = document.activeElement;
          if (activeEl && typeof activeEl.click === 'function') {
            activeEl.click();
          } else {
            // Intentar pulsar el botón de play del video visible si existe
            const playBtn = document.querySelector('.vjs-big-play-button, button.play, .play-button');
            if (playBtn) playBtn.click();
          }
        })();
        ''',
      );
      return KeyEventResult.handled;
    }

    // Botón Menú del control remoto: alternar visibilidad de la barra superior
    if (key == LogicalKeyboardKey.contextMenu || key == LogicalKeyboardKey.f1) {
      setState(() {
        _showTopBar = !_showTopBar;
      });
      return KeyEventResult.handled;
    }

    return KeyEventResult.ignored;
  }

  /// Manejo de navegación hacia atrás con PopScope
  Future<void> _handleBackNavigation(bool didPop) async {
    if (didPop) return;

    if (_webViewController != null) {
      final canGoBack = await _webViewController!.canGoBack();
      if (canGoBack) {
        await _webViewController!.goBack();
        return;
      }
    }

    if (!mounted) return;

    // Diálogo elegante Dark Cinema para confirmar la salida
    final shouldExit = await showDialog<bool>(
      context: context,
      barrierColor: Colors.black.withOpacity(0.85),
      builder: (context) => AlertDialog(
        backgroundColor: const Color(0xFF141721),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(16),
          side: const BorderSide(color: Color(0xFF00F0FF), width: 1.2),
        ),
        title: Row(
          children: const [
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
          '¿Deseas salir de MiraiPlay y volver al menú principal de tu televisor?',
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
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(8),
              ),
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

  @override
  Widget build(BuildContext context) {
    return PopScope(
      canPop: false,
      onPopInvoked: _handleBackNavigation,
      child: Scaffold(
        backgroundColor: const Color(0xFF0D0E12),
        body: Focus(
          focusNode: _tvFocusNode,
          autofocus: true,
          onKeyEvent: _handleTvRemoteKeyEvent,
          child: SafeArea(
            child: Column(
              children: [
                // Barra Superior Minimalista (MiraiPlay Top Bar Cinema)
                if (_showTopBar) _buildTopBar(),

                // Progreso de carga discreto azul neón
                if (_isLoading)
                  LinearProgressIndicator(
                    value: _loadProgress,
                    backgroundColor: const Color(0xFF141721),
                    valueColor: const AlwaysStoppedAnimation<Color>(Color(0xFF00F0FF)),
                    minHeight: 2.5,
                  ),

                // Área Principal del WebView
                Expanded(
                  child: Stack(
                    children: [
                      InAppWebView(
                        initialUrlRequest: URLRequest(
                          url: WebUri(_initialUrl),
                        ),
                        initialSettings: _webViewSettings,
                        onWebViewCreated: (controller) {
                          _webViewController = controller;
                          _injectAggressiveAdBlocker();
                        },
                        onLoadStart: (controller, url) {
                          setState(() {
                            _isLoading = true;
                            _hasError = false;
                          });
                          _injectAggressiveAdBlocker();
                        },
                        onProgressChanged: (controller, progress) {
                          setState(() {
                            _loadProgress = progress / 100;
                          });
                        },
                        onLoadStop: (controller, url) async {
                          setState(() {
                            _isLoading = false;
                          });
                          await _injectAggressiveAdBlocker();
                        },
                        onReceivedError: (controller, request, error) {
                          // Solo marcar error si falla la página raíz o el documento principal
                          if (request.isForMainFrame ?? false) {
                            setState(() {
                              _hasError = true;
                              _errorMessage = error.description;
                              _isLoading = false;
                            });
                          }
                        },
                        shouldOverrideUrlLoading: (controller, navigationAction) async {
                          final uri = navigationAction.request.url;
                          if (uri == null) {
                            return NavigationActionPolicy.CANCEL;
                          }

                          final urlString = uri.toString();

                          // Verificar mediante el motor de AdBlock si la URL es permitida
                          if (AdBlockEngine.isUrlAllowed(urlString)) {
                            return NavigationActionPolicy.ALLOW;
                          }

                          // Si es una redirección publicitaria o ventana emergente externa: CANCELAR
                          debugPrint('[MiraiPlay AdBlock] Redirección no deseada bloqueada: $urlString');
                          if (mounted) {
                            setState(() {
                              _blockedAdsCount++;
                            });
                          }
                          return NavigationActionPolicy.CANCEL;
                        },
                      ),

                      // Overlay elegante con flutter_spinkit mientras carga
                      if (_isLoading && _loadProgress < 0.75)
                        Container(
                          color: const Color(0xFF0D0E12).withOpacity(0.85),
                          child: Center(
                            child: Column(
                              mainAxisSize: MainAxisSize.min,
                              children: const [
                                SpinKitDoubleBounce(
                                  color: Color(0xFF00F0FF),
                                  size: 55.0,
                                ),
                                SizedBox(height: 20),
                                Text(
                                  'Cargando catálogo JKAnime...',
                                  style: TextStyle(
                                    color: Colors.white70,
                                    fontSize: 14,
                                    letterSpacing: 0.8,
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ),

                      // Vista de error si no hay conexión a internet
                      if (_hasError)
                        _buildErrorScreen(),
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

  /// Construye la barra superior estilo reproductor de streaming Dark Mode Cinema
  Widget _buildTopBar() {
    return Container(
      height: 52,
      padding: const EdgeInsets.symmetric(horizontal: 16),
      decoration: const BoxDecoration(
        color: Color(0xFF0D0E12),
        border: Border(
          bottom: BorderSide(color: Color(0xFF1E2230), width: 1),
        ),
      ),
      child: Row(
        children: [
          // Logo e Identidad de Marca
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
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
                fontSize: 13,
                letterSpacing: 1.5,
              ),
            ),
          ),
          const SizedBox(width: 8),
          const Text(
            'PLAY',
            style: TextStyle(
              color: Colors.white,
              fontWeight: FontWeight.bold,
              fontSize: 15,
              letterSpacing: 1.2,
            ),
          ),
          const SizedBox(width: 12),
          // Indicador de Escudo AdBlock activo
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
            decoration: BoxDecoration(
              color: const Color(0xFF14272D),
              borderRadius: BorderRadius.circular(12),
              border: Border.all(color: const Color(0xFF00F0FF).withOpacity(0.4)),
            ),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                const Icon(Icons.shield_rounded, color: Color(0xFF00F0FF), size: 14),
                const SizedBox(width: 4),
                Text(
                  'ADBLOCK PRO ($_blockedAdsCount)',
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
          // Botón Inicio
          IconButton(
            tooltip: 'Inicio (JKAnime)',
            icon: const Icon(Icons.home_rounded, color: Colors.white70, size: 22),
            onPressed: () {
              _webViewController?.loadUrl(
                urlRequest: URLRequest(url: WebUri(_initialUrl)),
              );
            },
          ),
          // Botón Recargar
          IconButton(
            tooltip: 'Recargar página',
            icon: const Icon(Icons.refresh_rounded, color: Colors.white70, size: 22),
            onPressed: () {
              _webViewController?.reload();
            },
          ),
          // Botón Salir / Minimizar
          IconButton(
            tooltip: 'Salir',
            icon: const Icon(Icons.power_settings_new_rounded, color: Color(0xFFFF5252), size: 22),
            onPressed: () => _handleBackNavigation(false),
          ),
        ],
      ),
    );
  }

  /// Vista de error con botón de reintento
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
                : 'No se pudo conectar a los servidores de streaming de JKAnime. Revisa la conexión de tu Smart TV.',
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
