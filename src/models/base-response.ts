// API 統一回傳格式
export interface BaseResponse<T> {
  code: number
  message: string
  data: T
}

// 分頁資料共用格式
export interface PagedResult<T> {
  items: T[]
  totalCount: number
  page: number
  pageSize: number
}
