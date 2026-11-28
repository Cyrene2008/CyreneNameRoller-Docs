import { defineClientConfig } from 'vuepress/client'
import { setupDocEffects } from './theme/docEffects'
import './theme/styles/custom.css'

export default defineClientConfig({
  enhance({ router }) {
    if (typeof window !== 'undefined') {
      const dispose = setupDocEffects(router)
      if (import.meta.hot) import.meta.hot.dispose(dispose)
    }
  },
})
