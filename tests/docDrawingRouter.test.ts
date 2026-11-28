import { expect, test } from 'bun:test'
import { createMemoryHistory, createRouter, isNavigationFailure, NavigationFailureType } from 'vue-router'
import { docDrawingRouter } from '../docs/.vuepress/theme/docDrawingRouter'

test('section navigation updates actual history without starting another drawing', async () => {
  const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/:pathMatch(.*)*', component: {} }] })
  const drawing = docDrawingRouter(router)
  const guards: string[] = [], commits: string[] = [], errors: unknown[] = []
  const offBefore = drawing.beforeEach!(to => { guards.push(to.fullPath) })
  const offAfter = drawing.afterEach((to, _from, failure) => { (failure ? errors : commits).push(to.fullPath) })
  async function travel(delta: number) {
    await new Promise<void>(resolve => {
      const off = router.afterEach(() => { off(); resolve() })
      router.go(delta)
    })
  }

  await router.push('/#intro')
  await drawing.isReady!()
  await router.push('/doc/technology/?q=%23guide#doc-changelog')
  await router.replace({ hash: '#scrollspy', query: router.currentRoute.value.query })
  await router.push({ hash: '#toc', query: router.currentRoute.value.query })
  await travel(-1)
  expect(drawing.currentRoute.value.hash).toBe('#scrollspy')
  await travel(1)
  expect(drawing.currentRoute.value.hash).toBe('#toc')
  await router.push({ hash: '', query: router.currentRoute.value.query })
  expect(router.currentRoute.value.fullPath).toBe('/doc/technology/?q=%23guide')
  await router.push('/doc/technology/?q=%23next#toc')
  await router.push('/en/doc/technology/#different-article')
  const expected = ['/#intro', '/doc/technology/?q=%23guide#doc-changelog', '/doc/technology/?q=%23next#toc', '/en/doc/technology/#different-article']
  expect(guards).toEqual(expected)
  expect(commits).toEqual(expected)

  const offCancel = router.beforeEach(to => to.path !== '/not-allowed')
  expect(isNavigationFailure(await router.push('/not-allowed#heading'), NavigationFailureType.aborted)).toBe(true)
  expect(errors).toEqual(['/not-allowed#heading'])
  offCancel(); offBefore?.(); offAfter?.()
  await router.push('/another')
  expect(commits).toEqual(expected)
})
