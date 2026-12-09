// A página antiga (modelo do Upptime) instalava um service worker que guardava a versão velha no navegador.
// Este arquivo o substitui: desliga a si mesmo, apaga o que ficou guardado e recarrega a página nova.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    (async () => {
      for (const nome of await caches.keys()) await caches.delete(nome)
      await self.registration.unregister()
      for (const janela of await self.clients.matchAll({ type: 'window' })) janela.navigate(janela.url)
    })(),
  )
})
