<script setup lang="ts">
withDefaults(defineProps<{ size?: number }>(), { size: 32 })
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M20 2 36 11v18L20 38 4 29V11L20 2Z" stroke="currentColor" stroke-width="1.4" />
    <path
      d="M20 8.5 30 14.25v11.5L20 31.5l-10-5.75v-11.5L20 8.5Z"
      stroke="currentColor"
      stroke-width="1"
      opacity="0.5"
    />
    <path d="M20 14.5v11M14.2 17.2l11.6 6.6M25.8 17.2l-11.6 6.6" stroke="currentColor" stroke-width="1.3" />
    <circle cx="20" cy="20" r="2.1" fill="currentColor" />
  </svg>
</template>
