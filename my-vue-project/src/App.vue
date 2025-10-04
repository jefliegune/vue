<script setup>
// import Dept from './component/Dept.vue';
import { ref } from 'vue';
import Header from './component/Header.vue';
import Aside from './component/Aside.vue';
import Login from './component/Login.vue';
const isLogin = ref(localStorage.getItem('isLogin') === 'true')
</script>

<template>
  <!-- <Dept /> -->
  <Login v-if="!isLogin" />
  <div v-else class="common-layout">
    <el-container>
      <el-header><Header /></el-header>
      <el-container>
        <el-aside width="200px"><Aside /></el-aside>
        <el-main><router-view /></el-main>
      </el-container>
    </el-container>
  </div>


</template>

<style  >
html, body { margin: 0; padding: 0; }
</style>
<style scoped>
.common-layout  {
  height: 100vh;
  margin: 0;
  padding: 0;
  overflow: hidden;
}
.el-container {
  height: 100%;
  min-height: 0;
}
.el-header {
  background-color: #b3c0d1;
  color: #333;
  line-height: 60px;
  padding: 0 !important;
  height: 60px;
  box-sizing: border-box;
  flex-shrink: 0;
}
.el-aside {
  color: #333;
  height:100%;
  line-height: 160px;
  text-align: center;
   box-sizing: border-box;
}
.el-main {
  background-color: #e9eef3;
  color: #333;    
  line-height: 160px;
  text-align: center;
  height: calc(100vh - 60px);
  min-height: 0;
  overflow: auto;
  box-sizing: border-box;
}
</style>
