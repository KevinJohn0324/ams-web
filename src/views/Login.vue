<template>
  <div class="login-page">
    <form class="login-box" @submit.prevent="handleLogin">
      <h1 class="title">&gt; 考勤系統_</h1>

      <label class="field">
        <span>帳號</span>
        <input v-model="username" required autocomplete="username" autofocus />
      </label>
      <label class="field">
        <span>密碼</span>
        <input v-model="password" type="password" required autocomplete="current-password" />
      </label>

      <button type="submit" :disabled="loading">
        {{ loading ? '登入中...' : '登入' }}
      </button>
      <p v-if="errorMsg" class="error">{{ errorMsg }}</p>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { getErrorMessage } from '@/utils/error'

const router = useRouter()
const authStore = useAuthStore()

const username = ref('')
const password = ref('')
const loading = ref(false)
const errorMsg = ref('')

async function handleLogin() {
  errorMsg.value = ''
  loading.value = true
  try {
    await authStore.login(username.value, password.value)
    router.push('/dashboard')
  } catch (err) {
    errorMsg.value = getErrorMessage(err, '登入失敗')
    password.value = ''
  } finally {
    loading.value = false
  }
}
</script>

<style lang="scss" scoped>
@use '@/assets/styles/tokens' as *;

.login-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px;
  background-color: $bg;
}

.login-box {
  width: 100%;
  max-width: 360px;
  padding: 32px 36px;
  border: 1px solid $primary;
  border-radius: 8px;
  box-shadow: glow(rgba($primary, 0.7), 18px);
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.title {
  margin: 0 0 8px;
  text-align: center;
  font-size: 24px;
  color: $primary;
  text-shadow: glow($primary, 6px);
}

.field {
  display: flex;
  align-items: center;
  gap: 12px;

  span {
    width: 44px;
    flex-shrink: 0;
    font-weight: bold;
    text-shadow: glow(rgba($primary, 0.7), 4px);
  }

  input {
    flex: 1;
    min-width: 0;
    padding: 10px 12px;
    background: transparent;
    border: 1px solid $primary;
    border-radius: 4px;
    color: $primary;
    font: 16px $font-mono;
    outline: none;
    transition: box-shadow 0.2s, border-color 0.2s;

    &:focus {
      border-color: $primary-light;
      box-shadow: glow($primary-light, 8px);
    }
  }
}

button {
  margin-top: 4px;
  padding: 12px;
  background: transparent;
  border: 1px solid $primary;
  border-radius: 4px;
  color: $primary;
  font: bold 18px $font-mono;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s, box-shadow 0.2s;

  &:not(:disabled):hover {
    background-color: $primary;
    color: $text-on-primary;
    box-shadow: glow($primary, 12px);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
}

.error {
  margin: 0;
  text-align: center;
  font-weight: bold;
  color: $danger;
  text-shadow: glow(rgba($danger, 0.7), 5px);
}
</style>
