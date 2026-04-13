<script setup>
import ModuleLogo from './ModuleLogo.vue'

const props = defineProps({
    type: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    tagline: {
        type: String,
        default: ''
    }
})
</script>

<template>
  <div class="module-header">
    <div class="module-header__logo">
      <ModuleLogo :type="props.type" />
    </div>
    <div class="module-header__content">
      <p v-if="props.tagline" class="module-header__tagline">{{ props.tagline }}</p>
      <h1 class="module-header__title">{{ props.title }}</h1>
      <p class="module-header__description">{{ props.description }}</p>
    </div>
  </div>
</template>
