/* Notre cocon : affiche les notifications envoyées par le cocon et ouvre la bonne rubrique au toucher. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data ? e.data.text() : "" }; }
  const tab = /^[a-z]{3,12}$/.test(d.tab || "") ? d.tab : "accueil";
  e.waitUntil(self.registration.showNotification(String(d.title || "Notre cocon").slice(0, 80), {
    body: String(d.body || "").slice(0, 200),
    icon: "icon-192.png",
    badge: "icon-192.png",
    tag: "cocon-" + tab,
    data: { tab }
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const tab = (e.notification.data && e.notification.data.tab) || "accueil";
  const url = new URL("./#" + tab, self.registration.scope).href;
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of all) {
      if (c.url.startsWith(self.registration.scope)) { await c.focus(); try { await c.navigate(url); } catch (_) {} return; }
    }
    await self.clients.openWindow(url);
  })());
});
