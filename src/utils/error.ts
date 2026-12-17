/**
 * 從錯誤物件取出要顯示給使用者的訊息
 * 優先順序：後端回傳的 message → Error.message → 預設訊息
 */
export function getErrorMessage(err: unknown, fallback = '發生錯誤'): string {
  const e = err as { response?: { data?: { message?: string } }; message?: string }
  return e?.response?.data?.message || e?.message || fallback
}
