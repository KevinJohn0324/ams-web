<!--
  共用表單對話框：標題、表單驗證、取消 / 送出按鈕
  驗證通過才會觸發 @submit，送出期間按鈕會顯示 loading
  <FormDialog v-model="show" title="新增員工" :model="form" :rules="rules" @submit="save">
    <el-form-item label="姓名" prop="name"><el-input v-model="form.name" /></el-form-item>
  </FormDialog>
-->
<template>
  <el-dialog
    :model-value="modelValue"
    :title="title"
    :width="width"
    :close-on-click-modal="false"
    destroy-on-close
    @update:model-value="(v: boolean) => emit('update:modelValue', v)"
  >
    <el-form ref="formRef" :model="model" :rules="rules" :label-width="labelWidth" @submit.prevent>
      <slot />
    </el-form>

    <template #footer>
      <el-button @click="emit('update:modelValue', false)">取消</el-button>
      <el-button type="primary" :loading="submitting" @click="handleSubmit">
        {{ submitText }}
      </el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'

const props = withDefaults(
  defineProps<{
    modelValue: boolean
    title: string
    model: Record<string, any>
    rules?: FormRules
    submitText?: string
    width?: string
    labelWidth?: string
    /** 送出時要執行的動作，回傳 Promise；失敗時對話框不會關閉 */
    onSubmit?: () => Promise<unknown> | unknown
  }>(),
  { submitText: '送出', width: '500px', labelWidth: '100px' },
)

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()

const formRef = ref<FormInstance>()
const submitting = ref(false)

async function handleSubmit() {
  const valid = await formRef.value?.validate().catch(() => false)
  if (!valid || !props.onSubmit) return
  submitting.value = true
  try {
    await props.onSubmit()
  } finally {
    submitting.value = false
  }
}
</script>
