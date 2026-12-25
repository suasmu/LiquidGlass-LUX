<script setup lang="ts">
import { t } from './locale'
import { onMounted, onUnmounted, ref } from 'vue'
import CodeBlock from './CodeBlock.vue'
import InstallCommand from './InstallCommand.vue'
import { toolbarExample } from './install'

const section = ref<HTMLElement>()
const highlight = ref(false)
let observer: IntersectionObserver | undefined
onMounted(() => {
  observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    highlight.value = true
    observer?.disconnect()
  }, { rootMargin: '600px' })
  observer.observe(section.value!)
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <section ref="section" class="home-section" aria-labelledby="home-install-title">
    <div class="page-wrap home-install">
      <div class="home-install-surface">
        <header>
          <h2 id="home-install-title">{{ t('安装并开始使用', 'Install and get started') }}</h2>
          <p>{{ t('安装 SUASM LUX 组件库（需 LUX 3.5），再导入组件和样式。', 'Install SUASM LUX (requires LUX 3.5), then import the components and styles.') }}</p>
        </header>
        <div class="home-install-columns">
          <div class="home-install-command">
            <InstallCommand :highlight="highlight" />
            <RouterLink class="glass-pill-link home-install-steps" to="/guide">{{ t('查看安装步骤', 'View installation steps') }}</RouterLink>
          </div>
          <CodeBlock class="home-install-example" :code="toolbarExample" :language="highlight ? 'vue' : 'text'" label="Toolbar" icon-only />
        </div>
        <div class="home-install-interaction">
          <div>
            <h3>{{ t('交互组件下载与 AI 提示词', 'Interaction downloads & AI prompts') }}</h3>
            <p>{{ t('102 个交互组件可单个或全部下载，每个都带可复制的 AI 提示词。', 'Download any of the 102 interaction components, each with a copyable AI prompt.') }}</p>
          </div>
          <div class="home-install-actions">
            <RouterLink class="glass-pill-link" to="/interaction">{{ t('下载交互组件', 'Download interaction components') }}</RouterLink>
            <RouterLink class="glass-pill-link" to="/interaction/gel-switch">{{ t('复制 AI 提示词', 'Copy an AI prompt') }}</RouterLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
