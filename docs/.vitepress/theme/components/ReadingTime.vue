<script setup>
import {computed, nextTick, onMounted, ref, watch} from 'vue'
import {useData, useRoute} from 'vitepress'

const route = useRoute()
const {page} = useData()
const charCount = ref(0)

const readingMinutes = computed(() => {
    // 中文内容为主，按每分钟 320 字左右估算阅读时长，更贴近知识库场景。
    return Math.max(1, Math.ceil(charCount.value / 320))
})

const shouldShow = computed(() => {
    if (page.value.isNotFound) {
        return false
    }

    return page.value.relativePath !== 'index.md' && charCount.value > 0
})

const syncReadingStats = () => {
    nextTick(() => {
        window.requestAnimationFrame(() => {
            const container =
                document.querySelector('.VPDoc .content-container .vp-doc') ??
                document.querySelector('.vp-doc')
            const rawText = container?.textContent?.replace(/\s+/g, ' ').trim() ?? ''
            charCount.value = rawText.length
        })
    })
}

watch(() => route.path, syncReadingStats)
onMounted(syncReadingStats)
</script>

<template>
  <div v-if="shouldShow" class="reading-time-card">
    <span class="reading-time-icon" aria-hidden="true">⏱</span>
    <span>阅读约 {{ readingMinutes }} 分钟</span>
    <span class="reading-time-divider">·</span>
    <span>{{ charCount }} 字</span>
  </div>
</template>
