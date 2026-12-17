import { ref, onMounted, onBeforeUnmount } from 'vue'

/** 每秒更新的目前時間（HH:mm:ss），元件卸載時自動停止計時 */
export function useClock() {
  const now = ref('')
  let timer: number | undefined

  const tick = () => {
    now.value = new Date().toLocaleTimeString('zh-TW', { hour12: false })
  }

  onMounted(() => {
    tick()
    timer = window.setInterval(tick, 1000)
  })

  onBeforeUnmount(() => window.clearInterval(timer))

  return now
}
