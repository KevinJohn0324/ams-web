<!--
  共用表格：統一樣式、載入中遮罩、分頁
  <DataTable :data="items" :loading="loading" :total="total" :page="page" :page-size="10"
             @page-change="changePage">
    <el-table-column prop="name" label="姓名" />
  </DataTable>
  其餘 el-table 的屬性（例如 row-key）會直接傳給 el-table
-->
<template>
  <div class="data-table">
    <el-table
      v-loading="loading"
      element-loading-text="載入中..."
      :data="data"
      border
      empty-text="查無資料"
      scrollbar-always-on
      v-bind="$attrs"
    >
      <slot />
    </el-table>

    <div v-if="total > pageSize" class="pagination">
      <el-pagination
        background
        layout="total, prev, pager, next"
        :current-page="page"
        :page-size="pageSize"
        :total="total"
        @current-change="(p: number) => emit('page-change', p)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
defineOptions({ inheritAttrs: false })

withDefaults(
  defineProps<{
    data: unknown[]
    loading?: boolean
    total?: number
    page?: number
    pageSize?: number
  }>(),
  { loading: false, total: 0, page: 1, pageSize: 10 },
)

const emit = defineEmits<{ 'page-change': [page: number] }>()
</script>

<style lang="scss" scoped>
.data-table {
  width: 100%;

  // 所有欄位置中，不用每個欄位都寫 align="center"
  :deep(.el-table .cell) {
    text-align: center;
  }
}

.pagination {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
}
</style>
