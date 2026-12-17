<!-- 假單簽核進度（橫向時間線） -->
<template>
  <div class="timeline">
    <template v-for="(item, index) in items" :key="index">
      <div class="step" :class="`step--${leaveStatusTone(item.status)}`">
        <span class="dot" />
        <span class="label">
          {{ item.status }}
          <small v-if="item.period && leaveStatusTone(item.status) !== 'warning'">({{ item.period }})</small>
        </span>
      </div>
      <div v-if="index < items.length - 1" class="line" />
    </template>
    <span v-if="!items.length" class="empty">尚無簽核紀錄</span>
  </div>
</template>

<script setup lang="ts">
import type { LeaveTimelineItem } from '@/models/leave'
import { leaveStatusTone } from '@/constants/options'

defineProps<{ items: LeaveTimelineItem[] }>()
</script>

<style lang="scss" scoped>
@use '@/assets/styles/tokens' as *;

.timeline {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 0;
  padding: 12px 24px;
}

.step {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  white-space: nowrap;
  --c: #{$disabled};
  color: var(--c);

  &--success { --c: #{$primary}; }
  &--warning { --c: #{$warning}; }
  &--danger { --c: #{$danger}; }
  &--muted { --c: #{$muted}; }
  &--info { --c: #{$accent}; }
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: var(--c);
  box-shadow: 0 0 6px var(--c);
}

.line {
  flex: 1;
  min-width: 30px;
  height: 2px;
  margin: 0 10px;
  background-color: $border;
}

.empty {
  color: $muted;
  font-size: 12px;
}
</style>
