import { config } from '@vue/test-utils'

// @nuxt/icon's <Icon> is auto-registered by Nuxt at runtime but doesn't exist
// in the plain Vitest environment. Stub it globally so component tests don't
// emit "Failed to resolve component: icon" warnings.
config.global.stubs = {
  ...config.global.stubs,
  Icon: { template: '<span class="icon-stub" />' },
}

// URL.canParse polyfill for Node < 20 and older happy-dom versions
if (typeof URL.canParse !== 'function') {
  URL.canParse = (url: string) => {
    try {
      new URL(url)
      return true
    } catch {
      return false
    }
  }
}
