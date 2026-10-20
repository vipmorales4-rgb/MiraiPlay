# 🎬 MiraiPlay - Cliente de Streaming para Android Móvil & Smart TV (Caixun)

**MiraiPlay** es una aplicación híbrida desarrollada en **Flutter** diseñada para ofrecer una experiencia cinematográfica ultra ligera, fluida y libre de spam hacia el catálogo de **JKAnime** (`https://jkanime.net`).

---

## 🚀 Características Principales

1. **AdBlocker Agresivo en Tiempo Real (JavaScript & Native Engine)**
   - Bloqueo total de pop-ups y pop-unders mediante neutralización de `window.open` y control de navegación estricta.
   - Eliminación instantánea de banners, superposiciones transparentes (`overlays` trampa sobre el reproductor de video).
   - `MutationObserver` activo para neutralizar anuncios generados dinámicamente sin degradar memoria RAM.
   - Filtrado de dominios publicitarios (`adsterra`, `clickadu`, `popads`, casinos, trackers).

2. **Diseñado para Smart TV (Caixun TV / Google TV / Android TV)**
   - Navegación nativa con control remoto **D-Pad** (Flechas, Enter/OK, Menú).
   - `PopScope` inteligente: el botón "Volver" navega por el historial del visor web; solo muestra confirmación de salida en la página principal.
   - Soporte para `android.software.leanback` con categoría `LEANBACK_LAUNCHER`.
   - `touchscreen` no requerida (`android:required="false"`).

3. **Cero Bloqueo de Servidores de Video (`android:usesCleartextTraffic="true"`)**
   - Configurado para reproducir servidores externos y reproductores HTML5 mixtos (HTTP/HTTPS) sin pantallas negras.

4. **Estética Dark Mode Cinema**
   - Fondo oscuro profundo (`#0D0E12`) con acentos azul neón (`#00F0FF`).
   - Barra superior minimalista y overlay con `flutter_spinkit`.

---

## 📁 Estructura del Proyecto

```
miraiplay/
├── .github/
│   └── workflows/
│       └── build_apk.yml            # CI/CD GitHub Actions con Java 17 y Flutter stable
├── android/
│   ├── app/
│   │   ├── src/main/AndroidManifest.xml  # Permisos, Leanback TV, Cleartext traffic
│   │   └── build.gradle             # Java 17, compileSdk 34, minSdk 21
│   ├── build.gradle
│   └── settings.gradle
├── lib/
│   ├── main.dart                    # Punto de entrada e inicialización de tema oscuro
│   ├── screens/
│   │   └── home_screen.dart         # InAppWebView, D-Pad listener y PopScope
│   └── services/
│       └── adblock_engine.dart      # Inyección JS agresiva y filtro de dominios
├── pubspec.yaml                     # Dependencias (flutter_inappwebview, flutter_spinkit)
└── README.md
```

---

## 🛠️ Cómo Compilar Localmente

```bash
# 1. Clonar el repositorio
git clone <tu-repositorio-url>
cd miraiplay

# 2. Instalar dependencias de Flutter
flutter pub get

# 3. Probar en dispositivo conectado (o TV mediante ADB sobre Wi-Fi)
flutter run

# 4. Generar APK Release optimizada
flutter build apk --release
# La APK se generará en: build/app/outputs/flutter-apk/app-release.apk
```

---

## ☁️ Compilación Automática en GitHub Actions

1. Sube este proyecto a tu repositorio de GitHub:
   ```bash
   git add .
   git commit -m "MiraiPlay: Initial Commit"
   git push origin main
   ```
2. Ve a la pestaña **Actions** en tu repositorio en GitHub.
3. El workflow `Compilar APK MiraiPlay` se ejecutará automáticamente.
4. Una vez completado, descarga tu archivo `MiraiPlay-release.apk` en la sección **Artifacts** listo para instalar en tu TV Caixun o smartphone.
