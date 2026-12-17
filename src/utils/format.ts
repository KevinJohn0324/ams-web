const pad = (n: number) => String(n).padStart(2, '0')

function toDate(value?: string | null): Date | null {
  if (!value) return null
  const d = new Date(value)
  return isNaN(d.getTime()) ? null : d
}

/** 2025-01-31 */
export function formatDate(value?: string | null, empty = ''): string {
  const d = toDate(value)
  if (!d) return empty
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

/** 2025-01-31 09:30 */
export function formatDateTime(value?: string | null, empty = ''): string {
  const d = toDate(value)
  if (!d) return empty
  return `${formatDate(value)} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

/** 09:30:05 */
export function formatTime(value?: string | null, empty = '--:--:--'): string {
  const d = toDate(value)
  if (!d) return empty
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
}

/** 2025-01-31 09:30 ~ 2025-01-31 18:00 */
export function formatRange(start?: string | null, end?: string | null): string {
  return `${formatDateTime(start, '--')} ~ ${formatDateTime(end, '--')}`
}

/** 'YYYY-MM-DD HH:mm:ss' → 'YYYY-MM-DDTHH:mm:ss'（後端需要的格式）*/
export function toIsoLocal(value: string): string {
  return value.replace(' ', 'T')
}
