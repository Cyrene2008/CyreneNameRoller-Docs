import { reactive, watch } from 'vue'
import type { Router } from 'vue-router'
import type { SwarmCursorsCore } from 'swarm-cursors-vue'
import { docDrawingRouter } from './docDrawingRouter'

const key = 'cyrene-name-roller-docs:appearance:v1'
export const docEffects = reactive({ pointer: true, sound: false, reduced: false })

function restore(raw: string | null) {
  try {
    const prefs = JSON.parse(raw || '{}')
    docEffects.pointer = typeof prefs?.pointer === 'boolean' ? prefs.pointer : true
    docEffects.sound = prefs?.sound === true
  } catch {
    docEffects.pointer = true
    docEffects.sound = false
  }
}

export function setDocEffect(option: 'pointer' | 'sound', value: boolean) {
  docEffects[option] = value
  try {
    localStorage.setItem(key, JSON.stringify({ pointer: docEffects.pointer, sound: docEffects.sound }))
  } catch { /* Private browsing can still keep the choice for this page. */ }
}

export function setupDocEffects(router: Router) {
  try { restore(localStorage.getItem(key)) } catch { /* Use the defaults if storage is unavailable. */ }
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const syncMotion = () => { docEffects.reduced = motion.matches }
  const syncStorage = (e: StorageEvent) => { if (!e.key || e.key === key) restore(e.newValue) }
  syncMotion()
  motion.addEventListener('change', syncMotion)
  window.addEventListener('storage', syncStorage)
  // VuePress replaces to.meta when the page chunk resolves. Apply the sound
  // choice at commit, before the core's own afterEach reads that destination.
  const offRoute = router.afterEach((to, _from, failure) => {
    if (!failure && docEffects.pointer && !docEffects.reduced) to.meta.swarmCursors = { sound: docEffects.sound }
  })
  let core: SwarmCursorsCore | undefined
  let generation = 0
  const off = watch(() => docEffects.pointer && !docEffects.reduced, async enabled => {
    const token = ++generation
    core?.destroy()
    core = undefined
    if (!enabled) return
    try {
      const { createSwarmCursors } = await import('swarm-cursors-vue')
      if (token !== generation) return
      router.currentRoute.value.meta.swarmCursors = { sound: docEffects.sound }
      core = createSwarmCursors({
        router: docDrawingRouter(router), auto: true, autoOnRoute: true, autoDelay: 180, routeDelay: 100,
        button: false, hud: false, sound: docEffects.sound, companion: true, companionMode: 'replace',
        accent: 'var(--vp-c-brand-1)', accentDark: 'var(--vp-c-brand-2)',
        colors: ['var(--vp-c-brand-1)', 'var(--vp-c-brand-2)', 'var(--vp-c-brand-3)'],
        coverColor: 'var(--vp-c-bg)', coverColorDark: 'var(--vp-c-bg)',
      })
    } catch (err) { console.warn('[docs] Could not load the optional pointer effect.', err) }
  }, { immediate: true, flush: 'sync' })
  return () => {
    generation++
    off()
    offRoute()
    core?.destroy()
    motion.removeEventListener('change', syncMotion)
    window.removeEventListener('storage', syncStorage)
  }
}
