// 側邊選單設定：要新增頁面時，在這裡加一筆並在 router 加上對應路由即可

export interface MenuItem {
  title: string
  path?: string
  disabled?: boolean
  children?: MenuItem[]
}

export const menu: MenuItem[] = [
  { title: '首頁', path: '/dashboard' },
  { title: '員工資料', path: '/employees' },
  {
    title: '假單管理',
    children: [
      { title: '個人假單紀錄', path: '/leave/myLeave' },
      { title: '假單審核', path: '/leave/ApprovalLeave' },
      { title: '假單種類管理（開發中）', path: '/leave/types', disabled: true },
    ],
  },
]
