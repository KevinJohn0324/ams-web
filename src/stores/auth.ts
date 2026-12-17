import { defineStore } from 'pinia'
import { apiPost } from '@/utils/api'
import { getErrorMessage } from '@/utils/error'
import type { LoginData } from '@/models/login-data'

const TOKEN_KEY = 'token'
const USER_KEY = 'user'

function loadUser(): LoginData | null {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY) || 'null')
  } catch {
    return null
  }
}

export const useAuthStore = defineStore('auth', {
  // 建立時直接從 localStorage 還原，重新整理頁面也能保持登入
  state: () => ({
    user: loadUser(),
    token: localStorage.getItem(TOKEN_KEY) || '',
  }),

  actions: {
    async login(username: string, password: string) {
      try {
        const loginData = await apiPost<LoginData>('/api/Auth/login', { username, password })
        this.token = loginData.token
        this.user = loginData
        localStorage.setItem(TOKEN_KEY, this.token)
        localStorage.setItem(USER_KEY, JSON.stringify(this.user))
      } catch (err) {
        throw new Error(getErrorMessage(err, '登入失敗'))
      }
    },

    logout() {
      this.user = null
      this.token = ''
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USER_KEY)
    },
  },
})
