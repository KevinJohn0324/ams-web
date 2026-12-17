<!-- 帳號密碼設定對話框 -->
<template>
  <FormDialog
    v-model="visible"
    title="帳號密碼設定"
    :model="form"
    :rules="rules"
    submit-text="儲存"
    @submit="submit"
  >
    <el-form-item label="帳號">
      <el-input :model-value="employee?.username" disabled />
    </el-form-item>
    <el-form-item label="舊密碼" prop="oldPassword">
      <el-input v-model="form.oldPassword" type="password" show-password autocomplete="current-password" />
    </el-form-item>
    <el-form-item label="新密碼" prop="newPassword">
      <el-input v-model="form.newPassword" type="password" show-password autocomplete="new-password" />
    </el-form-item>
    <el-form-item label="確認密碼" prop="confirmPassword">
      <el-input v-model="form.confirmPassword" type="password" show-password autocomplete="new-password" />
    </el-form-item>
  </FormDialog>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue'
import { ElMessage, type FormRules } from 'element-plus'
import FormDialog from '@/components/FormDialog.vue'
import { apiPut } from '@/utils/api'
import { getErrorMessage } from '@/utils/error'
import type { Employee } from '@/models/employee'

const props = defineProps<{ employee: Employee | null }>()
const visible = defineModel<boolean>({ required: true })

const emptyForm = { oldPassword: '', newPassword: '', confirmPassword: '' }
const form = reactive({ ...emptyForm })

watch(visible, (open) => {
  if (open) Object.assign(form, emptyForm)
})

const rules: FormRules = {
  oldPassword: [{ required: true, message: '請輸入舊密碼', trigger: 'blur' }],
  newPassword: [
    { required: true, message: '請輸入新密碼', trigger: 'blur' },
    { min: 6, message: '密碼長度至少 6 碼', trigger: 'blur' },
  ],
  confirmPassword: [
    { required: true, message: '請再次輸入新密碼', trigger: 'blur' },
    {
      validator: (_rule, value, callback) =>
        value !== form.newPassword ? callback(new Error('兩次輸入的新密碼不一致')) : callback(),
      trigger: 'blur',
    },
  ],
}

async function submit() {
  if (!props.employee) return
  try {
    await apiPut('/api/User/updateUser', {
      userId: props.employee.userId,
      username: props.employee.username,
      oldPassword: form.oldPassword,
      newPassword: form.newPassword,
    })
    ElMessage.success('密碼已更新')
    visible.value = false
  } catch (err) {
    ElMessage.error(getErrorMessage(err, '更新失敗'))
  }
}
</script>
