<template>
  <div class="dept-container">
    <h2>部门管理</h2>
    
    <!-- 部门列表 -->
    <div class="dept-list">
      <el-button type="primary" @click="showAddForm" class="add-btn">添加部门</el-button>
      
      <el-table :data="deptList" border style="width: 100%" v-loading="loading">
        <el-table-column prop="id" label="ID" width="80" align="center"></el-table-column>
        <el-table-column prop="name" label="部门名称" align="center"></el-table-column>
        <el-table-column prop="createTime" label="创建时间"  align="center">
          <template #default="scope">
            {{ formatDateTime(scope.row.createTime) }}
          </template>
        </el-table-column>
        <el-table-column prop="updateTime" label="更新时间"  align="center">
          <template #default="scope">
            {{ formatDateTime(scope.row.updateTime) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200">
          <template #default="scope">
            <el-button size="small" @click="showEditForm(scope.row)">编辑</el-button>
            <el-button size="small" type="danger" @click="deleteDept(scope.row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    
    <!-- 部门表单对话框 -->
    <el-dialog :title="dialogTitle" v-model="dialogVisible" width="30%">
      <el-form :model="currentDept" :rules="rule" ref="deptForm" label-width="80px">
        <el-form-item label="部门名称" prop="name">
          <el-input v-model="currentDept.name" placeholder="请输入部门名称"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="saveDept">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import axios from 'axios'
import { getAllDepts ,addDept,updateDept,delDeptById} from '@/api/dept'

// 定义响应式数据
const deptList = ref([])
const loading = ref(false)
const dialogVisible = ref(false)
const dialogTitle = ref('')
const isEdit = ref(false)

//表单校验
const rule= ref({
  name: [
    { required: true, message: '请输入部门名称', trigger: 'blur' },
    { min: 3, max: 10, message: '部门名称长度在3到10个字符之间', trigger: 'blur' }
  ]
})

// 当前操作的部门对象
const currentDept = reactive({
  id: null,
  name: ''
})

// 格式化日期时间
const formatDateTime = (dateTime) => {
  if (!dateTime) return ''
  const date = new Date(dateTime)
  return date.toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' })
}

// 获取部门列表
const getDeptList = async () => {
  loading.value = true
  try {
    const response = await getAllDepts()
    if (response.code === 1) {
      deptList.value = response.data
    } else {
      ElMessage.error('获取部门列表失败')
    }
  } catch (error) {
    ElMessage.error('获取部门列表失败: ' + error.message)
  } finally {
    loading.value = false
  }
}

// 显示添加表单
const showAddForm = () => {
  dialogTitle.value = '添加部门'
  isEdit.value = false
  // 重置表单
  currentDept.id = null
  currentDept.name = ''
  dialogVisible.value = true
}

// 显示编辑表单
const showEditForm = (dept) => {
  dialogTitle.value = '编辑部门'
  isEdit.value = true
  // 填充表单数据
  currentDept.id = dept.id
  currentDept.name = dept.name
  dialogVisible.value = true
}

// 保存部门（添加或更新）
const saveDept = async () => {
  try {
    let response
    if (isEdit.value) {
      // 更新部门
      response = await updateDept(currentDept)
    } else {
      // 添加部门
      response = await addDept(currentDept)
    }
    if (response.code === 1) {
      ElMessage.success(isEdit.value ? '更新成功' : '添加成功')
      dialogVisible.value = false
      getDeptList() // 重新获取列表
    } else {
      ElMessage.error(isEdit.value ? '更新失败' : '添加失败')
    }
  } catch (error) {
    ElMessage.error((isEdit.value ? '更新失败: ' : '添加失败: ') + error.message)
  }
}

// 删除部门
const deleteDept = (id) => {
  ElMessageBox.confirm('确定要删除这个部门吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      const response = await delDeptById(id)
      console.log(response)
      if (response.code) {
        ElMessage.success('删除成功')
        getDeptList() // 重新获取列表
      } else {
        ElMessage.error('删除失败')
      }
    } catch (error) {
      ElMessage.error('删除失败: ' + error.message)
    }
  }).catch(() => {
    // 用户取消删除
  })
}

// 组件挂载时获取部门列表
onMounted(() => {
  getDeptList()
})
</script>

<style scoped>
.dept-container {
  padding: 20px;
}

.add-btn {
  margin-bottom: 20px;
}

.dialog-footer {
  text-align: right;
}
</style>
