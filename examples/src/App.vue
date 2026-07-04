<script setup>
import HelloWorld from './components/HelloWorld.vue'
// import {AButton} from '../../packages';
</script>

<template>
  <HelloWorld />
  <div>
    <a-button>默认</a-button>
    <a-button type="primary" round>主要</a-button>
    <a-button type="success" disabled>成功</a-button>
    <a-button type="warning" text>警告</a-button>
    <a-button type="error" link>错误</a-button>
  </div>
</template>
