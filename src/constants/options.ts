// 下拉選單選項與狀態顯示的對照表
// 新增 / 修改表單和表格顯示共用同一份，避免各處寫死不一致

export type Tone = 'success' | 'warning' | 'danger' | 'muted' | 'info'

export interface Option<T = number | string> {
  label: string
  value: T
}

export const GENDER_OPTIONS: Option<number>[] = [
  { label: '男', value: 0 },
  { label: '女', value: 1 },
]

export const SHIFT_OPTIONS: Option<number>[] = [
  { label: '日班', value: 0 },
  { label: '晚班', value: 1 },
]

export const EMPLOYEE_STATUS_OPTIONS: Option<'Y' | 'N'>[] = [
  { label: '在職', value: 'Y' },
  { label: '離職', value: 'N' },
]

export const ROLE_OPTIONS: Option<number>[] = [
  { label: '員工', value: 3 },
  { label: '人資', value: 4 },
  { label: '管理者', value: 2 },
  { label: '最高權限', value: 1 },
]

export const LEAVE_TYPE_OPTIONS: Option<string>[] = [
  { label: '事假', value: 'personal' },
  { label: '病假', value: 'sick' },
  { label: '特休', value: 'annual' },
]

/** 依值找出選項文字 */
export function optionLabel<T>(options: Option<T>[], value: T, fallback = '--'): string {
  return options.find((o) => o.value === value)?.label ?? fallback
}

/** 假單狀態文字 → 顏色 */
export function leaveStatusTone(status: string): Tone {
  if (status.includes('審核中') || status.includes('審查中')) return 'warning'
  if (['通過', '同意', '完成', '送出'].some((s) => status.includes(s))) return 'success'
  if (status.includes('退回') || status.includes('駁回')) return 'danger'
  return 'muted' // 取消、尚未輪到的簽核關卡
}
