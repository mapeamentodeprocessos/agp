/* Service worker do AGP
   - Guarda uma cópia do assistente: sem internet, as respostas da base continuam funcionando.
   - Busca sempre a versão mais nova primeiro (rede primeiro), para as atualizações da base chegarem logo.
   - Recebe os avisos da DIPA (notificações) e abre o AGP ao tocar no aviso.
   Ao publicar uma versão nova, não precisa mexer aqui: a rede primeiro já atualiza a cópia. */
const VERSAO = "agp-v10";
const ESSENCIAIS = ["./", "index.html", "base.js", "ajustes.js", "manifest.webmanifest",
  "icones/icone-192.png", "icones/icone-512.png", "icones/selo-72.png",
  "fontes/atkinson-hyperlegible-latin-400-normal.woff2", "fontes/atkinson-hyperlegible-latin-400-italic.woff2",
  "fontes/atkinson-hyperlegible-latin-700-normal.woff2", "fontes/bricolage-grotesque-latin-700-normal.woff2",
  "fontes/bricolage-grotesque-latin-800-normal.woff2"];

self.addEventListener("install", e => {
  // guarda um a um: se algum arquivo faltar, os outros são guardados assim mesmo
  e.waitUntil(caches.open(VERSAO).then(c => Promise.allSettled(ESSENCIAIS.map(u => c.add(u)))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

function comPrazo(p, ms) {
  return new Promise((ok, erro) => { const t = setTimeout(() => erro(new Error("prazo")), ms); p.then(v => { clearTimeout(t); ok(v); }, x => { clearTimeout(t); erro(x); }); });
}
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== self.location.origin) return;   // IA, registro e outros sites: direto pela rede
  e.respondWith((async () => {
    const rede = fetch(r).then(resp => {
      if (resp.ok && resp.type === "basic") { const copia = resp.clone(); caches.open(VERSAO).then(c => c.put(r, copia)); }
      return resp;
    });
    try { return await comPrazo(rede, 6000); }
    catch (_) {
      const guardado = await caches.match(r, { ignoreSearch: true });
      if (guardado) return guardado;
      if (r.mode === "navigate") { const inicio = await caches.match("index.html") || await caches.match("./"); if (inicio) return inicio; }
      return rede;
    }
  })());
});

/* ---------- avisos da DIPA ---------- */
self.addEventListener("push", e => {
  let p = {};
  try { p = e.data ? e.data.json() : {}; } catch (_) { p = { data: { texto: e.data ? e.data.text() : "" } }; }
  const d = p.data || p.notification || p;
  const titulo = String(d.titulo || d.title || "DIPA/UFPB").slice(0, 80);
  e.waitUntil(self.registration.showNotification(titulo, {
    body: String(d.texto || d.body || "").slice(0, 240),
    icon: "icones/icone-192.png", badge: "icones/selo-72.png",
    tag: "aviso-dipa", renotify: true, data: { link: d.link || "./" }
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  let alvo = new URL((e.notification.data && e.notification.data.link) || "./", self.registration.scope).href;
  if (!alvo.startsWith(self.registration.scope)) alvo = self.registration.scope;   // só abre o próprio AGP
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(cs => {
    for (const c of cs) if (c.url.startsWith(self.registration.scope) && "focus" in c) return c.focus();
    return self.clients.openWindow(alvo);
  }));
});
