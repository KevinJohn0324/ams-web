<template>
  <PageHeader title="員工資料清單">
    <template #actions>
      <el-button type="primary" @click="openEmployeeDialog('add')">＋ 新增員工</el-button>
    </template>
  </PageHeader>

  <DataTable
    :data="list.items.value"
    :loading="list.loading.value"
    :total="list.total.value"
    :page="list.page.value"
    :page-size="list.pageSize"
    @page-change="list.changePage"
  >
    <el-table-column prop="employeeCode" label="員工編號" min-width="100" />
    <el-table-column prop="name" label="姓名" min-width="90" />
    <el-table-column label="性別" width="70">
      <template #default="{ row }">
        <el-icon :class="row.gender === 0 ? 'gender-male' : 'gender-female'" size="20">
          <User />
        </el-icon>
      </template>
    </el-table-column>
    <el-table-column prop="email" label="信箱" min-width="180" show-overflow-tooltip />
    <el-table-column prop="department" label="部門" min-width="100" />
    <el-table-column prop="position" label="職稱" min-width="100" />
    <el-table-column label="班別" width="90">
      <template #default="{ row }">
        <StatusText :tone="row.shift === 0 ? 'success' : 'info'">
          {{ optionLabel(SHIFT_OPTIONS, row.shift) }}
        </StatusText>
      </template>
    </el-table-column>
    <el-table-column label="狀態" width="90">
      <template #default="{ row }">
        <StatusText :tone="row.status === 'Y' ? 'success' : 'danger'">
          {{ optionLabel(EMPLOYEE_STATUS_OPTIONS, row.status) }}
        </StatusText>
      </template>
    </el-table-column>
    <el-table-column label="到職日" width="130">
      <template #default="{ row }">{{ formatDate(row.hireDate) }}</template>
    </el-table-column>
    <el-table-column label="操作" width="200">
      <template #default="{ row }">
        <el-button size="small" type="info" @click="openEmployeeDialog('edit', row)">修改資料</el-button>
        <el-button size="small" @click="openAccountDialog(row)">帳號設定</el-button>
      </template>
    </el-table-column>
  </DataTable>

  <EmployeeFormDialog
    v-model="employeeDialog.visible"
    :mode="employeeDialog.mode"
    :employee="selected"
    @success="list.load"
  />
  <AccountDialog v-model="accountDialogVisible" :employee="selected" />
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { User } from '@element-plus/icons-vue'
import PageHeader from '@/components/PageHeader.vue'
import DataTable from '@/components/DataTable.vue'
import StatusText from '@/components/StatusText.vue'
import EmployeeFormDialog from './components/EmployeeFormDialog.vue'
import AccountDialog from './components/AccountDialog.vue'
import { usePagedList } from '@/composables/usePagedList'
import { apiGet } from '@/utils/api'
import { formatDate } from '@/utils/format'
import { SHIFT_OPTIONS, EMPLOYEE_STATUS_OPTIONS, optionLabel } from '@/constants/options'
import type { Employee, EmployeeListData } from '@/models/employee'

const list = usePagedList(
  (query) => apiGet<EmployeeListData>('/api/User/userAndEmployeeData', query),
  { errorMessage: '取得員工資料失敗' },
)

const selected = ref<Employee | null>(null)
const employeeDialog = reactive({ visible: false, mode: 'add' as 'add' | 'edit' })
const accountDialogVisible = ref(false)

function openEmployeeDialog(mode: 'add' | 'edit', row: Employee | null = null) {
  selected.value = row
  employeeDialog.mode = mode
  employeeDialog.visible = true
}

function openAccountDialog(row: Employee) {
  selected.value = row
  accountDialogVisible.value = true
}
</script>

<style lang="scss" scoped>
@use '@/assets/styles/tokens' as *;

.gender-male {
  color: $accent;
}
.gender-female {
  color: $danger;
}
</style>
