<!--
  新增 / 修改員工共用對話框
  mode="add"：多了帳號、密碼、角色
  mode="edit"：多了在職狀態，需傳入 employee
-->
<template>
  <FormDialog
    v-model="visible"
    :title="isAdd ? '新增員工' : '修改員工'"
    :model="form"
    :rules="rules"
    :submit-text="isAdd ? '新增' : '儲存'"
    @submit="submit"
  >
    <template v-if="isAdd">
      <el-form-item label="帳號" prop="username">
        <el-input v-model="form.username" autocomplete="off" />
      </el-form-item>
      <el-form-item label="密碼" prop="password">
        <el-input v-model="form.password" type="password" show-password autocomplete="new-password" />
      </el-form-item>
    </template>

    <el-form-item label="員工編號" prop="employeeCode">
      <el-input v-model="form.employeeCode" />
    </el-form-item>
    <el-form-item label="姓名" prop="name">
      <el-input v-model="form.name" />
    </el-form-item>
    <el-form-item label="性別" prop="gender">
      <el-select v-model="form.gender" placeholder="選擇性別">
        <el-option v-for="o in GENDER_OPTIONS" :key="o.value" :label="o.label" :value="o.value" />
      </el-select>
    </el-form-item>
    <el-form-item label="部門" prop="department">
      <el-input v-model="form.department" />
    </el-form-item>
    <el-form-item label="職稱" prop="position">
      <el-input v-model="form.position" />
    </el-form-item>
    <el-form-item label="班別" prop="shift">
      <el-select v-model="form.shift" placeholder="選擇班別">
        <el-option v-for="o in SHIFT_OPTIONS" :key="o.value" :label="o.label" :value="o.value" />
      </el-select>
    </el-form-item>
    <el-form-item v-if="!isAdd" label="狀態" prop="status">
      <el-select v-model="form.status" placeholder="選擇狀態">
        <el-option v-for="o in EMPLOYEE_STATUS_OPTIONS" :key="o.value" :label="o.label" :value="o.value" />
      </el-select>
    </el-form-item>
    <el-form-item label="到職日" prop="hireDate">
      <el-date-picker
        v-model="form.hireDate"
        type="date"
        placeholder="選擇日期"
        format="YYYY-MM-DD"
        value-format="YYYY-MM-DD"
      />
    </el-form-item>
    <el-form-item v-if="isAdd" label="角色" prop="roleId">
      <el-select v-model="form.roleId" placeholder="選擇角色">
        <el-option v-for="o in ROLE_OPTIONS" :key="o.value" :label="o.label" :value="o.value" />
      </el-select>
    </el-form-item>
  </FormDialog>
</template>

<script setup lang="ts">
import { computed, reactive, watch } from 'vue'
import { ElMessage, type FormRules } from 'element-plus'
import FormDialog from '@/components/FormDialog.vue'
import { apiPost, apiPut } from '@/utils/api'
import { getErrorMessage } from '@/utils/error'
import { formatDate } from '@/utils/format'
import { GENDER_OPTIONS, SHIFT_OPTIONS, EMPLOYEE_STATUS_OPTIONS, ROLE_OPTIONS } from '@/constants/options'
import {
  defaultAddEmployee,
  defaultEditEmployee,
  type AddEmployeeModel,
  type EditEmployeeModel,
  type Employee,
} from '@/models/employee'

const props = defineProps<{
  mode: 'add' | 'edit'
  employee?: Employee | null
}>()
const visible = defineModel<boolean>({ required: true })
const emit = defineEmits<{ success: [] }>()

const isAdd = computed(() => props.mode === 'add')

// 兩種模式的欄位合併成一個表單物件，送出時再挑需要的欄位
const form = reactive<AddEmployeeModel & EditEmployeeModel>({
  ...defaultAddEmployee,
  ...defaultEditEmployee,
})

// 打開時：新增 → 清空；修改 → 帶入員工資料
watch(visible, (open) => {
  if (!open) return
  Object.assign(form, defaultAddEmployee, defaultEditEmployee)
  const e = props.employee
  if (!isAdd.value && e) {
    Object.assign(form, {
      employeeId: e.employeeId,
      employeeCode: e.employeeCode,
      name: e.name,
      gender: e.gender,
      department: e.department,
      position: e.position,
      shift: e.shift,
      status: e.status as 'Y' | 'N',
      hireDate: formatDate(e.hireDate),
    })
  }
})

const rules: FormRules = {
  username: [{ required: true, message: '請輸入帳號', trigger: 'blur' }],
  password: [
    { required: true, message: '請輸入密碼', trigger: 'blur' },
    { min: 6, message: '密碼長度至少 6 碼', trigger: 'blur' },
  ],
  name: [{ required: true, message: '請輸入姓名', trigger: 'blur' }],
  hireDate: [{ required: true, message: '請選擇到職日', trigger: 'change' }],
  roleId: [{ required: true, message: '請選擇角色', trigger: 'change' }],
}

async function submit() {
  const hireDate = `${form.hireDate}T00:00:00`
  try {
    if (isAdd.value) {
      const { username, password, employeeCode, name, gender, department, position, shift, roleId } = form
      await apiPost('/api/Auth/register', {
        username, password, employeeCode, name, gender, department, position, shift, roleId, hireDate,
      })
    } else {
      const { employeeId, employeeCode, name, gender, department, position, shift, status } = form
      await apiPut('/api/User/updateEmployee', {
        employeeId, employeeCode, name, gender, department, position, shift, status, hireDate,
      })
    }
    ElMessage.success(isAdd.value ? '新增成功' : '更新成功')
    visible.value = false
    emit('success')
  } catch (err) {
    ElMessage.error(getErrorMessage(err, isAdd.value ? '新增失敗' : '更新失敗'))
  }
}
</script>
