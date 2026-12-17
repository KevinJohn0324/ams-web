<!--
  頁面標題列：左邊標題，右邊放按鈕
  <PageHeader title="員工資料清單">
    <template #actions><el-button>新增</el-button></template>
  </PageHeader>
-->
<template>
  <div class="page-header">
    <h2 class="title">{{ title }}</h2>
    <div v-if="$slots.actions" class="actions">
      <slot name="actions" />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<style lang="scss" scoped>
@use '@/assets/styles/tokens' as *;

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px dashed $border;
}

.title {
  margin: 0;
  font-size: 20px;
  color: $primary;
  text-shadow: glow($primary, 5px);
}

.actions {
  display: flex;
  align-items: center;
  gap: 12px;

  // Element Plus 預設會在相鄰按鈕之間加 margin-left，跟 gap 疊加後間距會不一致，這裡統一只用 gap
  :deep(.el-button + .el-button) {
    margin-left: 0;
  }

  :deep(.el-button) {
    min-width: 96px;
  }
}
</style>
