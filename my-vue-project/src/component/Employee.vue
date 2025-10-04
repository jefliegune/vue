<template>
  <div class="employee-container">
    <h2>员工管理</h2>
     <el-form :inline="true" :model="formInline" class="demo-form-inline">
    <el-form-item label="姓名">
      <el-input v-model="formInline.user" placeholder="请输入姓名" clearable />
    </el-form-item>
    <el-form-item label="性别" >
      <el-select
        v-model="formInline.gender"
        placeholder="gender"
        clearable
        style="width: 100px;"
      >
        <el-option label="男" value="2" />
        <el-option label="女" value="1" />
      </el-select>
    </el-form-item>
    <el-form-item label="入职日期">
      <el-date-picker
        v-model="formInline.date"
        type="date"
        placeholder="请选择入职日期"
        clearable
      />
    </el-form-item>
    <el-form-item>
      <el-button type="primary" @click="onSubmit">查询</el-button>
      <el-button type="primary" @click="clear">清空</el-button>
    </el-form-item>
  </el-form>
    <!-- 员工列表 -->
    <div class="employee-list">
      <div class="toolbar">
        <el-button type="primary" @click="showAddForm">新增员工</el-button>
        <el-button type="danger" @click="batchDelete" :disabled="selectedEmployees.length === 0">批量删除</el-button>
      </div>
      
      <el-table 
        :data="employees" 
        style="width: 100%"
        border
        @selection-change="handleSelectionChange"
        v-loading="loading"
      >
        <el-table-column type="selection" min-width="25" align="center"></el-table-column>
        <el-table-column prop="id" label="ID" min-width="50" align="center"></el-table-column>
        <el-table-column prop="name" label="姓名" min-width="50" align="center"></el-table-column>
        <el-table-column prop="gender" label="性别" min-width="50" align="center">
          <template #default="scope">
            {{ scope.row.gender == 2 ? '男' : '女' }}
          </template>
        </el-table-column>
        <el-table-column prop="job" label="职位" min-width="50" align="center">
          <template #default="scope">
            <span v-if="scope.row.job === '1'">员工</span>
            <span v-else-if="scope.row.job === '2'">经理</span>
            <span v-else-if="scope.row.job === '3'">总监</span>
            <span v-else-if="scope.row.job === '4'">HR</span>
            <span v-else-if="scope.row.job === '5'">HR经理</span>
            <span v-else>
              未知
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="deptName" label="部门" min-width="50" align="center"></el-table-column>
        <el-table-column prop="dateEntry" label="入职日期" min-width="70" align="center"></el-table-column>
        <el-table-column label="操作" min-width="50" align="center">
          <template #default="scope">
            <el-button size="small" @click="showEditForm(scope.row)">编辑</el-button>
            <el-button size="small" type="danger" @click="handleDelete(scope.row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <!-- 分页 -->
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="currentPage"
        :page-sizes="[5, 10, 20, 50]"
        :page-size="pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
        style="margin-top: 20px; text-align: right;"
      >
      </el-pagination>
    </div>
    
    <!-- 添加/编辑员工对话框 -->
    <el-dialog :title="dialogTitle" v-model="dialogVisible" width="500px">
      <el-form :model="currentEmployee" :rules="rules" ref="employeeFormRef">
        <el-form-item label="姓名" prop="name">
          <el-input v-model="currentEmployee.name"></el-input>
        </el-form-item>
        <el-form-item label="性别" prop="gender">
          <el-select v-model="currentEmployee.gender" placeholder="请选择性别">
            <el-option label="男" :value="2"></el-option>
            <el-option label="女" :value="1"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="职位" prop="job">
          <el-input v-model="currentEmployee.job"></el-input>
        </el-form-item>
        <el-form-item label="部门" prop="work">
          <el-select v-model="currentEmployee.work" placeholder="请选择部门">
            <el-option
              v-for="dept in departments"
              :key="dept.id"
              :label="dept.name"
              :value="dept.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="入职日期" prop="dateEntry">
          <el-date-picker
            v-model="currentEmployee.dateEntry"
            type="date"
            placeholder="选择日期"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD">
          </el-date-picker>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取 消</el-button>
          <el-button type="primary" @click="saveEmployee">确 定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getEmployeeList, queryPageEmployee,delEmployeeById,delEmployeesByIds } from '@/api/employee'
import { getAllDepts } from '@/api/dept'
// 响应式数据
const employees = ref([])
const departments = ref([])
const loading = ref(false)
const dialogVisible = ref(false)
const dialogTitle = ref('')
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)
const selectedEmployees = ref([])
const employeeFormRef = ref()
const formInline = reactive({
  user: '',
  gender:'',
  date: ''
})
//清空
const clear = () => {
  formInline.user = ''
  formInline.gender = ''
  formInline.date = ''
}
//查询
const onSubmit =async () => {
  currentPage.value = 1
  pageSize.value = 10
  const result = await queryPageEmployee(formInline.user, formInline.gender, formInline.date, currentPage.value, pageSize.value)
  if (result.code === 1) {
    employees.value = result.data.rows
    total.value = result.data.total
  } else {
    ElMessage.error('查询员工失败: ' + result.msg)
  }
}

// 当前员工信息
const currentEmployee = reactive({
  id: null,
  name: '',
  gender: 2,
  job: '',
  work: null,
  dateEntry: ''
})

// 表单验证规则
const rules = {
  name: [
    { required: true, message: '请输入姓名', trigger: 'blur' }
  ],
  gender: [
    { required: true, message: '请选择性别', trigger: 'change' }
  ],
  job: [
    { required: true, message: '请输入职位', trigger: 'blur' }
  ],
  work: [
    { required: true, message: '请选择部门', trigger: 'change' }
  ],
  dateEntry: [
    { required: true, message: '请选择入职日期', trigger: 'change' }
  ]
}

// 加载员工列表
const loadEmployees = async () => {
  try{
    loading.value = true
  const params = {
    page: currentPage.value,
    pageSize: pageSize.value,
    name: formInline.user,
    gender: formInline.gender,
    date: formInline.date
  }
  
  const response = await getEmployeeList(params)
  if (response.code === 1) {
    employees.value = response.data.rows
    total.value = response.data.total
  } else {
    ElMessage.error('加载员工列表失败: ' + response.msg)
  }
  loading.value = false
} catch(error) {
    ElMessage.error('加载员工列表出错: ' + error)
    loading.value = false
  }
}

//加载部门列表
const loadDepartments =async () => {
  try{
    const response = await getAllDepts()
    
      if (response.code === 1) {
        departments.value = response.data
      } else {
        ElMessage.error('加载部门列表失败: ' + response.msg)
      }
    } 
    catch(error) {
      ElMessage.error('加载部门列表出错: ' + error)
    }
}

// 处理分页大小变化
const handleSizeChange = (val) => {
  pageSize.value = val
  loadEmployees()
}

// 处理当前页变化
const handleCurrentChange = (val) => {
  currentPage.value = val
  loadEmployees()
}

// 处理选择变化
const handleSelectionChange = (val) => {
  selectedEmployees.value = val
}

// 显示添加表单
const showAddForm = () => {
  dialogTitle.value = '添加员工'
  // 重置表单
  Object.assign(currentEmployee, {
    id: null,
    name: '',
    gender: 1,
    job: '',
    deptId: null,
    dateEntry: ''
  })
  dialogVisible.value = true
}

// 显示编辑表单
const showEditForm = (employee) => {
  dialogTitle.value = '编辑员工'
  Object.assign(currentEmployee, { ...employee })
  dialogVisible.value = true
}

// 保存员工信息
const saveEmployee = () => {
  employeeFormRef.value.validate((valid) => {
    if (valid) {
      const url = currentEmployee.id 
        ? '/api/employee' 
        : '/api/employee'
        
      const method = currentEmployee.id ? 'PUT' : 'POST'
      
      fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(currentEmployee)
      })
      .then(response => response.json())
      .then(data => {
        if (data.code === 1) {
          ElMessage.success(currentEmployee.id ? '更新成功' : '添加成功')
          dialogVisible.value = false
          loadEmployees()
        } else {
          ElMessage.error((currentEmployee.id ? '更新失败: ' : '添加失败: ') + data.msg)
        }
      })
      .catch(error => {
        ElMessage.error((currentEmployee.id ? '更新出错: ' : '添加出错: ') + error)
      })
    }
  })
}

// 删除员工
const handleDelete = async(id) => {
  try{
  ElMessageBox.confirm('确定要删除这个员工吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
  const response = await delEmployeeById(id)
      if (response.code === 1) {
        ElMessage.success('删除成功')
        loadEmployees()
      } else {
        ElMessage.error('删除失败: ' + response.msg)
      }
    } 
    catch(error) {
      ElMessage.error('删除出错: ' + error)
    }
}

// 批量删除员工
const batchDelete = async () => {
  try{
  if (selectedEmployees.value.length === 0) {
    ElMessage.warning('请先选择要删除的员工')
    return
  }
  
  ElMessageBox.confirm(`确定要删除选中的${selectedEmployees.value.length}个员工吗?`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
  const ids = selectedEmployees.value.map(emp => emp.id)

  const response = await delEmployeesByIds(ids)
  if (response.code === 1) {
    ElMessage.success('批量删除成功')
    loadEmployees()
  } else {
    ElMessage.error('批量删除失败: ' + response.msg)
  }
}
  catch(error) {
    ElMessage.error('批量删除出错: ' + error)
  } 
}

// 组件挂载时加载数据
onMounted(() => {
  loadEmployees()
  loadDepartments()
})
</script>

<style scoped>
.employee-container {
  padding: 20px;
}

.toolbar {
  margin-bottom: 20px;
}

.dialog-footer {
  text-align: right;
}
</style>
