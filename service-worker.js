const TOTEM_PWA_BUILD = {"revision":"176da6b4fd473e64cf4b44a7a4748f5f1c2e8d010e4c75e3bc0e9f86f21424f0","assets":[{"path":"assets/firmware-7d68bfb-xNG4nJkL.js","integrity":"sha256-w5TwFioCKH1oWUByiKPDz47a8QLhb6P0LzRXIzFn/js="},{"path":"assets/firmware-f012412-DO48sHWl.js","integrity":"sha256-jzXpn54lUaqdvNJox8N/wNLRnWO2mbQZjNaxfN6bhLI="},{"path":"assets/index-BzepK_A3.js","integrity":"sha256-624FWyoOf1pkBbBMzrjXzA9UHSXARrP+rNfGhGYpFpQ="},{"path":"assets/index-CAItcRh8.css","integrity":"sha256-Xn7nNg38SODo2xl/ZqXTUn1bI3Y9uz21UbsKLessTyg="},{"path":"assets/PwaStatus-2sOInYks.js","integrity":"sha256-TcaQk81SVcb8OCe6MRkMjO9iaSW6BsYeiAQfztawFjw="},{"path":"assets/PwaStatus-DJyH1-qM.css","integrity":"sha256-hNwsTdd/VkrmMB4TaI478fYDnAzklNgY6poc3Au7JCE="},{"path":"assets/totem-DH3ZB9Fb.ico","integrity":"sha256-TrfOvw6IBMgw5qm3aNQsYMAPlX5bpe2GHKJFFmAg6aw="},{"path":"assets/WebDownloadsEntry-Bizkc9xu.js","integrity":"sha256-w1NjXET8udgA/K0sgzXwgDkdwEqrTRdS6kNOIxtAJJo="},{"path":"assets/WebDownloadsEntry-BYij7e9V.css","integrity":"sha256-YkHiWKtr+T8t+k9jOJ1nhfc2XvyHJeCHFXJ6IynedF8="},{"path":"icons/totem-192.png","integrity":"sha256-pYUN52hgreRAW0IwcKaZx3wk7FFuoT+Zi/eLbbWuseE="},{"path":"icons/totem-512.png","integrity":"sha256-dpDciiPQ4igAIp6wtMDCuAr7XnC9ufQwi6wVyFkrknQ="},{"path":"index.html","integrity":"sha256-qmHZErJngjgYKO7YE9rDSgGBtquJ6OfMeZczbRUaXE0="},{"path":"manifest.webmanifest","integrity":"sha256-g/tS4D2vu+LZE2J9FtIz2HdN2MRd+BBCVJVIdqCQN48="}]};
/* global TOTEM_PWA_BUILD, self, caches, Request, fetch */

const scope = new URL(self.registration.scope)
const entrypoint = new URL('index.html', scope).href
const entrypointPath = new URL(entrypoint).pathname
const cachePrefix = `totem-pwa:${encodeURIComponent(scope.href)}:`
const cacheName = cachePrefix + TOTEM_PWA_BUILD.revision
const assets = new Map(
  TOTEM_PWA_BUILD.assets.map(({ path, integrity }) => [new URL(path, scope).href, integrity]),
)

function isEditor(url) {
  return (
    url.origin === scope.origin &&
    (url.pathname === scope.pathname || url.pathname === entrypointPath)
  )
}

async function precache() {
  const cache = await caches.open(cacheName)
  try {
    await cache.addAll(
      [...assets].map(
        ([url, integrity]) => new Request(url, { cache: 'reload', integrity, redirect: 'error' }),
      ),
    )
  } catch (error) {
    await caches.delete(cacheName)
    throw error
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(precache())
})

async function takeControl() {
  const otherVersions = (await caches.keys()).filter(
    (name) => name.startsWith(cachePrefix) && name !== cacheName,
  )
  await Promise.all(otherVersions.map((name) => caches.delete(name)))
  await self.clients.claim()
}

self.addEventListener('activate', (event) => {
  event.waitUntil(takeControl())
})

async function fromReleaseCache(key, request) {
  return (await caches.match(key, { cacheName })) ?? fetch(request)
}

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (request.mode === 'navigate' && isEditor(url)) {
    event.respondWith(fromReleaseCache(entrypoint, request))
  } else if (assets.has(url.href)) {
    event.respondWith(fromReleaseCache(url.href, request))
  }
})

async function requestActivation(source) {
  const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
  const editors = windows.filter((client) => isEditor(new URL(client.url)))
  if (!editors.some((client) => client.id === source?.id)) return 'unavailable'
  if (editors.length !== 1) return 'other-tabs'
  await self.skipWaiting()
  return 'activating'
}

self.addEventListener('message', (event) => {
  const reply = event.ports[0]
  if (event.data !== 'TOTEM_PWA_ACTIVATE' || !reply) return
  event.waitUntil(
    requestActivation(event.source).then(
      (result) => reply.postMessage(result),
      () => reply.postMessage('unavailable'),
    ),
  )
})
