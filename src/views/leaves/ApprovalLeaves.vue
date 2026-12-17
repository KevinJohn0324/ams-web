<template>
  <PageHeader title="假單審核清單" />

  <DataTable
    :data="list.items.value"
    :loading="list.loading.value"
    :total="list.total.value"
    :page="list.page.value"
    :page-size="list.pageSize"
    row-key="id"
    @page-change="list.changePage"
  >
    <!-- 展開列：簽核進度 -->
    <el-table-column type="expand" width="50">
      <template #default="{ row }">
        <LeaveTimeline :items="row.timeline || []" />
      </template>
    </el-table-column>
    <el-table-column prop="employeeName" label="員工姓名" min-width="100" />
    <el-table-column prop="leaveType" label="假別" min-width="80" />
    <el-table-column label="請假時間" min-width="300">
      <template #default="{ row }">{{ formatRange(row.startTime, row.endTime) }}</template>
    </el-table-column>
    <el-table-column prop="reason" label="原因" min-width="140" show-overflow-tooltip />
    <el-table-column label="狀態" width="100">
      <template #default="{ row }">
        <StatusText :tone="leaveStatusTone(row.statusDisplay)">{{ row.statusDisplay }}</StatusText>
      </template>
    </el-table-column>
    <el-table-column label="操作" width="160">
      <template #default>
        <!-- TODO：串接審核 API -->
        <el-button size="small" type="primary">同意</el-button>
        <el-button size="small" type="danger">退回</el-button>
      </template>
    </el-table-column>
  </DataTable>
</template>

<script setup lang="ts">
import PageHeader from '@/components/PageHeader.vue'
import DataTable from '@/components/DataTable.vue'
import StatusText from '@/components/StatusText.vue'
import LeaveTimeline from './components/LeaveTimeline.vue'
import { usePagedList } from '@/composables/usePagedList'
import { apiGet } from '@/utils/api'
import { formatRange } from '@/utils/format'
import { leaveStatusTone } from '@/constants/options'
import type { LeaveApprovalData } from '@/models/leave'

const list = usePagedList(
  (query) => apiGet<LeaveApprovalData>('/api/Leave/pending', query),
  { errorMessage: '取得假單資料失敗' },
)
</script>
