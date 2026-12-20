import { ref, watch } from 'vue'

type SiteLocale = 'zh-CN' | 'en'
const storageKey = 'liquidglass-suasm-language'

function savedLocale(): SiteLocale {
  try {
    if (localStorage.getItem(storageKey) === 'en') return 'en'
  } catch {}
  return 'zh-CN'
}

export const locale = ref<SiteLocale>(savedLocale())

watch(locale, value => {
  document.documentElement.lang = value
  try { localStorage.setItem(storageKey, value) } catch {}
}, { immediate: true, flush: 'sync' })

export function t(chinese: string, english: string) {
  return locale.value === 'en' ? english : chinese
}
