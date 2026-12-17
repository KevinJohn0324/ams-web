<!-- 請假申請對話框 -->
<template>
  <FormDialog
    v-model="visible"
    title="請假申請"
    :model="form"
    :rules="rules"
    submit-text="送出"
    @submit="submit"
  >
    <el-form-item label="假別" prop="leaveCode">
      <el-select v-model="form.leaveCode" placeholder="請選擇假別">
        <el-option v-for="o in LEAVE_TYPE_OPTIONS" :key="o.value" :label="o.label" :value="o.value" />
      </el-select>
    </el-form-item>
    <el-form-item label="開始時間" prop="startTime">
      <el-date-picker
        v-model="form.startTime"
        type="datetime"
        placeholder="選擇開始時間"
        format="YYYY-MM-DD HH:mm"
        value-format="YYYY-MM-DD HH:mm:ss"
      />
    </el-form-item>
    <el-form-item label="結束時間" prop="endTime">
      <el-date-picker
        v-model="form.endTime"
        type="datetime"
        placeholder="選擇結束時間"
        format="YYYY-MM-DD HH:mm"
        value-format="YYYY-MM-DD HH:mm:ss"
      />
    </el-form-item>
    <el-form-item label="原因" prop="reason">
      <el-input v-model="form.reason" type="textarea" :rows="3" placeholder="請輸入請假原因" />
    </el-form-item>
  </FormDialog>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue'
import { ElMessage, type FormRules } from 'element-plus'
import FormDialog from '@/components/FormDialog.vue'
import { apiPost } from '@/utils/api'
import { getErrorMessage } from '@/utils/error'
import { toIsoLocal } from '@/utils/format'
import { LEAVE_TYPE_OPTIONS } from '@/constants/options'
import { defaultLeaveForm, type LeaveForm } from '@/models/index'

const visible = defineModel<boolean>({ required: true })
const emit = defineEmits<{ success: [] }>()

const form = reactive<LeaveForm>({ ...defaultLeaveForm })

// 每次打開都清空表單
watch(visible, (open) => {
  if (open) Object.assign(form, defaultLeaveForm)
})

const rules: FormRules = {
  leaveCode: [{ required: true, message: '請選擇假別', trigger: 'change' }],
  startTime: [{ required: true, message: '請選擇開始時間', trigger: 'change' }],
  endTime: [
    { required: true, message: '請選擇結束時間', trigger: 'change' },
    {
      validator: (_rule, value, callback) =>
        form.startTime && value <= form.startTime
          ? callback(new Error('結束時間必須晚於開始時間'))
          : callback(),
      trigger: 'change',
    },
  ],
}

async function submit() {
  try {
    await apiPost('/api/leave/apply', {
      ...form,
      startTime: toIsoLocal(form.startTime),
      endTime: toIsoLocal(form.endTime),
    })
    ElMessage.success('請假申請成功')
    visible.value = false
    emit('success')
  } catch (err) {
    ElMessage.error(getErrorMessage(err, '假單送出失敗'))
  }
}
</script>
