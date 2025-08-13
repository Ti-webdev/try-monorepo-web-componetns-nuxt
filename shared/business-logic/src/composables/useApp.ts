// Composable для работы с настройками приложения
import { computed } from 'vue'
import { useAppStore } from '../stores'
import type { Theme, Language } from '../types'

export function useApp() {
  const appStore = useAppStore()

  // Состояние
  const theme = computed(() => appStore.theme)
  const language = computed(() => appStore.language)
  const sidebarCollapsed = computed(() => appStore.sidebarCollapsed)
  const notifications = computed(() => appStore.notifications)
  const isLoading = computed(() => appStore.isLoading)

  // Геттеры
  const isDarkTheme = computed(() => appStore.isDarkTheme)
  const isLightTheme = computed(() => appStore.isLightTheme)
  const isSystemTheme = computed(() => appStore.isSystemTheme)
  const isRussian = computed(() => appStore.isRussian)
  const isEnglish = computed(() => appStore.isEnglish)
  const sidebarWidth = computed(() => appStore.sidebarWidth)
  const activeNotifications = computed(() => appStore.activeNotifications)

  // Действия
  const initialize = () => {
    appStore.initialize()
  }

  const setTheme = (newTheme: Theme) => {
    appStore.setTheme(newTheme)
  }

  const toggleTheme = () => {
    appStore.toggleTheme()
  }

  const setLanguage = (newLanguage: Language) => {
    appStore.setLanguage(newLanguage)
  }

  const toggleSidebar = () => {
    appStore.toggleSidebar()
  }

  const setSidebarCollapsed = (collapsed: boolean) => {
    appStore.setSidebarCollapsed(collapsed)
  }

  const addNotification = (message: string, type: 'success' | 'error' | 'warning' | 'info' = 'info', duration: number = 5000) => {
    appStore.addNotification({
      type,
      title: type.charAt(0).toUpperCase() + type.slice(1),
      message,
      duration
    })
  }

  const removeNotification = (id: string) => {
    appStore.removeNotification(id)
  }

  const clearNotifications = () => {
    appStore.clearNotifications()
  }

  const setLoading = (loading: boolean) => {
    appStore.setLoading(loading)
  }

  const reset = () => {
    appStore.reset()
  }

  const setupSystemThemeListener = () => {
    return appStore.setupSystemThemeListener()
  }

  return {
    // Состояние
    theme,
    language,
    sidebarCollapsed,
    notifications,
    isLoading,
    
    // Геттеры
    isDarkTheme,
    isLightTheme,
    isSystemTheme,
    isRussian,
    isEnglish,
    sidebarWidth,
    activeNotifications,
    
    // Действия
    initialize,
    setTheme,
    toggleTheme,
    setLanguage,
    toggleSidebar,
    setSidebarCollapsed,
    addNotification,
    removeNotification,
    clearNotifications,
    setLoading,
    reset,
    setupSystemThemeListener
  }
}
