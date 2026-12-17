<!--
  狀態文字（發光的彩色文字）
  <StatusText tone="success">在職</StatusText>
  tone：success 綠 / warning 黃 / danger 紅 / muted 灰 / info 青
-->
<template>
  <span class="status" :class="`status--${tone}`"><slot /></span>
</template>

<script setup lang="ts">
import type { Tone } from '@/constants/options'

withDefaults(defineProps<{ tone?: Tone }>(), { tone: 'success' })
</script>

<style lang="scss" scoped>
@use '@/assets/styles/tokens' as *;

.status {
  display: inline-block;
  padding: 1px 10px;
  border: 1px solid currentColor;
  border-radius: 3px;
  font-weight: bold;
  font-size: 13px;
  line-height: 1.6;
  white-space: nowrap;
}

@each $name, $color in (success: $primary, warning: $warning, danger: $danger, muted: $muted, info: $accent) {
  .status--#{$name} {
    color: $color;
    box-shadow: glow(rgba($color, 0.5), 4px);
    text-shadow: glow(rgba($color, 0.6), 3px);
  }
}
</style>
