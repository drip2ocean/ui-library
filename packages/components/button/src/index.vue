<template>
  <button
    :class="[
      ns.b(),
      ns.m(type),
      ns.is('round', round),
      ns.is('disabled', disabled),
      ns.is('text', text),
      ns.is('link', link)
    ]"
  >
    <span><slot v-if="$slots.default"></slot></span>
  </button>
</template>

<script setup>
import { useNamespace } from '@ui-library/hook/use-namespace/index.js'

const ns = useNamespace('button')

const props = defineProps({
  type: {
    type: String,
    default: 'default'
  },
  round: Boolean,
  disabled: Boolean,
  text: Boolean,
  link: Boolean
})
</script>

<script>
export default {
  name: 'a-button'
}
</script>

<style scoped></style>
