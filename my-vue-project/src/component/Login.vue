<template>
  <div class="login-bg">
    <el-card class="login-card">
      <h2 class="login-title">系统登录</h2>
      <el-form :model="form" @submit.prevent="onLogin">
        <el-form-item>
          <el-input v-model="form.name" placeholder="用户名" prefix-icon="UserFilled" />
        </el-form-item>
        <el-form-item>
          <el-input v-model="form.password" type="password" placeholder="密码" prefix-icon="Lock" />
        </el-form-item>
        <el-form-item>
  <div style="display: flex; gap: 20px; justify-content: center; padding-left: 50px;">
    <el-button type="primary" @click="onLogin" style="width:80px">登录</el-button>
    <el-button @click="reset" style="width: 80px;">重置</el-button>
  </div>
</el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { login } from '@/api/login'
import { useRouter } from 'vue-router' // 引入 useRouter
const form = ref({
  name: '',
  password: ''
})

const router = useRouter(); // 创建路由实例

const onLogin = async () => {
  const result = await login(form.value);
  if(result.code){
    ElMessage.success('登录成功');
    //存储当前员工信息
    localStorage.setItem('loginUser', JSON.stringify(result.data));
    // 设置登录状态
    localStorage.setItem('isLogin', 'true')
    
    router.push('/MyWeb') // 登录成功后跳转到主页

    // 3. 如果需要刷新页面以更新 App.vue 中的 isLogin 状态
    window.location.reload()
    
  }
  else{
    ElMessage.error('登录失败: ' + result.msg);
  }
}
//重置
const reset = () => {
  form.value.name = '';
  form.value.password = '';
}
</script>

<style scoped>
.login-bg {
  min-height: 100vh;
  background: linear-gradient(135deg, #e0e7ff 0%, #f0f4ff 100%);
  display: flex;
  justify-content: center;
  align-items: center;
}
.login-card {
  width: 350px;
  padding: 32px 24px 24px 24px;
  border-radius: 16px;
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.12);
}
.login-title {
  text-align: center;
  margin-bottom: 24px;
  font-weight: bold;
  color: #409eff;
  font-size: 1.6rem;
  letter-spacing: 2px;
}
</style>