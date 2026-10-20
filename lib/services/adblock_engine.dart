/// MiraiPlay - Motor de Bloqueo de Publicidad y Pop-Ups Agresivo
/// Diseñado para streaming y Smart TVs con recursos limitados.

class AdBlockEngine {
  /// Script de JavaScript que se inyecta antes y durante la carga del DOM
  /// para neutralizar de inmediato ventanas emergentes, redirecciones y trampas invisibles.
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
      // Inyectar CSS global para ocultar publicidad sin romper el layout del video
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
            position: absolute !important;
            top: -9999px !important;
          }
          /* Asegurar que el reproductor de video tome protagonismo y sea accesible */
          .player_conte, .video-player, #video-player, .player-container {
            position: relative !important;
            z-index: 100 !important;
          }
        `;
        (document.head || document.documentElement).appendChild(style);
      }

      // Eliminar elementos publicitarios directamente del DOM
      adSelectors.forEach(selector => {
        try {
          const elements = document.querySelectorAll(selector);
          elements.forEach(el => {
            // No remover el contenedor si alberga el iframe de video legítimo
            if (!el.querySelector('video') && !el.querySelector('iframe.player') && !el.id.includes('player')) {
              el.remove();
            }
          });
        } catch (e) {}
      });

      // Neutralizar capas invisibles o capas falsas superpuestas sobre el botón de play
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

    // Ejecutar purga de inmediato
    purgeAds();

    // 5. OBSERVER MUTATION EN TIEMPO REAL: Detectar y aniquilar anuncios inyectados dinámicamente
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

    // 6. PURGA PERIÓDICA EN SEGUNDO PLANO (CERO IMPACTO EN RAM)
    setInterval(purgeAds, 1200);
  })();
  ''';

  /// Lista de dominios permitidos para navegación y reproductores de video HTML5 externos legítimos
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

  /// Valida si una URL es una solicitud legítima o si corresponde a spam/publicidad/redirección maliciosa
  static bool isUrlAllowed(String url) {
    if (url.isEmpty) return false;
    
    final uri = Uri.tryParse(url);
    if (uri == null) return false;

    // Permitir esquemas internos y blobs multimedia
    if (uri.scheme == 'about' || uri.scheme == 'data' || uri.scheme == 'blob') {
      return true;
    }

    // Bloquear esquemas peligrosos o intentos de abrir apps de terceros (market, intent, etc.)
    if (uri.scheme != 'http' && uri.scheme != 'https') {
      return false;
    }

    final host = uri.host.toLowerCase();

    // Palabras clave de publicidad y rastreo a bloquear terminantemente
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

    // Verificar si el host coincide con algún dominio permitido
    for (final domain in allowedDomains) {
      if (host == domain || host.endsWith('.$domain')) {
        return true;
      }
    }

    // Si es un reproductor de video o stream HLS embebido
    if (uri.path.endsWith('.m3u8') || uri.path.endsWith('.mp4')) {
      return true;
    }

    return false;
  }
}
