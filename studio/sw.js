const CACHE_NAME = 'chronodock-studio-pwa-v6';
const PRECACHE_URLS = ["./","./index.html","./manifest.webmanifest","./jsd-icon.png","./assets/mobile-B1I2brd3.js","./assets/mobile-BQ2s1owh.css","./fonts/aldrich_regular.ttf","./fonts/anton_regular.ttf","./fonts/audiowide_regular.ttf","./fonts/barlow_condensed_bold.ttf","./fonts/barlow_condensed_extrabold.ttf","./fonts/bebas_neue_regular.ttf","./fonts/black_ops_one_regular.ttf","./fonts/bodoni_moda_bold.ttf","./fonts/bruno_ace_sc_regular.ttf","./fonts/bungee_regular.ttf","./fonts/chakra_petch_bold.ttf","./fonts/cinzel_bold.ttf","./fonts/days_one_regular.ttf","./fonts/electrolize_regular.ttf","./fonts/exo2_extrabold_italic.ttf","./fonts/fjalla_one_regular.ttf","./fonts/goldman_bold.ttf","./fonts/jetbrains_mono_bold.ttf","./fonts/michroma_regular.ttf","./fonts/montserrat_extrabold.ttf","./fonts/orbitron_bold.ttf","./fonts/oswald_bold.ttf","./fonts/oxanium_bold.ttf","./fonts/playfair_display_bold.ttf","./fonts/poppins_bold.ttf","./fonts/poppins_semibold.ttf","./fonts/racing_sans_one_regular.ttf","./fonts/rajdhani_bold.ttf","./fonts/righteous_regular.ttf","./fonts/rubik_mono_one_regular.ttf","./fonts/russo_one_regular.ttf","./fonts/saira_stencil_one_regular.ttf","./fonts/share_tech_mono_regular.ttf","./fonts/silkscreen_bold.ttf","./fonts/syne_extrabold.ttf","./fonts/teko_bold.ttf","./fonts/tourney_bold.ttf","./fonts/vt323_regular.ttf","./fonts/wallpoet_regular.ttf","./fonts/zen_dots_regular.ttf"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((resp) => {
        if (resp && resp.status === 200) {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
        }
        return resp;
      });
    })
  );
});