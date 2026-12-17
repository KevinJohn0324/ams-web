import { ref, shallowRef, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import type { PagedResult } from '@/models/base-response'
import { getErrorMessage } from '@/utils/error'

interface PagedQuery {
  page: number
  pageSize: number
}

/**
 * 分頁清單共用邏輯：載入狀態、頁碼、總筆數、換頁
 *
 * 用法：
 *   const list = usePagedList((q) => apiGet<PagedResult<Employee>>('/api/...', q))
 *   <DataTable :data="list.items.value" :loading="list.loading.value" ... />
 */
export function usePagedList<T>(
  fetcher: (query: PagedQuery) => Promise<PagedResult<T>>,
  options: { pageSize?: number; errorMessage?: string; immediate?: boolean } = {},
) {
  const { pageSize = 10, errorMessage = '取得資料失敗', immediate = true } = options

  const items = shallowRef<T[]>([])
  const loading = ref(false)
  const page = ref(1)
  const total = ref(0)

  async function load() {
    loading.value = true
    try {
      const res = await fetcher({ page: page.value, pageSize })
      items.value = res?.items ?? []
      total.value = res?.totalCount ?? 0
    } catch (err) {
      ElMessage.error(getErrorMessage(err, errorMessage))
    } finally {
      loading.value = false
    }
  }

  function changePage(newPage: number) {
    page.value = newPage
    load()
  }

  if (immediate) onMounted(load)

  return { items, loading, page, pageSize, total, load, changePage }
}
