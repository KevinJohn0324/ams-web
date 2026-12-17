<template>
  <el-container class="app-layout">
    <!-- 側邊欄 -->
    <el-aside width="220px" class="app-aside">
      <div class="brand">&gt; 考勤系統_</div>
      <el-menu :default-active="route.path" router class="app-menu">
        <template v-for="item in menu" :key="item.title">
          <el-sub-menu v-if="item.children" :index="item.title">
            <template #title>{{ item.title }}</template>
            <el-menu-item
              v-for="child in item.children"
              :key="child.path"
              :index="child.path"
              :disabled="child.disabled"
            >
              {{ child.title }}
            </el-menu-item>
          </el-sub-menu>
          <el-menu-item v-else :index="item.path" :disabled="item.disabled">
            {{ item.title }}
          </el-menu-item>
        </template>
      </el-menu>
    </el-aside>

    <el-container class="app-body">
      <!-- 頂部列 -->
      <el-header class="app-header">
        <span class="clock">{{ now }}</span>
        <div class="user">
          <span>{{ username }}</span>
          <el-button type="warning" size="small" @click="logout">登出</el-button>
        </div>
      </el-header>

      <!-- 主內容：子路由頁面顯示在這裡 -->
      <el-main class="app-main">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useClock } from '@/composables/useClock'
import { menu } from './menu'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const now = useClock()

const username = computed(() => authStore.user?.username || '使用者')

function logout() {
  authStore.logout()
  router.push('/login')
}
</script>

<style lang="scss" scoped>
@use '@/assets/styles/tokens' as *;

.app-layout {
  height: 100vh;
}

.app-aside {
  background-color: $bg;
  border-right: 1px solid $border;
  overflow-x: hidden;
}

.brand {
  height: 60px;
  line-height: 60px;
  text-align: center;
  font-size: 20px;
  font-weight: bold;
  color: $primary;
  text-shadow: glow($primary, 6px);
  border-bottom: 1px solid $border;
}

.app-menu {
  --el-menu-bg-color: #{$bg};
  --el-menu-text-color: #{$primary};
  --el-menu-active-color: #{$text-on-primary};
  --el-menu-hover-bg-color: #{$primary-dim};
  --el-menu-hover-text-color: #{$primary};
  --el-menu-item-font-size: 15px;
  border-right: none;

  :deep(.el-menu-item.is-active) {
    background-color: $primary;
    font-weight: bold;
  }

  :deep(.el-sub-menu.is-active > .el-sub-menu__title) {
    color: $primary;
    font-weight: bold;
  }
}

.app-body {
  min-width: 0; // 讓內容區可以縮小，表格才不會把版面撐破
}

.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: $bg;
  border-bottom: 1px solid $border;
  padding: 0 20px;
  font-weight: bold;
}

.clock {
  font-size: 18px;
  letter-spacing: 0.1em;
  text-shadow: glow($primary, 4px);
}

.user {
  display: flex;
  align-items: center;
  gap: 15px;
}

.app-main {
  background-color: $surface;
  padding: 24px;
}
</style>
