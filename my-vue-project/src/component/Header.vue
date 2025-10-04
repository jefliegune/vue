<script setup>
import { ref } from 'vue';

const logout = () => {
  localStorage.removeItem('isLogin');
  location.reload();
};
</script>
<template>
  <div class="header">
    <span style="padding-left: 30px;">部门管理系统</span>
     <el-button type="danger" size="small" @click="logout" style="float:right;">退出登录</el-button>
  </div>

</template>
<style scoped>
.header {
    background-color: bisque;
  font-size: 24px;
  font-weight: bold;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 60px;
  padding: 0 , 0;
}
.el-button {
  margin-right: 20px;
}
</style>