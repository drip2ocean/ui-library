<template>
  <div><slot name="description"></slot></div>
  <div class="examples-body">
    <div class="examples-innner"><component :is="demo"></component></div>
    <div class="source-inner">
      <slot name="source"></slot>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import modules from '../.vitepress/components.js'
import prismjs from 'prismjs'
import 'prismjs/themes/prism-tomorrow.css'

console.log('modules', modules)

const props = defineProps({
  path: {
    type: String,
    default: ''
  }
})

const demo = computed(() => {
  const key = `examples/${props.path}.vue`
  // 如果modules无此key，返回undefined，<component>无法渲染
  console.log(modules[key], key, props.path)
  return modules[key]
})

onMounted(() => {
  prismjs.highlightAll()
})
</script>
<script>
export default {
  name: 'demo'
}
</script>

<style scoped></style>
