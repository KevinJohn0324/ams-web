<template>
  <PageHeader title="個人假單紀錄" />

  <DataTable
    :data="list.items.value"
    :loading="list.loading.value"
    :total="list.total.value"
    :page="list.page.value"
    :page-size="list.pageSize"
    @page-change="list.changePage"
  >
    <el-table-column prop="leaveType" label="假別" min-width="80" />
    <el-table-column label="請假時間" min-width="300">
      <template #default="{ row }">{{ formatRange(row.startTime, row.endTime) }}</template>
    </el-table-column>
    <el-table-column prop="reason" label="原因" min-width="160" show-overflow-tooltip />
    <el-table-column label="狀態" width="100">
      <template #default="{ row }">
        <StatusText :tone="leaveStatusTone(row.statusDisplay)">{{ row.statusDisplay }}</StatusText>
      </template>
    </el-table-column>
    <el-table-column label="申請時間" width="160">
      <template #default="{ row }">{{ formatDateTime(row.createdAt) }}</template>
    </el-table-column>
    <el-table-column label="更新時間" width="160">
      <template #default="{ row }">{{ formatDateTime(row.updatedAt) }}</template>
    </el-table-column>
  </DataTable>
</template>

<script setup lang="ts">
import PageHeader from '@/components/PageHeader.vue'
import DataTable from '@/components/DataTable.vue'
import StatusText from '@/components/StatusText.vue'
import { usePagedList } from '@/composables/usePagedList'
import { apiGet } from '@/utils/api'
import { formatDateTime, formatRange } from '@/utils/format'
import { leaveStatusTone } from '@/constants/options'
import type { LeaveRecordData } from '@/models/leave'

const list = usePagedList(
  (query) => apiGet<LeaveRecordData>('/api/Leave/myLeave', query),
  { errorMessage: '取得假單資料失敗' },
)
</script>
