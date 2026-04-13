<script setup>
const props = defineProps({
    title: {
        type: String,
        required: true
    },
    variant: {
        type: String,
        default: 'sun'
    }
})
</script>

<template>
  <div class="section-title">
    <span class="section-title__icon" :class="`section-title__icon--${props.variant}`" aria-hidden="true"></span>
    <h2 class="section-title__text">{{ props.title }}</h2>
  </div>
</template>
