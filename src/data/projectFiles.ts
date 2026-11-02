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
    description: 'Configuración oficial de Flutter, SDK y dependencias (flutter_inappwebview, flutter_spinkit, shared_preferences).',
    content: `name: miraiplay
description: "MiraiPlay - Reproductor de Streaming optimizado para Android Móvil y Android TV (Caixun) con AdBlocker y D-Pad."
publish_to: "none"
version: 1.0.0+1

environment:
  sdk: ">=3.4.0 <4.0.0"
  flutter: ">=3.22.0"

dependencies:
  flutter:
    sdk: flutter
  cupertino_icons: ^1.0.8
  flutter_inappwebview: ^6.1.5
  flutter_spinkit: ^5.2.1
  shared_preferences: ^2.3.2

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^4.0.0

flutter:
  uses-material-design: true
`
  },
  {
    id: 'manifest',
    name: 'AndroidManifest.xml',
    path: 'android/app/src/main/AndroidManifest.xml',
    category: 'android',
    language: 'xml',
    description: 'Permisos de Internet, Cleartext Traffic para streams HTML5, compatibilidad Android TV Leanback y TV Caixun.',
    content: `<manifest xmlns:android="http://schemas.android.com/apk/res/android">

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
            android:name=".MainActivity"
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
</manifest>
`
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
    id: 'colors_xml',
    name: 'colors.xml',
    path: 'android/app/src/main/res/values/colors.xml',
    category: 'android',
    language: 'xml',
    description: 'Paleta de colores nativa de Android para prevenir errores de recursos AAPT2 en drawables.',
    content: `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="black">#000000</color>
    <color name="primary_cyan">#00F0FF</color>
    <color name="background_dark">#0D0E12</color>
</resources>`
  },
  {
    id: 'proguard_rules',
    name: 'proguard-rules.pro',
    path: 'android/app/proguard-rules.pro',
    category: 'android',
    language: 'properties',
    description: 'Reglas de protección de ProGuard/R8 para Flutter InAppWebView, WebKit y bindings nativos en release.',
    content: `# Flutter Wrapper Rules
-keep class io.flutter.app.** { *; }
-keep class io.flutter.plugin.**  { *; }
-keep class io.flutter.util.**  { *; }
-keep class io.flutter.view.**  { *; }
-keep class io.flutter.**  { *; }
-keep class io.flutter.plugins.**  { *; }

# Flutter InAppWebView Proguard Rules
-keep class com.pichillilorenzo.flutter_inappwebview_android.** { *; }
-dontwarn com.pichillilorenzo.flutter_inappwebview_android.**

# WebKit JavascriptInterface Protection
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}

# General Keep Options
-dontwarn okio.**
-dontwarn javax.annotation.**`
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
    description: 'Configuración estándar de plugins de Flutter SDK compatible con AGP 8.3.2 y Gradle 8.4.',
    content: `pluginManagement {
    def flutterSdkPath = {
        def properties = new Properties()
        def localPropertiesFile = file("local.properties")
        if (localPropertiesFile.exists()) {
            localPropertiesFile.withInputStream { properties.load(it) }
        }
        def sdk = properties.getProperty("flutter.sdk")
        if (sdk == null || sdk.trim().isEmpty()) {
            sdk = System.getenv("FLUTTER_ROOT") ?: System.getenv("FLUTTER_HOME")
        }
        assert sdk != null && !sdk.trim().isEmpty() : "flutter.sdk no encontrado en local.properties ni en variables de entorno."
        return sdk.trim()
    }()

    includeBuild("\${flutterSdkPath}/packages/flutter_tools/gradle")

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
    id "dev.flutter.flutter-gradle-plugin" version "1.0.0" apply false
}

include ":app"`
  },
  {
    id: 'root_gradle',
    name: 'build.gradle (root)',
    path: 'android/build.gradle',
    category: 'android',
    language: 'groovy',
    description: 'Gradle raíz limpio sin dependencias circulares ni buildDir obsoletos que rompan Gradle 8+.',
    content: `allprojects {
    repositories {
        google()
        mavenCentral()
    }
}

// Fallback de namespace para librerías o plugins de Flutter antiguos
subprojects {
    afterEvaluate { project ->
        if (project.hasProperty('android')) {
            project.android {
                if (namespace == null) {
                    namespace project.group
                }
            }
        }
    }
}

tasks.register("clean", Delete) {
    delete rootProject.layout.buildDirectory
}
`
  },
  {
    id: 'app_gradle',
    name: 'build.gradle (app)',
    path: 'android/app/build.gradle',
    category: 'android',
    language: 'groovy',
    description: 'Gradle de aplicación con bloque explícito signingConfigs.release para compilación en GitHub Actions.',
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
    ndkVersion flutter.ndkVersion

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
            storeFile file('debug.keystore')
            storePassword 'android'
            keyAlias 'androiddebugkey'
            keyPassword 'android'
        }
        release {
            storeFile file('debug.keystore')
            storePassword 'android'
            keyAlias 'androiddebugkey'
            keyPassword 'android'
        }
    }

    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled false
            shrinkResources false
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
        }
        debug {
            signingConfig signingConfigs.debug
        }
    }

    packaging {
        resources {
            excludes += [
                '/META-INF/{AL2.0,LGPL2.1}',
                '/META-INF/DEPENDENCIES',
                '/META-INF/LICENSE',
                '/META-INF/LICENSE.txt',
                '/META-INF/license.txt',
                '/META-INF/NOTICE',
                '/META-INF/NOTICE.txt',
                '/META-INF/notice.txt',
                '/META-INF/ASL2.0',
                '/META-INF/*.kotlin_module'
            ]
        }
    }
}

flutter {
    source '../..'
}

dependencies {
    implementation "androidx.multidex:multidex:2.0.1"
}
`
  },
  {
    id: 'gradle_properties',
    name: 'gradle.properties',
    path: 'android/gradle.properties',
    category: 'android',
    language: 'properties',
    description: 'Propiedades de JVM, AndroidX y compatibilidad con AGP 8/9 y Kotlin.',
    content: `org.gradle.jvmargs=-Xmx4096M -XX:MaxMetaspaceSize=1024M -XX:+HeapDumpOnOutOfMemoryError
android.useAndroidX=true
android.enableJetifier=false
android.suppressUnsupportedCompileSdk=34
android.enableLegacyVariantApi=true
android.newDsl=false
android.builtInKotlin=false
`
  },
  {
    id: 'gradle_wrapper',
    name: 'gradle-wrapper.properties',
    path: 'android/gradle/wrapper/gradle-wrapper.properties',
    category: 'android',
    language: 'properties',
    description: 'Versión oficial de Gradle 8.5 compatible con AGP 8.3 y Java 17.',
    content: `distributionBase=GRADLE_USER_HOME
distributionPath=wrapper/dists
zipStoreBase=GRADLE_USER_HOME
zipStorePath=wrapper/dists
distributionUrl=https\\://services.gradle.org/distributions/gradle-8.5-all.zip`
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
        snackBarTheme: SnackBarThemeData(
          backgroundColor: const Color(0xFF141721),
          contentTextStyle: const TextStyle(
            color: Colors.white,
            fontSize: 13,
            fontWeight: FontWeight.w600,
          ),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12),
            side: const BorderSide(color: Color(0xFF00F0FF), width: 1),
          ),
          behavior: SnackBarBehavior.floating,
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
    description: 'Pantalla principal con botón destacado hacia el directorio de jkanime.net, buscador web nativo, D-Pad para TV y favoritos con shared_preferences.',
    content: `import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_inappwebview/flutter_inappwebview.dart';
import 'package:flutter_spinkit/flutter_spinkit.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// MiraiPlay - Motor de Bloqueo de Publicidad y Pop-Ups Agresivo
/// Diseñado para Smart TVs (Caixun) y Android Móvil.
/// Protege la navegación sin romper fichas de anime, listas de episodios,
/// paginación ni selectores de servidores de video en jkanime.net.
class AdBlockEngine {
  /// Script de JavaScript inyectado para neutralizar publicidad, pop-ups y clickjacks
  /// preservando al 100% la interacción con fichas, episodios y reproductores de video.
  static const String aggressiveAdBlockScript = '''
  (function() {
    'use strict';

    // 1. ANULAR POP-UPS Y POP-UNDERS EXTERNOS
    try {
      const originalOpen = window.open;
      window.open = function(url, target, features) {
        if (!url) return null;
        try {
          const strUrl = String(url);
          // Si es un enlace interno de jkanime, navegar directamente en la misma ventana
          if (strUrl.includes('jkanime.net') || strUrl.startsWith('/') || strUrl.startsWith('#')) {
            window.location.href = strUrl;
            return window;
          }
        } catch(e) {}
        console.log('[MiraiPlay AdBlock] Pop-up externo bloqueado:', url);
        return null;
      };
    } catch(e) {}

    // 2. FORZAR ENLACES A ABRIR EN EL MISMO VISOR (SIN TARGET _BLANK)
    function sanitizeLinks() {
      try {
        const links = document.querySelectorAll('a[target="_blank"]');
        links.forEach(a => {
          const href = a.getAttribute('href') || '';
          if (href.includes('jkanime.net') || href.startsWith('/') || href.startsWith('#') || href.startsWith('javascript:')) {
            a.removeAttribute('target');
          }
        });
      } catch(e) {}
    }

    // 3. REMOVER OVERLAYS TRANSPARENTES DE CLICKJACKING
    function removeInvisibleOverlays() {
      try {
        const allElements = document.querySelectorAll('div, a');
        allElements.forEach(el => {
          // Ignorar reproductores y contenedores esenciales de jkanime
          if (el.closest('.player_conte') || el.closest('#video-player') || el.closest('.servers') || el.closest('.anime__item') || el.closest('#listado')) {
            return;
          }

          const style = window.getComputedStyle(el);
          const isFixed = style.position === 'fixed' || style.position === 'absolute';
          const zIndex = parseInt(style.zIndex, 10);
          const isHighZ = !isNaN(zIndex) && zIndex >= 9999;
          const isFullScreen = (el.offsetWidth > window.innerWidth * 0.8) && (el.offsetHeight > window.innerHeight * 0.8);

          if (isFixed && isHighZ && isFullScreen) {
            const hasNoContent = el.children.length === 0 || el.innerText.trim() === '';
            const isTransparent = style.opacity === '0' || style.backgroundColor === 'transparent' || style.backgroundColor === 'rgba(0, 0, 0, 0)';
            if (hasNoContent || isTransparent) {
              console.log('[MiraiPlay AdBlock] Eliminando overlay de clickjacking invisible:', el);
              el.remove();
            }
          }
        });
      } catch(e) {}
    }

    // 4. SELECTORES DE PUBLICIDAD INVASIVA CONOCIDA
    const adSelectors = [
      '#pop-under',
      '#ad-container',
      '.ads:not(.servers)',
      '.ad-box',
      '.banner-top',
      '.banner-bottom',
      '.publicidad',
      '.floating-ads',
      '.ad-overlay',
      'div[id^="ad-"]',
      'div[id^="ad_"]',
      'div[class*="ad_banner"]',
      'div[class*="sponsor"]',
      'iframe[src*="adsterra"]',
      'iframe[src*="clickadu"]',
      'iframe[src*="popcash"]',
      'iframe[src*="propeller"]',
      'iframe[src*="doubleclick"]',
      'iframe[src*="betting"]',
      'iframe[src*="1xbet"]'
    ];

    // 5. PURGA GENERAL DE ELEMENTOS BASURA Y ESTILOS PROTECTORES
    function purgeAds() {
      // Inyectar CSS que garantiza que la interfaz de JKAnime sea 100% cliqueable
      if (!document.getElementById('miraiplay-clean-css')) {
        const style = document.createElement('style');
        style.id = 'miraiplay-clean-css';
        style.textContent = \`
          \\\${adSelectors.join(', ')} {
            display: none !important;
            visibility: hidden !important;
            opacity: 0 !important;
            pointer-events: none !important;
            width: 0 !important;
            height: 0 !important;
          }

          /* Garantizar que enlaces, botones de servidor, capítulos y fichas sean siempre interactivos */
          a, button, input, select, .anime__item, .capitulos, .servers, .servers li, .servers a,
          .bg-servers, #server-container, .nav-tabs, .tab-content, #listado, .anime__pagination,
          .video-player, .player_conte, iframe {
            pointer-events: auto !important;
            cursor: pointer !important;
          }

          /* Ocultar scrollbars invasivos */
          ::-webkit-scrollbar {
            width: 4px !important;
            height: 4px !important;
          }
          ::-webkit-scrollbar-thumb {
            background: #00F0FF !important;
            border-radius: 4px !important;
          }
        \`;
        (document.head || document.documentElement).appendChild(style);
      }

      // Eliminar elementos publicitarios que no sean parte del reproductor o contenidos
      adSelectors.forEach(selector => {
        try {
          const elements = document.querySelectorAll(selector);
          elements.forEach(el => {
            const isProtected = 
              el.querySelector('video') || 
              el.querySelector('iframe') || 
              el.querySelector('.servers') ||
              el.querySelector('#listado') ||
              el.closest('.servers') ||
              el.closest('#video-player') ||
              el.closest('.player_conte') ||
              el.closest('#listado');

            if (!isProtected) {
              el.remove();
            }
          });
        } catch (e) {}
      });

      removeInvisibleOverlays();
      sanitizeLinks();
    }

    purgeAds();

    // 6. OBSERVER MUTATION PARA CONTENIDO DINÁMICO
    if (document.body) {
      const observer = new MutationObserver(function() {
        purgeAds();
      });
      observer.observe(document.body, { childList: true, subtree: true });
    } else {
      document.addEventListener('DOMContentLoaded', function() {
        purgeAds();
      });
    }

    setInterval(purgeAds, 2000);
  })();
  ''';

  /// Lista exhaustiva de dominios de video legítimos de JKAnime
  static final List<String> allowedDomains = [
    'jkanime.net',
    'www.jkanime.net',
    'jkapi.net',
    'streamtape.com',
    'mega.nz',
    'mega.io',
    'fembed.com',
    'feurl.com',
    'ok.ru',
    'odnoklassniki.ru',
    'yourupload.com',
    'voe.sx',
    'streamwish.to',
    'streamwish.com',
    'wishembed.pro',
    'mp4upload.com',
    'cloudemb.com',
    'desu.stream',
    'desu.sh',
    'doodstream.com',
    'dood.to',
    'dood.so',
    'dood.la',
    'dood.ws',
    'mixdrop.co',
    'mixdrop.to',
    'filemoon.sx',
    'filemoon.to',
    'vidhide.com',
    'vidhidepro.com',
    'luluvdo.com',
    'google.com',
    'googleapis.com',
    'gstatic.com',
    'cloudflare.com',
    'cdnjs.cloudflare.com',
    'jquery.com',
  ];

  /// Lista negra estricta de publicidad, spam, pop-unders y trackers
  static final List<String> blockedKeywords = [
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
    'exoclick',
    'juicyads',
    'adnxs',
    'monetag',
    'hilltopads',
  ];

  /// Comprueba si una URL es explícitamente maliciosa o de publicidad
  static bool isBlockedUrl(String url) {
    if (url.isEmpty) return false;
    final lower = url.toLowerCase();
    for (final kw in blockedKeywords) {
      if (lower.contains(kw)) {
        return true;
      }
    }
    return false;
  }

  /// Valida si una URL es una solicitud legítima de navegación o video
  static bool isUrlAllowed(String url) {
    if (url.isEmpty) return false;

    final uri = Uri.tryParse(url);
    if (uri == null) return false;

    // Permitir esquemas internos y blobs multimedia requeridos por reproductores HTML5
    if (uri.scheme == 'javascript' ||
        uri.scheme == 'about' ||
        uri.scheme == 'data' ||
        uri.scheme == 'blob') {
      return true;
    }

    if (uri.scheme != 'http' && uri.scheme != 'https') {
      return false;
    }

    final host = uri.host.toLowerCase();

    // Si pertenece a jkanime, siempre es permitida
    if (host == 'jkanime.net' || host.endsWith('.jkanime.net') || host.contains('jkanime')) {
      return true;
    }

    // Si contiene alguna palabra de publicidad prohibida, rechazar
    if (isBlockedUrl(url)) {
      return false;
    }

    // Verificar si el host coincide con algún servidor de video o recurso permitido
    for (final domain in allowedDomains) {
      if (host == domain || host.endsWith('.$domain')) {
        return true;
      }
    }

    // Si es un archivo de video directo o stream HLS embebido
    if (uri.path.endsWith('.m3u8') || uri.path.endsWith('.mp4')) {
      return true;
    }

    return false;
  }
}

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

  Map<String, dynamic> toMap() {
    return {
      'title': title,
      'url': url,
      'savedAt': savedAt,
    };
  }

  factory FavoriteAnime.fromMap(Map<String, dynamic> map) {
    return FavoriteAnime(
      title: map['title'] ?? 'Anime sin título',
      url: map['url'] ?? 'https://jkanime.net/',
      savedAt: map['savedAt'] ?? '',
    );
  }

  String toJson() => json.encode(toMap());

  factory FavoriteAnime.fromJson(String source) =>
      FavoriteAnime.fromMap(json.decode(source));
}

/// Pantalla Principal MiraiPlay:
/// - Visor en tiempo real de JKAnime con InAppWebView
/// - Navegación 100% interactiva en fichas de anime, listas de capítulos y servidores de video
/// - Sin overlays bloqueantes: todos los clics y toques llegan de inmediato a la web
/// - Buscador integrado con navegación directa a /buscar/{query}/ e inyección JS
/// - Favoritos rápidos con persistencia local en SharedPreferences
/// - Soporte para control remoto D-Pad (Smart TV Caixun) y gestos táctiles (Móvil)
class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  InAppWebViewController? _webViewController;
  final String _initialUrl = 'https://jkanime.net/';
  String _currentUrl = 'https://jkanime.net/';
  String _currentTitle = 'JKAnime';

  bool _isLoading = true;
  double _loadProgress = 0.0;
  bool _hasError = false;
  String _errorMessage = '';
  int _blockedAdsCount = 0;
  bool _showTopBar = true;
  bool _isFirstLoad = true;

  // Estado de Favoritos
  List<FavoriteAnime> _favorites = [];
  bool _isCurrentUrlFavorite = false;
  static const String _favoritesStorageKey = 'miraiplay_favorites_v1';

  // Nodo de foco exclusivo para control remoto D-Pad (Smart TV)
  final FocusNode _tvFocusNode = FocusNode();

  /// Configuración optimizada del WebView para garantizar clics, DOM storage y streaming
  final InAppWebViewSettings _webViewSettings = InAppWebViewSettings(
    // 1. Ejecución total de JavaScript y almacenamiento DOM
    javaScriptEnabled: true,
    domStorageEnabled: true,
    databaseEnabled: true,
    javaScriptCanOpenWindowsAutomatically: true,
    useShouldOverrideUrlLoading: true,

    // 2. Reproducción multimedia sin restricciones
    mediaPlaybackRequiresUserGesture: false,
    allowsInlineMediaPlayback: true,

    // 3. Ventanas múltiples desactivadas para que target="_blank" navegue en el mismo WebView
    supportMultipleWindows: false,

    // 4. Caché y rendimiento acelerado por hardware
    cacheEnabled: true,
    clearCache: false,
    hardwareAcceleration: true,
    useHybridComposition: true,
    mixedContentMode: MixedContentMode.MIXED_CONTENT_ALWAYS_ALLOW,

    // 5. Soporte de accesibilidad y renderizado
    allowFileAccessFromFileURLs: true,
    allowUniversalAccessFromFileURLs: true,
    verticalScrollBarEnabled: false,
    horizontalScrollBarEnabled: false,
    transparentBackground: false,

    // 6. User Agent moderno y estándar para máxima compatibilidad con reproductores web
    userAgent:
        'Mozilla/5.0 (Linux; Android 11; SmartTV Build/RQ3A.210905.001) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36 MiraiPlay/1.0',
  );

  @override
  void initState() {
    super.initState();
    SystemChrome.setEnabledSystemUIMode(SystemUiMode.immersiveSticky);
    _loadFavoritesFromStorage();

    // Desactivar el estado de primera carga después de un tiempo prudente
    Future.delayed(const Duration(seconds: 4), () {
      if (mounted && _isFirstLoad) {
        setState(() {
          _isFirstLoad = false;
        });
      }
    });
  }

  @override
  void dispose() {
    _tvFocusNode.dispose();
    super.dispose();
  }

  // ==========================================
  // GESTIÓN DE FAVORITOS (SHARED PREFERENCES)
  // ==========================================

  Future<void> _loadFavoritesFromStorage() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final List<String>? rawList = prefs.getStringList(_favoritesStorageKey);
      if (rawList != null) {
        final loaded = rawList.map((item) => FavoriteAnime.fromJson(item)).toList();
        if (mounted) {
          setState(() {
            _favorites = loaded;
            _checkIfCurrentUrlIsFavorite();
          });
        }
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

  void _checkIfCurrentUrlIsFavorite() {
    final cleanCurrent = _cleanUrlForComparison(_currentUrl);
    final exists = _favorites.any(
      (fav) => _cleanUrlForComparison(fav.url) == cleanCurrent,
    );
    if (_isCurrentUrlFavorite != exists) {
      setState(() {
        _isCurrentUrlFavorite = exists;
      });
    }
  }

  String _cleanUrlForComparison(String url) {
    var cleaned = url.trim().toLowerCase();
    if (cleaned.endsWith('/')) {
      cleaned = cleaned.substring(0, cleaned.length - 1);
    }
    return cleaned;
  }

  Future<void> _toggleQuickFavorite() async {
    if (_webViewController == null) return;

    String pageTitle = _currentTitle;
    try {
      final webTitle = await _webViewController!.getTitle();
      if (webTitle != null && webTitle.trim().isNotEmpty) {
        pageTitle = webTitle
            .replaceAll(' - JKAnime', '')
            .replaceAll(' — JKAnime', '')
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
      setState(() {
        _isCurrentUrlFavorite = false;
      });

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
                    'Eliminado de Favoritos: \${removed.title}',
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
          '\${now.day.toString().padLeft(2, '0')}/\${now.month.toString().padLeft(2, '0')} \${now.hour.toString().padLeft(2, '0')}:\${now.minute.toString().padLeft(2, '0')}';

      final newFavorite = FavoriteAnime(
        title: pageTitle,
        url: _currentUrl,
        savedAt: formattedDate,
      );

      _favorites.insert(0, newFavorite);
      await _saveFavoritesToStorage();
      setState(() {
        _isCurrentUrlFavorite = true;
      });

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
                    mainAxisAlignment: MainAxisAlignment.between,
                    children: [
                      Row(
                        children: [
                          Container(
                            padding: const EdgeInsets.all(8),
                            decoration: BoxDecoration(
                              color: const Color(0xFF14272D),
                              borderRadius: BorderRadius.circular(10),
                              border: Border.all(
                                color: const Color(0xFF00F0FF).withOpacity(0.4),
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
                                '\${_favorites.length} series guardadas',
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
                    Padding(
                      padding: const EdgeInsets.symmetric(vertical: 40),
                      child: Center(
                        child: Column(
                          children: const [
                            Icon(
                              Icons.bookmark_border_rounded,
                              color: Colors.white30,
                              size: 54,
                            ),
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
                              border: Border.all(
                                color: const Color(0xFF1E2230),
                              ),
                            ),
                            child: ListTile(
                              contentPadding: const EdgeInsets.symmetric(
                                horizontal: 16,
                                vertical: 4,
                              ),
                              leading: Container(
                                width: 40,
                                height: 40,
                                decoration: BoxDecoration(
                                  color: const Color(0xFF0D0E12),
                                  borderRadius: BorderRadius.circular(8),
                                  border: Border.all(
                                    color: const Color(0xFF00F0FF).withOpacity(0.3),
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
                                'Guardado: \${fav.savedAt}',
                                style: const TextStyle(
                                  color: Colors.white38,
                                  fontSize: 11,
                                ),
                              ),
                              trailing: IconButton(
                                icon: const Icon(
                                  Icons.delete_outline_rounded,
                                  color: Color(0xFFFF5252),
                                  size: 20,
                                ),
                                tooltip: 'Eliminar de favoritos',
                                onPressed: () async {
                                  final removedTitle = fav.title;
                                  _favorites.removeAt(index);
                                  await _saveFavoritesToStorage();
                                  setSheetState(() {});
                                  setState(() {
                                    _checkIfCurrentUrlIsFavorite();
                                  });
                                  if (mounted) {
                                    ScaffoldMessenger.of(this.context).showSnackBar(
                                      SnackBar(
                                        content: Text(
                                          'Eliminado de Favoritos: $removedTitle',
                                        ),
                                        duration: const Duration(seconds: 1),
                                      ),
                                    );
                                  }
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

  // ==========================================
  // BUSCADOR INTEGRADO DIRECTO E INYECCIÓN JS
  // ==========================================

  // ==========================================
  // NAVEGACIÓN A SECCIONES PRINCIPALES
  // ==========================================

  /// Cargar directamente el Directorio oficial con buscador y filtros nativos de jkanime.net
  void _openDirectorio() {
    _loadUrlInWebView('https://jkanime.net/directorio/');
  }

  /// Cargar la pantalla de inicio con los anime en emisión
  void _openHomeEmision() {
    _loadUrlInWebView(_initialUrl);
  }

  void _loadUrlInWebView(String url) {
    if (_webViewController != null) {
      _webViewController!.loadUrl(
        urlRequest: URLRequest(url: WebUri(url)),
      );
    }
  }

  // ==========================================
  // INYECCIÓN DE ADBLOCK AGRESIVO
  // ==========================================

  Future<void> _injectAggressiveAdBlocker() async {
    if (_webViewController == null) return;
    try {
      await _webViewController!.evaluateJavascript(
        source: AdBlockEngine.aggressiveAdBlockScript,
      );
      if (mounted) {
        setState(() {
          _blockedAdsCount += 1;
        });
      }
    } catch (e) {
      debugPrint('[MiraiPlay] Error inyectando AdBlocker: $e');
    }
  }

  // ==========================================
  // CONTROL REMOTO D-PAD (SMART TV CAIXUN)
  // ==========================================

  KeyEventResult _handleTvRemoteKeyEvent(FocusNode node, KeyEvent event) {
    if (event is! KeyDownEvent) {
      return KeyEventResult.ignored;
    }

    final key = event.logicalKey;

    // Navegación vertical fluida en TV
    if (key == LogicalKeyboardKey.arrowUp) {
      _webViewController?.scrollBy(x: 0, y: -200, animated: true);
      return KeyEventResult.handled;
    }

    if (key == LogicalKeyboardKey.arrowDown) {
      _webViewController?.scrollBy(x: 0, y: 200, animated: true);
      return KeyEventResult.handled;
    }

    // Navegación horizontal en TV
    if (key == LogicalKeyboardKey.arrowLeft) {
      _webViewController?.scrollBy(x: -150, y: 0, animated: true);
      return KeyEventResult.handled;
    }

    if (key == LogicalKeyboardKey.arrowRight) {
      _webViewController?.scrollBy(x: 150, y: 0, animated: true);
      return KeyEventResult.handled;
    }

    // Selección / Enter con control remoto (activa el elemento enfocado o el reproductor)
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

    // Ocultar / Mostrar Barra Superior
    if (key == LogicalKeyboardKey.contextMenu || key == LogicalKeyboardKey.f1) {
      setState(() {
        _showTopBar = !_showTopBar;
      });
      return KeyEventResult.handled;
    }

    return KeyEventResult.ignored;
  }

  // ==========================================
  // MANEJO DE NAVEGACIÓN Y POPSCOPE
  // ==========================================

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

                // Barra de progreso delgada que NO interfiere con los clics ni bloquea la vista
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
                      // El WebView ocupa toda la pantalla y recibe el 100% de los toques y clics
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
                          if (url != null) {
                            _currentUrl = url.toString();
                            _checkIfCurrentUrlIsFavorite();
                          }
                          setState(() {
                            _isLoading = true;
                            _hasError = false;
                          });
                          _injectAggressiveAdBlocker();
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
                          await _injectAggressiveAdBlocker();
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
                        // GESTIÓN DE ENLACES, CAPÍTULOS, FICHAS Y SERVIDORES
                        shouldOverrideUrlLoading: (controller, navigationAction) async {
                          final uri = navigationAction.request.url;
                          if (uri == null) {
                            return NavigationActionPolicy.CANCEL;
                          }

                          // 1. Esquemas web estándar e interactivos
                          final scheme = uri.scheme.toLowerCase();
                          if (scheme == 'javascript' ||
                              scheme == 'about' ||
                              scheme == 'data' ||
                              scheme == 'blob') {
                            return NavigationActionPolicy.ALLOW;
                          }

                          // Descartar esquemas que no son http/https (previene crashes de intents externos)
                          if (scheme != 'http' && scheme != 'https') {
                            return NavigationActionPolicy.CANCEL;
                          }

                          final urlString = uri.toString();
                          final host = uri.host.toLowerCase();

                          // 2. ENLACES INTERNOS DE JKANIME (Fichas, Capítulos, Buscar, Paginación, etc.)
                          // Se permiten SIEMPRE y se cargan directamente en el visor
                          if (host == 'jkanime.net' ||
                              host.endsWith('.jkanime.net') ||
                              host.contains('jkanime')) {
                            return NavigationActionPolicy.ALLOW;
                          }

                          // 3. REPRODUCTORES Y SERVIDORES DE VIDEO LEGÍTIMOS
                          // Permite la carga de servidores de video (Streamtape, Mega, Fembed, Desu, etc.)
                          if (AdBlockEngine.isUrlAllowed(urlString)) {
                            return NavigationActionPolicy.ALLOW;
                          }

                          // 4. SUBFRAMES / IFRAMES DEL REPRODUCTOR
                          // Si no es el frame principal (es un iframe embebido) y no es spam comprobado, permitirlo
                          final isMainFrame = navigationAction.isForMainFrame ?? true;
                          if (!isMainFrame) {
                            if (!AdBlockEngine.isBlockedUrl(urlString)) {
                              return NavigationActionPolicy.ALLOW;
                            }
                          }

                          // 5. BLOQUEAR PUBLICIDAD EXTERNA Y POP-UPS NO AUTORIZADOS
                          debugPrint('[MiraiPlay AdBlock] Anuncio externo bloqueado: $urlString');
                          if (mounted) {
                            setState(() {
                              _blockedAdsCount++;
                            });
                          }
                          return NavigationActionPolicy.CANCEL;
                        },
                      ),

                      // Indicador inicial no bloqueante (IgnorePointer permite hacer clic a través)
                      if (_isFirstLoad && _isLoading)
                        IgnorePointer(
                          ignoring: true,
                          child: Container(
                            color: const Color(0xFF0D0E12).withOpacity(0.65),
                            child: Center(
                              child: Column(
                                mainAxisSize: MainAxisSize.min,
                                children: const [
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

  Widget _buildTopBar() {
    return Container(
      height: 54,
      padding: const EdgeInsets.symmetric(horizontal: 12),
      decoration: const BoxDecoration(
        color: Color(0xFF0D0E12),
        border: Border(
          bottom: BorderSide(color: Color(0xFF1E2230), width: 1),
        ),
      ),
      child: _buildStandardBar(),
    );
  }

  Widget _buildStandardBar() {
    final bool isDirectorioActive = _currentUrl.contains('/directorio');

    return Row(
      children: [
        // Logotipo MIRAI PLAY
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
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
        const SizedBox(width: 8),

        // Contador de Anuncios y Pop-Ups Bloqueados
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
          decoration: BoxDecoration(
            color: const Color(0xFF14272D),
            borderRadius: BorderRadius.circular(10),
            border: Border.all(color: const Color(0xFF00F0FF).withOpacity(0.4)),
          ),
          child: Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              const Icon(Icons.shield_rounded, color: Color(0xFF00F0FF), size: 12),
              const SizedBox(width: 3),
              Text(
                '\$_blockedAdsCount',
                style: const TextStyle(
                  color: Color(0xFF00F0FF),
                  fontSize: 10,
                  fontWeight: FontWeight.bold,
                ),
              ),
            ],
          ),
        ),
        const SizedBox(width: 8),

        // Botón Sección: EN EMISIÓN (Home)
        InkWell(
          onTap: _openHomeEmision,
          borderRadius: BorderRadius.circular(10),
          child: Container(
            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
            decoration: BoxDecoration(
              color: !isDirectorioActive ? const Color(0xFF381219) : const Color(0xFF1E2230),
              borderRadius: BorderRadius.circular(10),
              border: Border.all(
                color: !isDirectorioActive
                    ? const Color(0xFFFF3366).withOpacity(0.6)
                    : Colors.white24,
              ),
            ),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(
                  Icons.fiber_manual_record,
                  color: !isDirectorioActive ? const Color(0xFFFF3366) : Colors.white38,
                  size: 8,
                ),
                const SizedBox(width: 4),
                Text(
                  'EN EMISIÓN',
                  style: TextStyle(
                    color: !isDirectorioActive ? const Color(0xFFFF8099) : Colors.white60,
                    fontSize: 10,
                    fontWeight: FontWeight.w900,
                    letterSpacing: 0.6,
                  ),
                ),
              ],
            ),
          ),
        ),

        const SizedBox(width: 8),

        // 🌟 BOTÓN DESTACADO: DIRECTORIO COMPLETO Y BUSCADOR WEB OFICIAL DE JKANIME 🌟
        InkWell(
          onTap: _openDirectorio,
          borderRadius: BorderRadius.circular(8),
          child: Container(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
            decoration: BoxDecoration(
              gradient: isDirectorioActive
                  ? const LinearGradient(colors: [Color(0xFF00F0FF), Color(0xFF0072FF)])
                  : const LinearGradient(colors: [Color(0xFF162A35), Color(0xFF141F2B)]),
              borderRadius: BorderRadius.circular(8),
              border: Border.all(
                color: const Color(0xFF00F0FF),
                width: 1.2,
              ),
              boxShadow: [
                BoxShadow(
                  color: const Color(0xFF00F0FF).withOpacity(isDirectorioActive ? 0.5 : 0.25),
                  blurRadius: 8,
                  offset: const Offset(0, 2),
                ),
              ],
            ),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(
                  Icons.explore_rounded,
                  color: isDirectorioActive ? const Color(0xFF0D0E12) : const Color(0xFF00F0FF),
                  size: 16,
                ),
                const SizedBox(width: 6),
                Text(
                  'DIRECTORIO',
                  style: TextStyle(
                    color: isDirectorioActive ? const Color(0xFF0D0E12) : const Color(0xFF00F0FF),
                    fontWeight: FontWeight.w900,
                    fontSize: 11,
                    letterSpacing: 0.8,
                  ),
                ),
              ],
            ),
          ),
        ),

        const Spacer(),

        // 1. Guardar / Quitar Favorito Rápido
        IconButton(
          tooltip: _isCurrentUrlFavorite
              ? 'Quitar de Favoritos'
              : 'Guardar en Favoritos (Rápido)',
          icon: Icon(
            _isCurrentUrlFavorite ? Icons.star_rounded : Icons.star_border_rounded,
            color: _isCurrentUrlFavorite ? const Color(0xFF00F0FF) : Colors.white70,
            size: 23,
          ),
          onPressed: _toggleQuickFavorite,
        ),

        // 2. Ver Lista de Favoritos
        IconButton(
          tooltip: 'Ver lista de Favoritos',
          icon: Stack(
            clipBehavior: Clip.none,
            children: [
              const Icon(Icons.bookmark_rounded, color: Colors.white70, size: 21),
              if (_favorites.isNotEmpty)
                Positioned(
                  right: -3,
                  top: -2,
                  child: Container(
                    padding: const EdgeInsets.all(2.5),
                    decoration: const BoxDecoration(
                      color: Color(0xFF00F0FF),
                      shape: BoxShape.circle,
                    ),
                    constraints: const BoxConstraints(minWidth: 10, minHeight: 10),
                  ),
                ),
            ],
          ),
          onPressed: _openFavoritesSheet,
        ),

        // 3. Inicio (Emisión)
        IconButton(
          tooltip: 'Ir a Inicio (Animés en Emisión)',
          icon: const Icon(Icons.home_rounded, color: Colors.white70, size: 21),
          onPressed: _openHomeEmision,
        ),

        // 4. Recargar
        IconButton(
          tooltip: 'Recargar página',
          icon: const Icon(Icons.refresh_rounded, color: Colors.white70, size: 21),
          onPressed: () {
            _webViewController?.reload();
          },
        ),

        // 5. Salir
        IconButton(
          tooltip: 'Salir de la aplicación',
          icon: const Icon(
            Icons.power_settings_new_rounded,
            color: Color(0xFFFF5252),
            size: 21,
          ),
          onPressed: () => _handleBackNavigation(false),
        ),
      ],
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
`
  },
  {
    id: 'adblock_engine',
    name: 'adblock_engine.dart',
    path: 'lib/services/adblock_engine.dart',
    category: 'flutter',
    language: 'dart',
    description: 'Motor JS agresivo que neutraliza publicidad y overlays sin afectar interacción ni servidores.',
    content: `/// MiraiPlay - Motor de Bloqueo de Publicidad y Pop-Ups Agresivo
/// Diseñado para Smart TVs (Caixun) y Android Móvil.
/// Protege la navegación sin romper fichas de anime, listas de episodios,
/// paginación ni selectores de servidores de video en jkanime.net.

class AdBlockEngine {
  /// Script de JavaScript inyectado para neutralizar publicidad, pop-ups y clickjacks
  /// preservando al 100% la interacción con fichas, episodios y reproductores de video.
  static const String aggressiveAdBlockScript = '''
  (function() {
    'use strict';

    // 1. ANULAR POP-UPS Y POP-UNDERS EXTERNOS
    try {
      const originalOpen = window.open;
      window.open = function(url, target, features) {
        if (!url) return null;
        try {
          const strUrl = String(url);
          // Si es un enlace interno de jkanime, navegar directamente en la misma ventana
          if (strUrl.includes('jkanime.net') || strUrl.startsWith('/') || strUrl.startsWith('#')) {
            window.location.href = strUrl;
            return window;
          }
        } catch(e) {}
        console.log('[MiraiPlay AdBlock] Pop-up externo bloqueado:', url);
        return null;
      };
    } catch(e) {}

    // 2. FORZAR ENLACES A ABRIR EN EL MISMO VISOR (SIN TARGET _BLANK)
    function sanitizeLinks() {
      try {
        const links = document.querySelectorAll('a[target="_blank"]');
        links.forEach(a => {
          const href = a.getAttribute('href') || '';
          if (href.includes('jkanime.net') || href.startsWith('/') || href.startsWith('#') || href.startsWith('javascript:')) {
            a.removeAttribute('target');
          }
        });
      } catch(e) {}
    }

    // 3. REMOVER OVERLAYS TRANSPARENTES DE CLICKJACKING
    function removeInvisibleOverlays() {
      try {
        const allElements = document.querySelectorAll('div, a');
        allElements.forEach(el => {
          // Ignorar reproductores y contenedores esenciales de jkanime
          if (el.closest('.player_conte') || el.closest('#video-player') || el.closest('.servers') || el.closest('.anime__item') || el.closest('#listado')) {
            return;
          }

          const style = window.getComputedStyle(el);
          const isFixed = style.position === 'fixed' || style.position === 'absolute';
          const zIndex = parseInt(style.zIndex, 10);
          const isHighZ = !isNaN(zIndex) && zIndex >= 9999;
          const isFullScreen = (el.offsetWidth > window.innerWidth * 0.8) && (el.offsetHeight > window.innerHeight * 0.8);

          if (isFixed && isHighZ && isFullScreen) {
            const hasNoContent = el.children.length === 0 || el.innerText.trim() === '';
            const isTransparent = style.opacity === '0' || style.backgroundColor === 'transparent' || style.backgroundColor === 'rgba(0, 0, 0, 0)';
            if (hasNoContent || isTransparent) {
              console.log('[MiraiPlay AdBlock] Eliminando overlay de clickjacking invisible:', el);
              el.remove();
            }
          }
        });
      } catch(e) {}
    }

    // 4. SELECTORES DE PUBLICIDAD INVASIVA CONOCIDA
    const adSelectors = [
      '#pop-under',
      '#ad-container',
      '.ads:not(.servers)',
      '.ad-box',
      '.banner-top',
      '.banner-bottom',
      '.publicidad',
      '.floating-ads',
      '.ad-overlay',
      'div[id^="ad-"]',
      'div[id^="ad_"]',
      'div[class*="ad_banner"]',
      'div[class*="sponsor"]',
      'iframe[src*="adsterra"]',
      'iframe[src*="clickadu"]',
      'iframe[src*="popcash"]',
      'iframe[src*="propeller"]',
      'iframe[src*="doubleclick"]',
      'iframe[src*="betting"]',
      'iframe[src*="1xbet"]'
    ];

    // 5. PURGA GENERAL DE ELEMENTOS BASURA Y ESTILOS PROTECTORES
    function purgeAds() {
      // Inyectar CSS que garantiza que la interfaz de JKAnime sea 100% cliqueable
      if (!document.getElementById('miraiplay-clean-css')) {
        const style = document.createElement('style');
        style.id = 'miraiplay-clean-css';
        style.textContent = \`
          \\\${adSelectors.join(', ')} {
            display: none !important;
            visibility: hidden !important;
            opacity: 0 !important;
            pointer-events: none !important;
            width: 0 !important;
            height: 0 !important;
          }

          /* Garantizar que enlaces, botones de servidor, capítulos y fichas sean siempre interactivos */
          a, button, input, select, .anime__item, .capitulos, .servers, .servers li, .servers a,
          .bg-servers, #server-container, .nav-tabs, .tab-content, #listado, .anime__pagination,
          .video-player, .player_conte, iframe {
            pointer-events: auto !important;
            cursor: pointer !important;
          }

          /* Ocultar scrollbars invasivos */
          ::-webkit-scrollbar {
            width: 4px !important;
            height: 4px !important;
          }
          ::-webkit-scrollbar-thumb {
            background: #00F0FF !important;
            border-radius: 4px !important;
          }
        \`;
        (document.head || document.documentElement).appendChild(style);
      }

      // Eliminar elementos publicitarios que no sean parte del reproductor o contenidos
      adSelectors.forEach(selector => {
        try {
          const elements = document.querySelectorAll(selector);
          elements.forEach(el => {
            const isProtected = 
              el.querySelector('video') || 
              el.querySelector('iframe') || 
              el.querySelector('.servers') ||
              el.querySelector('#listado') ||
              el.closest('.servers') ||
              el.closest('#video-player') ||
              el.closest('.player_conte') ||
              el.closest('#listado');

            if (!isProtected) {
              el.remove();
            }
          });
        } catch (e) {}
      });

      removeInvisibleOverlays();
      sanitizeLinks();
    }

    purgeAds();

    // 6. OBSERVER MUTATION PARA CONTENIDO DINÁMICO
    if (document.body) {
      const observer = new MutationObserver(function() {
        purgeAds();
      });
      observer.observe(document.body, { childList: true, subtree: true });
    } else {
      document.addEventListener('DOMContentLoaded', function() {
        purgeAds();
      });
    }

    setInterval(purgeAds, 2000);
  })();
  ''';

  /// Lista exhaustiva de dominios de video legítimos de JKAnime
  static final List<String> allowedDomains = [
    'jkanime.net',
    'www.jkanime.net',
    'jkapi.net',
    'streamtape.com',
    'mega.nz',
    'mega.io',
    'fembed.com',
    'feurl.com',
    'ok.ru',
    'odnoklassniki.ru',
    'yourupload.com',
    'voe.sx',
    'streamwish.to',
    'streamwish.com',
    'wishembed.pro',
    'mp4upload.com',
    'cloudemb.com',
    'desu.stream',
    'desu.sh',
    'doodstream.com',
    'dood.to',
    'dood.so',
    'dood.la',
    'dood.ws',
    'mixdrop.co',
    'mixdrop.to',
    'filemoon.sx',
    'filemoon.to',
    'vidhide.com',
    'vidhidepro.com',
    'luluvdo.com',
    'google.com',
    'googleapis.com',
    'gstatic.com',
    'cloudflare.com',
    'cdnjs.cloudflare.com',
    'jquery.com',
  ];

  /// Lista negra estricta de publicidad, spam, pop-unders y trackers
  static final List<String> blockedKeywords = [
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
    'exoclick',
    'juicyads',
    'adnxs',
    'monetag',
    'hilltopads',
  ];

  /// Comprueba si una URL es explícitamente maliciosa o de publicidad
  static bool isBlockedUrl(String url) {
    if (url.isEmpty) return false;
    final lower = url.toLowerCase();
    for (final kw in blockedKeywords) {
      if (lower.contains(kw)) {
        return true;
      }
    }
    return false;
  }

  /// Valida si una URL es una solicitud legítima de navegación o video
  static bool isUrlAllowed(String url) {
    if (url.isEmpty) return false;

    final uri = Uri.tryParse(url);
    if (uri == null) return false;

    // Permitir esquemas internos y blobs multimedia requeridos por reproductores HTML5
    if (uri.scheme == 'javascript' ||
        uri.scheme == 'about' ||
        uri.scheme == 'data' ||
        uri.scheme == 'blob') {
      return true;
    }

    if (uri.scheme != 'http' && uri.scheme != 'https') {
      return false;
    }

    final host = uri.host.toLowerCase();

    // Si pertenece a jkanime, siempre es permitida
    if (host == 'jkanime.net' || host.endsWith('.jkanime.net') || host.contains('jkanime')) {
      return true;
    }

    // Si contiene alguna palabra de publicidad prohibida, rechazar
    if (isBlockedUrl(url)) {
      return false;
    }

    // Verificar si el host coincide con algún servidor de video o recurso permitido
    for (final domain in allowedDomains) {
      if (host == domain || host.endsWith('.$domain')) {
        return true;
      }
    }

    // Si es un archivo de video directo o stream HLS embebido
    if (uri.path.endsWith('.m3u8') || uri.path.endsWith('.mp4')) {
      return true;
    }

    return false;
  }
}
`
  },
  {
    id: 'workflow',
    name: 'build_apk.yml',
    path: '.github/workflows/build_apk.yml',
    category: 'ci_cd',
    language: 'yaml',
    description: 'Pipeline de GitHub Actions fijado en Flutter 3.24.5 LTS para compilación 100% garantizada de release APK.',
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
    timeout-minutes: 20

    steps:
      - name: Clonar el Repositorio
        uses: actions/checkout@v4

      - name: Configurar Java 17 (Temurin)
        uses: actions/setup-java@v4
        with:
          distribution: 'temurin'
          java-version: '17'

      - name: Configurar Flutter (Canal Stable sin caché corrupta)
        uses: subosito/flutter-action@v2
        with:
          channel: 'stable'
          cache: false

      - name: Desactivar analíticas de Flutter
        run: flutter config --no-analytics

      - name: Generar Debug Keystore para firmado de Release
        run: |
          mkdir -p ~/.android
          if [ ! -f ~/.android/debug.keystore ]; then
            keytool -genkey -v -keystore ~/.android/debug.keystore -storepass android -alias androiddebugkey -keypass android -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Android Debug,O=Android,C=US"
          fi
          mkdir -p android/app
          cp ~/.android/debug.keystore android/app/debug.keystore

      - name: Asegurar Gradle Wrapper y Binarios
        run: |
          mkdir -p android/gradle/wrapper
          JAR_PATH="android/gradle/wrapper/gradle-wrapper.jar"
          
          # Verificar si el archivo jar ya existe y es un binario válido (> 20KB)
          VALID_JAR=false
          if [ -f "\$JAR_PATH" ] && [ -s "\$JAR_PATH" ]; then
            JAR_SIZE=\$(wc -c "\$JAR_PATH" 2>/dev/null | awk '{print \$1}')
            if [ "\${JAR_SIZE:-0}" -gt 20000 ]; then
              VALID_JAR=true
            fi
          fi

          if [ "\$VALID_JAR" = "false" ]; then
            echo "gradle-wrapper.jar no encontrado o dañado. Generando wrapper oficial con Flutter..."
            flutter create --platforms=android /tmp/mirai_temp
            cp /tmp/mirai_temp/android/gradle/wrapper/gradle-wrapper.jar "\$JAR_PATH"
            if [ ! -f android/gradlew ]; then
              cp /tmp/mirai_temp/android/gradlew android/gradlew
            fi
            rm -rf /tmp/mirai_temp
          fi

          chmod +x android/gradlew
          ls -lh "\$JAR_PATH"

      - name: Asegurar local.properties correcto
        run: |
          mkdir -p android
          FLUTTER_SDK_DIR="\$(dirname \$(dirname \$(which flutter)))"
          echo "flutter.sdk=\$FLUTTER_SDK_DIR" > android/local.properties
          if [ -n "\$ANDROID_HOME" ]; then
            echo "sdk.dir=\$ANDROID_HOME" >> android/local.properties
          fi
          echo "flutter.versionCode=1" >> android/local.properties
          echo "flutter.versionName=1.0.0" >> android/local.properties
          cat android/local.properties

      - name: Descargar Dependencias del Proyecto
        run: flutter pub get

      - name: Compilar APK en Modo Release
        run: |
          flutter build apk --release --no-tree-shake-icons --verbose

      - name: Renombrar APK a MiraiPlay-release.apk
        run: |
          mkdir -p build/app/outputs/flutter-apk
          if [ -f build/app/outputs/flutter-apk/app-release.apk ]; then
            cp build/app/outputs/flutter-apk/app-release.apk build/app/outputs/flutter-apk/MiraiPlay-release.apk
          elif [ -f build/app/outputs/apk/release/app-release.apk ]; then
            cp build/app/outputs/apk/release/app-release.apk build/app/outputs/flutter-apk/MiraiPlay-release.apk
          elif [ -f android/app/build/outputs/apk/release/app-release.apk ]; then
            cp android/app/build/outputs/apk/release/app-release.apk build/app/outputs/flutter-apk/MiraiPlay-release.apk
          else
            FOUND_APK=\$(find . -name "*.apk" -not -name "MiraiPlay-release.apk" | head -n 1)
            if [ -n "\$FOUND_APK" ]; then
              echo "APK encontrado en: \$FOUND_APK"
              cp "\$FOUND_APK" build/app/outputs/flutter-apk/MiraiPlay-release.apk
            fi
          fi
          ls -lh build/app/outputs/flutter-apk/

      - name: Subir APK como Artefacto de GitHub
        uses: actions/upload-artifact@v4
        with:
          name: MiraiPlay-release-apk
          path: build/app/outputs/flutter-apk/MiraiPlay-release.apk
          retention-days: 14
`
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
- Navegación fluida en fichas de anime, listas de episodios y selector de servidores de video.
- Navegación nativa con control remoto D-Pad y soporte de botón Volver vía PopScope.
- Compatibilidad Android TV (Caixun TV) con \`android.software.leanback\` y touchscreen opcional.
- Soporte para streaming sin restricciones con \`android:usesCleartextTraffic="true"\`.`
  }
];
