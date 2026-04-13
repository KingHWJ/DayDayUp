<script setup>
const props = defineProps({
    type: {
        type: String,
        required: true
    }
})
</script>

<template>
  <svg v-if="props.type === 'programming'" viewBox="0 0 64 64" class="module-logo-svg" aria-hidden="true">
    <defs>
      <linearGradient id="programmingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ff8a5b" />
        <stop offset="100%" stop-color="#ff5f6d" />
      </linearGradient>
    </defs>
    <rect x="6" y="10" width="52" height="44" rx="12" fill="url(#programmingGradient)" />
    <path d="M23 24 15 32l8 8" fill="none" stroke="#fff8ec" stroke-linecap="round" stroke-linejoin="round" stroke-width="4" />
    <path d="M41 24l8 8-8 8" fill="none" stroke="#fff8ec" stroke-linecap="round" stroke-linejoin="round" stroke-width="4" />
    <path d="M34 20 30 44" fill="none" stroke="#fff8ec" stroke-linecap="round" stroke-width="4" />
  </svg>

  <svg v-else-if="props.type === 'cs-basic'" viewBox="0 0 64 64" class="module-logo-svg" aria-hidden="true">
    <defs>
      <linearGradient id="csGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#44b3ff" />
        <stop offset="100%" stop-color="#2563eb" />
      </linearGradient>
    </defs>
    <rect x="12" y="12" width="40" height="40" rx="10" fill="url(#csGradient)" />
    <rect x="22" y="22" width="20" height="20" rx="4" fill="#eff6ff" />
    <path d="M20 8v8M32 8v8M44 8v8M20 48v8M32 48v8M44 48v8M8 20h8M8 32h8M8 44h8M48 20h8M48 32h8M48 44h8" fill="none" stroke="#bfdbfe" stroke-linecap="round" stroke-width="4" />
  </svg>

  <svg v-else-if="props.type === 'bigdata'" viewBox="0 0 64 64" class="module-logo-svg" aria-hidden="true">
    <defs>
      <linearGradient id="bigdataGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#2dd4bf" />
        <stop offset="100%" stop-color="#0f766e" />
      </linearGradient>
    </defs>
    <ellipse cx="32" cy="16" rx="18" ry="8" fill="#99f6e4" />
    <path d="M14 16v24c0 4 8 8 18 8s18-4 18-8V16" fill="url(#bigdataGradient)" />
    <path d="M14 28c0 4 8 8 18 8s18-4 18-8M14 40c0 4 8 8 18 8s18-4 18-8" fill="none" stroke="#ccfbf1" stroke-width="3" />
  </svg>

  <svg v-else viewBox="0 0 64 64" class="module-logo-svg" aria-hidden="true">
    <defs>
      <linearGradient id="toolsGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fbbf24" />
        <stop offset="100%" stop-color="#ea580c" />
      </linearGradient>
    </defs>
    <circle cx="24" cy="24" r="10" fill="url(#toolsGradient)" />
    <circle cx="24" cy="24" r="4" fill="#fff7ed" />
    <path d="M30 30 46 46" fill="none" stroke="#fed7aa" stroke-linecap="round" stroke-width="8" />
    <path d="M40 18h12M46 12v12" fill="none" stroke="#fff7ed" stroke-linecap="round" stroke-width="6" />
  </svg>
</template>
