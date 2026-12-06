import { ref } from 'vue'

export const THEME_STORAGE_KEY = 'themePreference'
export const resolvedTheme = ref('light')

const validThemes = ['system', 'light', 'dark']
const colorScheme = window.matchMedia('(prefers-color-scheme: dark)')

export function getThemePreference() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY)
  return validThemes.includes(savedTheme) ? savedTheme : 'system'
}

function applyTheme() {
  const preference = getThemePreference()
  const isDark = preference === 'dark' || (preference === 'system' && colorScheme.matches)

  resolvedTheme.value = isDark ? 'dark' : 'light'
  document.documentElement.dataset.theme = resolvedTheme.value
}

export function setThemePreference(preference) {
  if (!validThemes.includes(preference)) return

  localStorage.setItem(THEME_STORAGE_KEY, preference)
  applyTheme()
}

export function initializeTheme() {
  applyTheme()
  colorScheme.addEventListener('change', applyTheme)
  window.addEventListener('storage', (event) => {
    if (event.key === THEME_STORAGE_KEY) applyTheme()
  })
}
