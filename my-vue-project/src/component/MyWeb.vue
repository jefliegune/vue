<script setup>
import { ref } from 'vue';
const message = ref('欢迎来到首页///');
</script>
<template>
  <div >
    <h1>{{ message }}</h1>
  </div>
</template>
<style scoped>
</style>