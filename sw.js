const CACHE = "pdr-v11";
const CORE = ["./", "./index.html", "./config.js", "./manifest.webmanifest", "./exercises.js", "./game.js", "./facts.js", "./food.js",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png",
  "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.57.4/dist/umd/supabase.min.js"];

const IMGS = ["./img/barbell_row-1.webp", "./img/barbell_row-2.webp", "./img/bench-1.webp", "./img/bench-2.webp", "./img/cable_crunch-1.webp", "./img/cable_crunch-2.webp", "./img/calf_raise-1.webp", "./img/calf_raise-2.webp", "./img/cardio-1.webp", "./img/cardio-2.webp", "./img/close_pulldown-1.webp", "./img/close_pulldown-2.webp", "./img/curl_db-1.webp", "./img/curl_db-2.webp", "./img/db_row-1.webp", "./img/db_row-2.webp", "./img/dips-1.webp", "./img/dips-2.webp", "./img/face_pull-1.webp", "./img/face_pull-2.webp", "./img/hammer_curl-1.webp", "./img/hammer_curl-2.webp", "./img/hanging_leg_raise-1.webp", "./img/hanging_leg_raise-2.webp", "./img/incline_db-1.webp", "./img/incline_db-2.webp", "./img/lateral_raise-1.webp", "./img/lateral_raise-2.webp", "./img/leg_curl-1.webp", "./img/leg_curl-2.webp", "./img/leg_press-1.webp", "./img/leg_press-2.webp", "./img/m_crunch-1.webp", "./img/m_crunch-2.webp", "./img/m_pushup-1.webp", "./img/m_pushup-2.webp", "./img/m_squat-1.webp", "./img/m_squat-2.webp", "./img/m_stretch-1.webp", "./img/m_stretch-2.webp", "./img/m_walk-1.webp", "./img/m_walk-2.webp", "./img/plank-1.webp", "./img/pullup-1.webp", "./img/pullup-2.webp", "./img/rdl-1.webp", "./img/rdl-2.webp", "./img/shoulder_press-1.webp", "./img/shoulder_press-2.webp", "./img/squat-1.webp", "./img/squat-2.webp", "./img/triceps_pushdown-1.webp", "./img/triceps_pushdown-2.webp", "./img/walking_lunge-1.webp", "./img/walking_lunge-2.webp"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE).then(() => { IMGS.forEach(u => c.add(u).catch(() => {})); })).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.hostname.endsWith("supabase.co")) return; // données : toujours en direct
  // Pages et config : réseau d'abord (pour recevoir les mises à jour), cache si hors ligne
  if (url.origin === location.origin) {
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match("./index.html"))));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
