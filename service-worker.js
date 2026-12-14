const TOTEM_PWA_BUILD = {"revision":"c31d9ca177128ba301cd41466a1ca084cdee69a85fdc7eca10b9c2ec3eae940f","assets":[{"path":"assets/firmware-7d68bfb-BhgXwdY0.js","integrity":"sha256-Jguz65hMc262DXICshFZlBo+H30yP3gUiQQpb2t+PjY="},{"path":"assets/firmware-8d8a0e6-BOaOqbsJ.js","integrity":"sha256-orZfR/6vWmY9RbElGLM+DnAth14GrzfRTM+Xuz5D0/E="},{"path":"assets/firmware-f012412-vVi_g_tS.js","integrity":"sha256-16RmgD+j3ixhiRG/uRgh09Y/WesBIgAGaMne/rLYw5c="},{"path":"assets/index-CvMZqJ11.css","integrity":"sha256-nfUo34vqR21qFW8U5yqbVpexTTIHAfVwSgScm2m79gU="},{"path":"assets/index-De0XAr1z.js","integrity":"sha256-p8hQeGpz0Gm78ECclmGFMB9e26IlTA7MvPgZ2Dmo014="},{"path":"assets/PwaStatus-CRK_vLor.js","integrity":"sha256-OETFT/psFCGRgMd3b3RgXqJ8qskNHWdVyLF9eA+1Btw="},{"path":"assets/PwaStatus-DJyH1-qM.css","integrity":"sha256-hNwsTdd/VkrmMB4TaI478fYDnAzklNgY6poc3Au7JCE="},{"path":"assets/totem-DH3ZB9Fb.ico","integrity":"sha256-TrfOvw6IBMgw5qm3aNQsYMAPlX5bpe2GHKJFFmAg6aw="},{"path":"assets/WebDownloadsEntry-B8sQgN0N.js","integrity":"sha256-5LsLqieRdGDLyoTPodPjyKrLW6uVTxNq7vreGvtZwHg="},{"path":"assets/WebDownloadsEntry-BYij7e9V.css","integrity":"sha256-YkHiWKtr+T8t+k9jOJ1nhfc2XvyHJeCHFXJ6IynedF8="},{"path":"icons/totem-192.png","integrity":"sha256-pYUN52hgreRAW0IwcKaZx3wk7FFuoT+Zi/eLbbWuseE="},{"path":"icons/totem-512.png","integrity":"sha256-dpDciiPQ4igAIp6wtMDCuAr7XnC9ufQwi6wVyFkrknQ="},{"path":"index.html","integrity":"sha256-mxbC2cbQr1pk4kmf9ZSljmksj9gbD80HqXohBbirncQ="},{"path":"manifest.webmanifest","integrity":"sha256-g/tS4D2vu+LZE2J9FtIz2HdN2MRd+BBCVJVIdqCQN48="}]};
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
