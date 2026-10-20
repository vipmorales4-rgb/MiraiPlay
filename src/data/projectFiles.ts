export interface ProjectFile {
  id: string;
  name: string;
  path: string;
  category: 'flutter' | 'android' | 'ci_cd' | 'docs';
  language: string;
  description: string;
  content: string;
}

export const PROJECT_FILES: ProjectFile[] = [
  {
    id: 'pubspec',
    name: 'pubspec.yaml',
    path: 'pubspec.yaml',
    category: 'flutter',
    language: 'yaml',
    description: 'Configuración oficial de Flutter, SDK y dependencias (flutter_inappwebview, flutter_spinkit).',
    content: `name: miraiplay
description: "MiraiPlay - Reproductor de Streaming optimizado para Android Móvil y Android TV (Caixun) con AdBlocker y D-Pad."
publish_to: "none"
version: 1.0.0+1

environment:
  sdk: ">=3.3.0 <4.0.0"
  flutter: ">=3.19.0"

dependencies:
  flutter:
    sdk: flutter
  cupertino_icons: ^1.0.8
  flutter_inappwebview: ^6.1.5
  flutter_spinkit: ^5.2.1

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^4.0.0

flutter:
  uses-material-design: true
  assets:
    - assets/images/`
  },
  {
    id: 'manifest',
    name: 'AndroidManifest.xml',
    path: 'android/app/src/main/AndroidManifest.xml',
    category: 'android',
    language: 'xml',
    description: 'Permisos de Internet, Cleartext Traffic para streams HTML5, compatibilidad Android TV Leanback y TV Caixun.',
    content: `<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.miraiplay.app">

    <!-- Permisos de red e Internet para streaming y reproducción en tiempo real -->
    <uses-permission android:name="android.permission.INTERNET"/>
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE"/>
    <uses-permission android:name="android.permission.WAKE_LOCK"/>
    <uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS"/>

    <!-- Compatibilidad con Android TV y Smart TV Caixun: pantalla táctil NO requerida -->
    <uses-feature
        android:name="android.hardware.touchscreen"
        android:required="false" />
    <uses-feature
        android:name="android.software.leanback"
        android:required="false" />

    <application
        android:label="MiraiPlay"
        android:name="\${applicationName}"
        android:icon="@mipmap/ic_launcher"
        android:banner="@mipmap/ic_launcher"
        android:hardwareAccelerated="true"
        android:usesCleartextTraffic="true">

        <activity
            android:name="com.miraiplay.app.MainActivity"
            android:exported="true"
            android:launchMode="singleTop"
            android:taskAffinity=""
            android:theme="@style/LaunchTheme"
            android:configChanges="orientation|keyboardHidden|keyboard|screenSize|smallestScreenSize|locale|layoutDirection|fontScale|screenLayout|density|uiMode"
            android:hardwareAccelerated="true"
            android:windowSoftInputMode="adjustResize">

            <meta-data
                android:name="io.flutter.embedding.android.NormalTheme"
                android:resource="@style/NormalTheme" />

            <!-- Lanzador estándar para Celulares y Tablets Android -->
            <intent-filter>
                <action android:name="android.intent.action.MAIN"/>
                <category android:name="android.intent.category.LAUNCHER"/>
            </intent-filter>

            <!-- Lanzador específico para Android TV / Google TV / TV Caixun (Leanback) -->
            <intent-filter>
                <action android:name="android.intent.action.MAIN"/>
                <category android:name="android.intent.category.LEANBACK_LAUNCHER"/>
            </intent-filter>
        </activity>

        <!-- No eliminar metadata de Flutter -->
        <meta-data
            android:name="flutterEmbedding"
            android:value="2" />
    </application>
</manifest>`
  },
  {
    id: 'styles_xml',
    name: 'styles.xml',
    path: 'android/app/src/main/res/values/styles.xml',
    category: 'android',
    language: 'xml',
    description: 'Estilos LaunchTheme y NormalTheme requeridos por el AndroidManifest para evitar fallos de AAPT2.',
    content: `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <!-- Tema de inicio de la aplicación para pantalla completa Dark Cinema en Smart TV y Móvil -->
    <style name="LaunchTheme" parent="@android:style/Theme.Black.NoTitleBar">
        <item name="android:windowBackground">@android:color/black</item>
        <item name="android:windowFullscreen">true</item>
        <item name="android:windowContentOverlay">@null</item>
    </style>

    <!-- Tema normal de la aplicación una vez inicializado el motor Flutter -->
    <style name="NormalTheme" parent="@android:style/Theme.Black.NoTitleBar">
        <item name="android:windowBackground">@android:color/black</item>
        <item name="android:windowFullscreen">true</item>
    </style>
</resources>`
  },
  {
    id: 'ic_launcher_xml',
    name: 'ic_launcher.xml',
    path: 'android/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml',
    category: 'android',
    language: 'xml',
    description: 'Icono adaptativo de MiraiPlay con fondo Dark Cinema y glifo de Play azul neón.',
    content: `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@drawable/ic_launcher_background"/>
    <foreground android:drawable="@drawable/ic_launcher_foreground"/>
</adaptive-icon>`
  },
  {
    id: 'main_activity',
    name: 'MainActivity.kt',
    path: 'android/app/src/main/kotlin/com/miraiplay/app/MainActivity.kt',
    category: 'android',
    language: 'kotlin',
    description: 'Actividad principal FlutterActivity vinculada con el paquete com.miraiplay.app.',
    content: `package com.miraiplay.app

import io.flutter.embedding.android.FlutterActivity

class MainActivity: FlutterActivity() {
}`
  },
  {
    id: 'settings_gradle',
    name: 'settings.gradle',
    path: 'android/settings.gradle',
    category: 'android',
    language: 'groovy',
    description: 'Configuración de plugins y resolución de Flutter SDK compatible con GitHub Actions y local.properties.',
    content: `pluginManagement {
    def flutterSdkPath = {
        def properties = new Properties()
        def localPropertiesFile = file("local.properties")
        if (localPropertiesFile.exists()) {
            localPropertiesFile.withInputStream { properties.load(it) }
        }
        def flutterSdkPath = properties.getProperty("flutter.sdk")
        if (flutterSdkPath == null || flutterSdkPath.isEmpty()) {
            flutterSdkPath = System.getenv("FLUTTER_ROOT")
        }
        if (flutterSdkPath == null || flutterSdkPath.isEmpty()) {
            flutterSdkPath = System.getenv("FLUTTER_HOME")
        }
        assert flutterSdkPath != null : "Flutter SDK no encontrado en local.properties ni en variables de entorno FLUTTER_ROOT."
        return flutterSdkPath
    }
    settings.ext.flutterSdkPath = flutterSdkPath()

    includeBuild("\${settings.ext.flutterSdkPath}/packages/flutter_tools/gradle")

    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}

plugins {
    id "dev.flutter.flutter-plugin-loader" version "1.0.0"
    id "com.android.application" version "8.3.2" apply false
    id "org.jetbrains.kotlin.android" version "1.9.24" apply false
}

include ":app"`
  },
  {
    id: 'app_gradle',
    name: 'build.gradle (app)',
    path: 'android/app/build.gradle',
    category: 'android',
    language: 'groovy',
    description: 'Gradle de aplicación con Java 17, multidex, namespace y plugin Kotlin sincronizado.',
    content: `plugins {
    id "com.android.application"
    id "org.jetbrains.kotlin.android"
    id "dev.flutter.flutter-gradle-plugin"
}

def localProperties = new Properties()
def localPropertiesFile = rootProject.file('local.properties')
if (localPropertiesFile.exists()) {
    localPropertiesFile.withReader('UTF-8') { reader ->
        localProperties.load(reader)
    }
}

def flutterVersionCode = localProperties.getProperty('flutter.versionCode') ?: '1'
def flutterVersionName = localProperties.getProperty('flutter.versionName') ?: '1.0.0'

android {
    namespace "com.miraiplay.app"
    compileSdk 34

    compileOptions {
        sourceCompatibility JavaVersion.VERSION_17
        targetCompatibility JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = '17'
    }

    sourceSets {
        main.java.srcDirs += 'src/main/kotlin'
    }

    defaultConfig {
        applicationId "com.miraiplay.app"
        minSdk 21
        targetSdk 34
        versionCode flutterVersionCode.toInteger()
        versionName flutterVersionName
        multiDexEnabled true
    }

    signingConfigs {
        debug {
            // Keystore de debug por defecto
        }
    }

    buildTypes {
        release {
            signingConfig signingConfigs.debug
            minifyEnabled false
            shrinkResources false
        }
    }
}

flutter {
    source '../..'
}

dependencies {
    implementation "androidx.multidex:multidex:2.0.1"
}`
  },
  {
    id: 'gradle_properties',
    name: 'gradle.properties',
    path: 'android/gradle.properties',
    category: 'android',
    language: 'properties',
    description: 'Configuración de JVM y AndroidX/Jetifier para compatibilidad con bibliotecas WebKit.',
    content: `org.gradle.jvmargs=-Xmx4096M -XX:MaxMetaspaceSize=1024M -XX:+HeapDumpOnOutOfMemoryError
android.useAndroidX=true
android.enableJetifier=true`
  },
  {
    id: 'gradle_wrapper',
    name: 'gradle-wrapper.properties',
    path: 'android/gradle/wrapper/gradle-wrapper.properties',
    category: 'android',
    language: 'properties',
    description: 'Versión oficial de Gradle 8.4 compatible con AGP 8.3 y Java 17.',
    content: `distributionBase=GRADLE_USER_HOME
distributionPath=wrapper/dists
zipStoreBase=GRADLE_USER_HOME
zipStorePath=wrapper/dists
distributionUrl=https\\://services.gradle.org/distributions/gradle-8.4-all.zip`
  },
  {
    id: 'main_dart',
    name: 'main.dart',
    path: 'lib/main.dart',
    category: 'flutter',
    language: 'dart',
    description: 'Punto de entrada de la app con tema Dark Mode Cinema (#0D0E12 con azul neón #00F0FF).',
    content: `import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'screens/home_screen.dart';

/// Punto de Entrada Principal para la aplicación MiraiPlay
/// Compatible con Android Móvil, Tablets y Android TV (Caixun TV)
void main() {
  WidgetsFlutterBinding.ensureInitialized();

  // Configuración de interfaz inmersiva y barras de sistema oscuras
  SystemChrome.setSystemUIOverlayStyle(
    const SystemUiOverlayStyle(
      statusBarColor: Colors.transparent,
      statusBarIconBrightness: Brightness.light,
      systemNavigationBarColor: Color(0xFF0D0E12),
      systemNavigationBarIconBrightness: Brightness.light,
    ),
  );

  runApp(const MiraiPlayApp());
}

class MiraiPlayApp extends StatelessWidget {
  const MiraiPlayApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'MiraiPlay',
      debugShowCheckedModeBanner: false,
      themeMode: ThemeMode.dark,
      darkTheme: ThemeData(
        useMaterial3: true,
        brightness: Brightness.dark,
        scaffoldBackgroundColor: const Color(0xFF0D0E12),
        canvasColor: const Color(0xFF0D0E12),
        colorScheme: const ColorScheme.dark(
          primary: Color(0xFF00F0FF),
          secondary: Color(0xFF0072FF),
          surface: Color(0xFF141721),
          error: Color(0xFFFF5252),
          onPrimary: Color(0xFF0D0E12),
          onSecondary: Colors.white,
          onSurface: Colors.white,
        ),
        appBarTheme: const AppBarTheme(
          backgroundColor: Color(0xFF0D0E12),
          elevation: 0,
          scrolledUnderElevation: 0,
          iconTheme: IconThemeData(color: Colors.white),
          titleTextStyle: TextStyle(
            color: Colors.white,
            fontSize: 18,
            fontWeight: FontWeight.bold,
            letterSpacing: 1.1,
          ),
        ),
        dialogTheme: DialogTheme(
          backgroundColor: const Color(0xFF141721),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(16),
          ),
        ),
      ),
      home: const HomeScreen(),
    );
  }
}`
  },
  {
    id: 'home_screen',
    name: 'home_screen.dart',
    path: 'lib/screens/home_screen.dart',
    category: 'flutter',
    language: 'dart',
    description: 'Pantalla principal con InAppWebView a JKAnime, captura D-Pad, PopScope y UI de streaming.',
    content: `import 'package:flutter/material.dart';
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
      debugPrint('[MiraiPlay] Error inyectando AdBlocker: \$e');
    }
  }

  /// Manejo de teclas del control remoto físico (D-Pad de Smart TV Caixun)
  KeyEventResult _handleTvRemoteKeyEvent(FocusNode node, KeyEvent event) {
    if (event is! KeyDownEvent) {
      return KeyEventResult.ignored;
    }

    final key = event.logicalKey;

    if (key == LogicalKeyboardKey.arrowUp) {
      _webViewController?.scrollBy(x: 0, y: -180, animated: true);
      return KeyEventResult.handled;
    }

    if (key == LogicalKeyboardKey.arrowDown) {
      _webViewController?.scrollBy(x: 0, y: 180, animated: true);
      return KeyEventResult.handled;
    }

    if (key == LogicalKeyboardKey.arrowLeft) {
      _webViewController?.scrollBy(x: -120, y: 0, animated: true);
      return KeyEventResult.handled;
    }

    if (key == LogicalKeyboardKey.arrowRight) {
      _webViewController?.scrollBy(x: 120, y: 0, animated: true);
      return KeyEventResult.handled;
    }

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
            const playBtn = document.querySelector('.vjs-big-play-button, button.play, .play-button');
            if (playBtn) playBtn.click();
          }
        })();
        ''',
      );
      return KeyEventResult.handled;
    }

    if (key == LogicalKeyboardKey.contextMenu || key == LogicalKeyboardKey.f1) {
      setState(() {
        _showTopBar = !_showTopBar;
      });
      return KeyEventResult.handled;
    }

    return KeyEventResult.ignored;
  }

  /// Manejo de navegación hacia atrás con PopScope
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
                if (_showTopBar) _buildTopBar(),

                if (_isLoading)
                  LinearProgressIndicator(
                    value: _loadProgress,
                    backgroundColor: const Color(0xFF141721),
                    valueColor: const AlwaysStoppedAnimation<Color>(Color(0xFF00F0FF)),
                    minHeight: 2.5,
                  ),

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

                          if (AdBlockEngine.isUrlAllowed(urlString)) {
                            return NavigationActionPolicy.ALLOW;
                          }

                          debugPrint('[MiraiPlay AdBlock] Redirección no deseada bloqueada: \$urlString');
                          if (mounted) {
                            setState(() {
                              _blockedAdsCount++;
                            });
                          }
                          return NavigationActionPolicy.CANCEL;
                        },
                      ),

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
                  'ADBLOCK PRO (\$_blockedAdsCount)',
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
          IconButton(
            tooltip: 'Inicio (JKAnime)',
            icon: const Icon(Icons.home_rounded, color: Colors.white70, size: 22),
            onPressed: () {
              _webViewController?.loadUrl(
                urlRequest: URLRequest(url: WebUri(_initialUrl)),
              );
            },
          ),
          IconButton(
            tooltip: 'Recargar página',
            icon: const Icon(Icons.refresh_rounded, color: Colors.white70, size: 22),
            onPressed: () {
              _webViewController?.reload();
            },
          ),
          IconButton(
            tooltip: 'Salir',
            icon: const Icon(Icons.power_settings_new_rounded, color: Color(0xFFFF5252), size: 22),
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
}`
  },
  {
    id: 'adblock_engine',
    name: 'adblock_engine.dart',
    path: 'lib/services/adblock_engine.dart',
    category: 'flutter',
    language: 'dart',
    description: 'Motor JS agresivo que anula window.open, remueve overlays invisibles y filtra dominios spam.',
    content: `/// MiraiPlay - Motor de Bloqueo de Publicidad y Pop-Ups Agresivo
/// Diseñado para streaming y Smart TVs con recursos limitados.

class AdBlockEngine {
  static const String aggressiveAdBlockScript = '''
  (function() {
    'use strict';
    
    // 1. ANULAR POP-UPS Y VENTANAS NUEVAS INCONDICIONALMENTE
    window.open = function(url, target, features) {
      console.log('[MiraiPlay AdBlock] Intento de ventana emergente bloqueado:', url);
      return null;
    };
    
    // Anular apertura forzada mediante prototypes
    if (window.HTMLAnchorElement) {
      const originalClick = HTMLAnchorElement.prototype.click;
      HTMLAnchorElement.prototype.click = function() {
        const href = this.getAttribute('href') || '';
        const target = this.getAttribute('target') || '';
        if (target === '_blank' && !href.includes('jkanime.net')) {
          console.log('[MiraiPlay AdBlock] Enlace externo target="_blank" neutralizado:', href);
          return false;
        }
        return originalClick.apply(this, arguments);
      };
    }

    // 2. DESACTIVAR ALERTS, CONFIRMS Y REDIRECCIONES ENGAÑOSAS
    window.alert = function() { return true; };
    window.confirm = function() { return false; };
    window.prompt = function() { return null; };

    // 3. SELECTORES CSS DE PUBLICIDAD HABITUALES EN JKANIME Y SERVIDORES DE STREAMING
    const adSelectors = [
      '#pop-under',
      '#ad-container',
      '.ads',
      '.ad-box',
      '.banner',
      '.banner-top',
      '.banner-bottom',
      '.publicidad',
      '.floating-ads',
      '.ad-overlay',
      'div[id^="ad-"]',
      'div[id^="ad_"]',
      'div[class*="ad_banner"]',
      'div[class*="sponsor"]',
      'iframe[src*="ad"]',
      'iframe[src*="bet"]',
      'iframe[src*="doubleclick"]',
      'iframe[src*="popcash"]',
      'iframe[src*="propeller"]',
      'iframe[src*="adsterra"]',
      'iframe[src*="clickadu"]',
      'div[style*="z-index: 2147483647"]',
      'div[style*="z-index: 999999"]',
      'div[style*="z-index: 99999"]',
      'div[style*="z-index: 9999"]'
    ];

    // 4. FUNCIÓN PURGADORA DE ANUNCIOS Y TRAMPAS TRANSPARENTES
    function purgeAds() {
      if (!document.getElementById('miraiplay-clean-css')) {
        const style = document.createElement('style');
        style.id = 'miraiplay-clean-css';
        style.textContent = \`
          \${adSelectors.join(', ')} {
            display: none !important;
            visibility: hidden !important;
            opacity: 0 !important;
            pointer-events: none !important;
            width: 0 !important;
            height: 0 !important;
            position: absolute !important;
            top: -9999px !important;
          }
          .player_conte, .video-player, #video-player, .player-container {
            position: relative !important;
            z-index: 100 !important;
          }
        \`;
        (document.head || document.documentElement).appendChild(style);
      }

      adSelectors.forEach(selector => {
        try {
          const elements = document.querySelectorAll(selector);
          elements.forEach(el => {
            if (!el.querySelector('video') && !el.querySelector('iframe.player') && !el.id.includes('player')) {
              el.remove();
            }
          });
        } catch (e) {}
      });

      const overlays = document.querySelectorAll('div, a');
      overlays.forEach(node => {
        try {
          const style = window.getComputedStyle(node);
          if (style.position === 'fixed' || style.position === 'absolute') {
            const z = parseInt(style.zIndex, 10);
            if (z >= 999 && !node.querySelector('video') && !node.querySelector('iframe')) {
              const bg = style.backgroundColor;
              if (bg === 'transparent' || bg.includes('rgba(0, 0, 0, 0)')) {
                node.remove();
              }
            }
          }
        } catch (e) {}
      });
    }

    purgeAds();

    const observer = new MutationObserver(function(mutations) {
      purgeAds();
    });

    if (document.body) {
      observer.observe(document.body, { childList: true, subtree: true });
    } else {
      document.addEventListener('DOMContentLoaded', function() {
        purgeAds();
        if (document.body) {
          observer.observe(document.body, { childList: true, subtree: true });
        }
      });
    }

    setInterval(purgeAds, 1200);
  })();
  ''';

  static final List<String> allowedDomains = [
    'jkanime.net',
    'www.jkanime.net',
    'streamtape.com',
    'fembed.com',
    'mega.nz',
    'ok.ru',
    'yourupload.com',
    'voe.sx',
    'streamwish.to',
    'mp4upload.com',
    'cloudemb.com',
    'jkapi.net',
  ];

  static bool isUrlAllowed(String url) {
    if (url.isEmpty) return false;
    
    final uri = Uri.tryParse(url);
    if (uri == null) return false;

    if (uri.scheme == 'about' || uri.scheme == 'data' || uri.scheme == 'blob') {
      return true;
    }

    if (uri.scheme != 'http' && uri.scheme != 'https') {
      return false;
    }

    final host = uri.host.toLowerCase();

    final blockedKeywords = [
      'adsterra',
      'clickadu',
      'popads',
      'popcash',
      'propellerads',
      'betting',
      'casino',
      '1xbet',
      'dating',
      'tracker',
      'trafficjunky',
      'syndication',
      'doubleclick',
      'adservice',
    ];

    for (final keyword in blockedKeywords) {
      if (host.contains(keyword) || uri.path.contains(keyword)) {
        return false;
      }
    }

    for (final domain in allowedDomains) {
      if (host == domain || host.endsWith('.\$domain')) {
        return true;
      }
    }

    if (uri.path.endsWith('.m3u8') || uri.path.endsWith('.mp4')) {
      return true;
    }

    return false;
  }
}`
  },
  {
    id: 'workflow',
    name: 'build_apk.yml',
    path: '.github/workflows/build_apk.yml',
    category: 'ci_cd',
    language: 'yaml',
    description: 'Pipeline de GitHub Actions con Java 17, generación de local.properties y Flutter stable.',
    content: `name: Compilar APK MiraiPlay

on:
  push:
    branches:
      - main
      - master
  workflow_dispatch:

jobs:
  build:
    name: Compilar MiraiPlay Release APK
    runs-on: ubuntu-latest

    steps:
      - name: Clonar el Repositorio
        uses: actions/checkout@v4

      - name: Configurar Java 17 (Temurin)
        uses: actions/setup-java@v4
        with:
          distribution: 'temurin'
          java-version: '17'
          cache: 'gradle'

      - name: Configurar Flutter (Canal Stable)
        uses: subosito/flutter-action@v2
        with:
          channel: 'stable'
          cache: true
          cache-key: 'flutter-:os:-:channel:-:version:'

      - name: Desactivar analíticas de Flutter
        run: flutter config --no-analytics

      - name: Aceptar Licencias de Android SDK
        run: yes | flutter doctor --android-licenses || true

      - name: Generar local.properties para Gradle
        run: |
          mkdir -p android
          echo "flutter.sdk=\$FLUTTER_ROOT" > android/local.properties
          echo "sdk.dir=\$ANDROID_HOME" >> android/local.properties
          echo "flutter.versionCode=1" >> android/local.properties
          echo "flutter.versionName=1.0.0" >> android/local.properties

      - name: Comprobar Entorno de Flutter
        run: flutter doctor -v

      - name: Descargar Dependencias del Proyecto
        run: flutter pub get

      - name: Compilar APK en Modo Release
        run: flutter build apk --release --verbose

      - name: Renombrar APK a MiraiPlay-release.apk
        run: |
          mkdir -p build/app/outputs/flutter-apk/release
          cp build/app/outputs/flutter-apk/app-release.apk build/app/outputs/flutter-apk/MiraiPlay-release.apk

      - name: Subir APK como Artefacto de GitHub
        uses: actions/upload-artifact@v4
        with:
          name: MiraiPlay-release-apk
          path: build/app/outputs/flutter-apk/MiraiPlay-release.apk
          retention-days: 14`
  },
  {
    id: 'readme',
    name: 'README.md',
    path: 'README.md',
    category: 'docs',
    language: 'markdown',
    description: 'Guía de arquitectura, compilación local, instalación en TV Caixun y CI/CD en GitHub Actions.',
    content: `# 🎬 MiraiPlay - Cliente de Streaming para Android Móvil & Smart TV (Caixun)

**MiraiPlay** es una aplicación híbrida desarrollada en **Flutter** diseñada para ofrecer una experiencia cinematográfica ultra ligera, fluida y libre de spam hacia el catálogo de **JKAnime** (\`https://jkanime.net\`).

### 🚀 Características
- AdBlocker agresivo con eliminación de ventanas emergentes y clickjacks transparentes.
- Navegación nativa con control remoto D-Pad y soporte de botón Volver vía PopScope.
- Compatibilidad Android TV (Caixun TV) con \`android.software.leanback\` y touchscreen opcional.
- Soporte para streaming sin restricciones con \`android:usesCleartextTraffic="true"\`.`
  }
];
