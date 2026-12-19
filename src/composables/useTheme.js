import { ref, watch } from 'vue'

const savedTheme = typeof window !== 'undefined' ? localStorage.getItem('ros-theme') : null
const theme = ref(savedTheme === 'dark' ? 'dark' : 'light')

if (typeof document !== 'undefined') document.documentElement.dataset.theme = theme.value

watch(theme, (value) => {
  if (typeof document !== 'undefined') document.documentElement.dataset.theme = value
  if (typeof localStorage !== 'undefined') localStorage.setItem('ros-theme', value)
})

export function useTheme() {
  const toggleTheme = () => { theme.value = theme.value === 'light' ? 'dark' : 'light' }
  return { theme, toggleTheme }
}
