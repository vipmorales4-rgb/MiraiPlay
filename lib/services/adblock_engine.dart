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
        style.textContent = `
          \${adSelectors.join(', ')} {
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
        `;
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
