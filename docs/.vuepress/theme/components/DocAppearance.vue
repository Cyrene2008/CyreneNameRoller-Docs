<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { useRouteLocale } from 'vuepress/client'
import ThemeSwitch from 'vuepress-theme-plume/components/VPSwitchAppearance.vue'
import { docEffects, setDocEffect } from '../docEffects'

const routeLocale = useRouteLocale()
const en = computed(() => routeLocale.value.startsWith('/en/'))
const dialog = ref<HTMLDialogElement>()
const launch = ref<HTMLButtonElement>()
const open = async () => { await nextTick(); dialog.value?.showModal() }
</script>

<template>
  <div class="doc-appearance">
    <ThemeSwitch />
    <button ref="launch" type="button" class="doc-effects-trigger" aria-haspopup="dialog"
      :aria-label="en ? 'Documentation appearance settings' : '文档外观设置'" @click="open">
      <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6">
        <path d="M3 6h18M3 12h18M3 18h18"/><path d="M8 3v6m8 0v6m-8 0v6" stroke-width="3.5"/>
      </svg>
    </button>
    <Teleport to="body">
      <dialog ref="dialog" class="doc-effects-dialog" :aria-label="en ? 'Documentation appearance' : '文档外观'"
        @close="launch?.focus()">
        <h2>{{ en ? 'Documentation appearance' : '文档外观' }}</h2>
        <label><input type="checkbox" :checked="docEffects.pointer" @change="setDocEffect('pointer', ($event.target as HTMLInputElement).checked)">
          {{ en ? 'Draw pages with themed pointers' : '使用主题指针绘制页面' }}</label>
        <label><input type="checkbox" :checked="docEffects.sound" @change="setDocEffect('sound', ($event.target as HTMLInputElement).checked)">
          {{ en ? 'Play sound when drawing' : '绘制页面时播放音效' }}</label>
        <p>{{ docEffects.reduced
          ? (en ? 'Reduced motion is on. Pages open without pointer animations.' : '系统已启用减少动态效果，页面将直接打开。')
          : (en ? 'Sound applies to the next animation. These choices only affect this documentation site.' : '音效从下一次绘制生效。这些选项只影响文档站。') }}</p>
        <form method="dialog"><button type="submit">{{ en ? 'Done' : '完成' }}</button></form>
      </dialog>
    </Teleport>
  </div>
</template>

<style scoped>
.doc-appearance { display: inline-flex; align-items: center; gap: .35rem }
.doc-effects-trigger { display: inline-grid; place-items: center; width: 2rem; height: 2rem; border-radius: 50%; color: var(--vp-c-text-2); cursor: pointer }
.doc-effects-trigger:hover { background: var(--vp-c-bg-soft); color: var(--vp-c-brand-1) }
.doc-effects-dialog { position: fixed; inset: 0; margin: auto; width: min(23rem, 90vw); height: max-content; padding: 1.4rem; border: 1px solid var(--vp-c-divider); border-radius: 14px; background: var(--vp-c-bg); color: var(--vp-c-text-1) }
.doc-effects-dialog::backdrop { background: #0006 }
.doc-effects-dialog h2 { font-weight: 650; font-size: 1.12rem; margin-bottom: 1rem }
.doc-effects-dialog label { display: flex; align-items: center; gap: .65rem; padding-block: .55rem; cursor: pointer }
.doc-effects-dialog input { appearance: auto; width: 1rem; height: 1rem; accent-color: var(--vp-c-brand-1) }
.doc-effects-dialog p { font-size: .85rem; color: var(--vp-c-text-2); margin: .7rem 0 }
.doc-effects-dialog form { text-align: right }
.doc-effects-dialog form button { border: 1px solid var(--vp-c-divider); padding: .3rem .8rem; border-radius: 8px; cursor: pointer }
</style>
