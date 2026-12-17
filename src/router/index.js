import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import Login from '@/views/Login.vue'
import AppLayout from '@/layouts/AppLayout.vue'

const routes = [
  { path: '/login', component: Login, meta: { title: '登入' } },
  {
    // 需要登入的頁面都放在 AppLayout 底下，共用側邊欄與頂部列
    path: '/',
    component: AppLayout,
    meta: { requiresAuth: true },
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '首頁' },
      },
      {
        path: 'employees',
        component: () => import('@/views/employees/EmployeeListView.vue'),
        meta: { title: '員工資料' },
      },
      {
        path: 'leave/myLeave',
        component: () => import('@/views/leaves/MyLeaveRecords.vue'),
        meta: { title: '個人假單紀錄' },
      },
      {
        path: 'leave/ApprovalLeave',
        component: () => import('@/views/leaves/ApprovalLeaves.vue'),
        meta: { title: '假單審核' },
      },
    ],
  },
  // 找不到的網址導回首頁
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to) => {
  const authStore = useAuthStore()
  const requiresAuth = to.matched.some((r) => r.meta.requiresAuth)

  if (requiresAuth && !authStore.token) return '/login'
  if (to.path === '/login' && authStore.token) return '/dashboard'
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} | 考勤系統` : '考勤系統'
})

export default router
