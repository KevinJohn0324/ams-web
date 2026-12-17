<!-- 打卡月曆：依年月畫出整個月，並顯示每天的上下班時間 -->
<template>
  <div class="calendar">
    <div
      v-for="(name, i) in DAY_NAMES"
      :key="name"
      class="day-name"
      :class="{ weekend: i === 0 || i === 6 }"
    >
      {{ name }}
    </div>

    <div v-for="n in firstWeekday" :key="'blank' + n" class="blank" />

    <div
      v-for="cell in cells"
      :key="cell.day"
      class="cell"
      :class="{ today: cell.isToday, weekend: cell.isWeekend }"
    >
      <span class="date">{{ cell.day }}</span>
      <div v-if="cell.log" class="log">
        <div>上班 {{ formatTime(cell.log.checkInTime) }}</div>
        <div>下班 {{ formatTime(cell.log.checkOutTime) }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { PunchLog } from '@/models/index'
import { formatTime } from '@/utils/format'

const props = defineProps<{
  year: number
  month: number // 1 ~ 12
  logs: PunchLog[]
}>()

const DAY_NAMES = ['日', '一', '二', '三', '四', '五', '六']

// 該月 1 號是星期幾，前面要補幾個空格
const firstWeekday = computed(() => new Date(props.year, props.month - 1, 1).getDay())

// 依日期整理打卡資料，方便查詢
const logByDay = computed(() => {
  const map = new Map<number, PunchLog>()
  for (const log of props.logs) {
    const d = new Date(log.workDate)
    if (d.getFullYear() === props.year && d.getMonth() + 1 === props.month) {
      map.set(d.getDate(), log)
    }
  }
  return map
})

const cells = computed(() => {
  const today = new Date()
  const days = new Date(props.year, props.month, 0).getDate()
  return Array.from({ length: days }, (_, i) => {
    const day = i + 1
    const weekday = new Date(props.year, props.month - 1, day).getDay()
    return {
      day,
      log: logByDay.value.get(day),
      isWeekend: weekday === 0 || weekday === 6,
      isToday:
        day === today.getDate() &&
        props.month === today.getMonth() + 1 &&
        props.year === today.getFullYear(),
    }
  })
})
</script>

<style lang="scss" scoped>
@use '@/assets/styles/tokens' as *;

.calendar {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 6px;
}

.day-name {
  text-align: center;
  font-weight: bold;
  line-height: 32px;
  border-bottom: 1px solid $border;

  &.weekend {
    color: $danger-strong;
  }
}

.blank,
.cell {
  min-height: 84px;
}

.cell {
  position: relative;
  display: flex;
  align-items: center;
  padding: 22px 8px 6px;
  border: 1px solid $border;
  color: $primary;
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: glow($primary, 6px);
  }

  &.weekend {
    border-color: $danger-strong;
    .date {
      color: $danger-strong;
    }
  }

  // 今天：實心綠底黑字（優先於週末樣式）
  &.today {
    background-color: $primary;
    border-color: $primary;
    color: $text-on-primary;
    box-shadow: glow($primary, 10px);

    .date,
    .log {
      color: $text-on-primary;
      text-shadow: none;
      font-weight: bold;
    }
  }
}

.date {
  position: absolute;
  top: 4px;
  right: 8px;
  font-size: 13px;
  font-weight: bold;
}

.log {
  font-size: 12px;
  line-height: 1.6;
  letter-spacing: 0.03em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-shadow: glow($primary, 3px);
}
</style>
