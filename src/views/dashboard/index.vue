<template>
  <PageHeader :title="`${year} 年 ${month} 月 打卡紀錄`">
    <template #actions>
      <el-date-picker
        v-model="selectedMonth"
        type="month"
        format="YYYY-MM"
        :clearable="false"
        :disabled-date="(d: Date) => d > new Date()"
        style="width: 140px"
      />
      <el-button type="primary" :loading="punching" @click="punch">打卡</el-button>
      <el-button type="danger" @click="showLeaveDialog = true">請假</el-button>
    </template>
  </PageHeader>

  <div v-loading="loading">
    <AttendanceCalendar :year="year" :month="month" :logs="attLogs" />
  </div>

  <LeaveApplyDialog v-model="showLeaveDialog" />
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { ElMessage } from 'element-plus'
import PageHeader from '@/components/PageHeader.vue'
import AttendanceCalendar from './components/AttendanceCalendar.vue'
import LeaveApplyDialog from './components/LeaveApplyDialog.vue'
import { apiGet, apiPost } from '@/utils/api'
import { getErrorMessage } from '@/utils/error'
import type { AttLog } from '@/models/index'

const selectedMonth = ref(new Date())
const year = computed(() => selectedMonth.value.getFullYear())
const month = computed(() => selectedMonth.value.getMonth() + 1)

const attLogs = ref<AttLog[]>([])
const loading = ref(false)
const punching = ref(false)
const showLeaveDialog = ref(false)

// 取得該月打卡資料
async function fetchLogs() {
  loading.value = true
  try {
    const res = await apiGet<AttLog[]>('/api/Attendance/attLog', {
      year: year.value,
      month: month.value,
    })
    attLogs.value = res || []
  } catch (err) {
    ElMessage.error(getErrorMessage(err, '取得打卡資料失敗'))
  } finally {
    loading.value = false
  }
}

watch(selectedMonth, fetchLogs, { immediate: true })

// 打卡
async function punch() {
  punching.value = true
  try {
    const res = await apiPost<{ message: string }>('/api/Attendance/punch', {
      ip: '192.0.0.1',
      source: 'Web',
    })
    ElMessage.success(res?.message || '打卡成功')
    await fetchLogs()
  } catch (err) {
    ElMessage.error(getErrorMessage(err, '打卡失敗'))
  } finally {
    punching.value = false
  }
}
</script>
