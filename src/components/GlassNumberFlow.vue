<script setup lang="ts">
import { onBeforeUnmount,ref,watch } from 'vue'
const props=withDefaults(defineProps<{value:number;format?:Intl.NumberFormatOptions;locale?:string}>(),{format:()=>({}),locale:'zh-CN'})
const shown=ref(props.value);let raf=0
watch(()=>props.value,(to,from)=>{cancelAnimationFrame(raf);const start=performance.now(),begin=shown.value;const tick=(now:number)=>{const p=Math.min(1,(now-start)/650),e=1-Math.pow(1-p,3);shown.value=begin+(to-begin)*e;if(p<1)raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick)})
onBeforeUnmount(()=>cancelAnimationFrame(raf))
</script><template><span class="num" aria-live="polite">{{new Intl.NumberFormat(locale,format).format(shown)}}</span></template>
<style scoped>.num{display:inline-block;font-variant-numeric:tabular-nums;letter-spacing:-.03em}</style>