<script>
import { HomeFilled, Tools ,Message, Menu, UserFilled } from '@element-plus/icons-vue'
</script>
<template>
    <el-menu router>
        <el-menu-item index="/index">首页</el-menu-item>
        <el-sub-menu index="2">
            <template #title><el-icon><HomeFilled /></el-icon>系统管理</template>
            <el-menu-item index="/dept"><el-icon><Menu /></el-icon>部门管理</el-menu-item>
            <el-menu-item index="/employee"><el-icon><UserFilled /></el-icon>员工管理</el-menu-item>
            
        </el-sub-menu>
        <el-menu-item index="3">订单管理</el-menu-item>
        <el-menu-item index="4"><el-icon><Message /></el-icon>消息中心</el-menu-item>
        <el-menu-item index="5"><el-icon><Tools /></el-icon>设置中心</el-menu-item>
    </el-menu>
</template>


<style scoped>
</style>