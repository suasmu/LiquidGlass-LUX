import { ref, watch } from 'vue'

export type LabMaterial = 'frosted' | 'liquid' | 'hybrid'

const stored = (() => {
  try { return JSON.parse(localStorage.getItem('suasm-material-lab') || 'null') } catch { return null }
})()

export const labMaterial = ref<LabMaterial>(['frosted', 'liquid', 'hybrid'].includes(stored?.material) ? stored.material : 'frosted')
export const labOpacity = ref<number>(typeof stored?.opacity === 'number' ? Math.min(90, Math.max(10, stored.opacity)) : 44)

const BLUR: Record<LabMaterial, number> = { frosted: 22, liquid: 3, hybrid: 12 }

function apply() {
  const root = document.documentElement
  const op = labOpacity.value
  const delta = op - 44
  root.dataset.labMaterial = labMaterial.value
  root.style.setProperty('--lab-panel-alpha', String(op / 100))
  root.style.setProperty('--lab-panel-blur', BLUR[labMaterial.value] + 'px')
  // Nav and try-it tiles keep their current defaults at 44% and follow from there.
  root.style.setProperty('--lab-nav-tint', String(Math.min(0.95, Math.max(0.25, 0.7 + delta / 100))))
  root.style.setProperty('--lab-nav-blur', Math.max(0, BLUR[labMaterial.value] * 0.7 + delta / 6) + 'px')
  root.style.setProperty('--lab-tile-alpha', String(Math.min(0.98, Math.max(0.45, 0.9 + delta / 160))))
  root.style.setProperty('--lab-tile-blur', Math.max(0, BLUR[labMaterial.value] * 0.6 + delta / 8) + 'px')
  try { localStorage.setItem('suasm-material-lab', JSON.stringify({ material: labMaterial.value, opacity: op })) } catch { /* private mode */ }
}

watch([labMaterial, labOpacity], apply, { immediate: true })
