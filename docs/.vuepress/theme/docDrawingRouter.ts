import { START_LOCATION, type RouteLocationNormalized, type Router } from 'vue-router'
import type { SwarmCursorsRouter } from 'swarm-cursors-vue'

function changesDocument(to: RouteLocationNormalized, from: RouteLocationNormalized) {
  // START_LOCATION can have the same path as a real deep link (e.g. /#intro).
  // Strip only the literal fragment; an encoded %23 in the query is data.
  return from === START_LOCATION || to.fullPath.split('#', 1)[0] !== from.fullPath.split('#', 1)[0]
}

// Plume updates the hash as the reader scrolls. Only the drawing subscribes
// through this adapter; VuePress still handles every scroll and history entry.
export function docDrawingRouter(router: Router): SwarmCursorsRouter & Pick<Router, 'currentRoute'> {
  return {
    currentRoute: router.currentRoute,
    isReady: () => router.isReady(),
    beforeEach: hook => router.beforeEach((to, from) => {
      if (changesDocument(to, from)) return hook(to, from)
    }),
    afterEach: hook => router.afterEach((to, from, failure) => {
      if (changesDocument(to, from)) hook(to, from, failure)
    }),
    onError: hook => router.onError(hook),
  }
}
