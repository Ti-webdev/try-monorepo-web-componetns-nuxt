// App Store - для управления состоянием приложения
import { defineStore, acceptHMRUpdate } from 'pinia'
import { ref, computed } from 'vue'
import type { Theme, Language } from '../types'
import { settingsStorage } from '../utils/storage'

export const useAppStore = defineStore('app', () => {
  // Состояние
  const theme = ref<Theme>('light')
  const language = ref<Language>('ru')
  const sidebarCollapsed = ref(false)
  const notifications = ref<Array<{
    id: string
    type: 'success' | 'error' | 'warning' | 'info'
    title: string
    message: string
    duration?: number
    timestamp: Date
  }>>([])
  const isLoading = ref(false)

  // Геттеры
  const isDarkTheme = computed(() => theme.value === 'dark')
  const isLightTheme = computed(() => theme.value === 'light')
  const isSystemTheme = computed(() => theme.value === 'system')
  
  const isRussian = computed(() => language.value === 'ru')
  const isEnglish = computed(() => language.value === 'en')
  
  const sidebarWidth = computed(() => sidebarCollapsed.value ? '64px' : '250px')
  
  const activeNotifications = computed(() => 
    notifications.value.filter(n => 
      Date.now() - n.timestamp.getTime() < (n.duration || 5000)
    )
  )

  // Действия
  const initialize = () => {
    try {
      const savedTheme = settingsStorage().get<Theme>('theme', 'light')
      const savedLanguage = settingsStorage().get<Language>('language', 'ru')
      const savedSidebarState = settingsStorage().get<boolean>('sidebarCollapsed', false)
      
      theme.value = savedTheme || 'light'
      language.value = savedLanguage || 'ru'
      sidebarCollapsed.value = savedSidebarState || false
      
      // Применить тему
      applyTheme(savedTheme || 'light')
    } catch (error) {
      console.error('Ошибка при инициализации app store:', error)
    }
  }

  const setTheme = (newTheme: Theme) => {
    theme.value = newTheme
    settingsStorage().set('theme', newTheme)
    applyTheme(newTheme)
  }

  const toggleTheme = () => {
    const newTheme = theme.value === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
  }

  const setLanguage = (newLanguage: Language) => {
    language.value = newLanguage
    settingsStorage().set('language', newLanguage)
    // Здесь можно добавить логику для смены языка приложения
  }

  const toggleSidebar = () => {
    sidebarCollapsed.value = !sidebarCollapsed.value
    settingsStorage().set('sidebarCollapsed', sidebarCollapsed.value)
  }

  const setSidebarCollapsed = (collapsed: boolean) => {
    sidebarCollapsed.value = collapsed
    settingsStorage().set('sidebarCollapsed', collapsed)
  }

  const addNotification = (notification: {
    type: 'success' | 'error' | 'warning' | 'info'
    title: string
    message: string
    duration?: number
  }) => {
    const id = `notification-${Date.now()}-${Math.random()}`
    const newNotification = {
      id,
      ...notification,
      timestamp: new Date()
    }
    
    notifications.value.push(newNotification)
    
    // Автоматически удалить уведомление через указанное время
    if (notification.duration) {
      setTimeout(() => {
        removeNotification(id)
      }, notification.duration)
    }
    
    return id
  }

  const removeNotification = (id: string) => {
    const index = notifications.value.findIndex(n => n.id === id)
    if (index > -1) {
      notifications.value.splice(index, 1)
    }
  }

  const clearNotifications = () => {
    notifications.value = []
  }

  const setLoading = (loading: boolean) => {
    isLoading.value = loading
  }

  const reset = () => {
    theme.value = 'light'
    language.value = 'ru'
    sidebarCollapsed.value = false
    notifications.value = []
    isLoading.value = false
    
    settingsStorage().clear()
    applyTheme('light')
  }

  // Применить тему к DOM
  const applyTheme = (newTheme: Theme) => {
    const root = document.documentElement
    
    if (newTheme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
      root.setAttribute('data-theme', systemTheme)
      root.classList.toggle('dark', systemTheme === 'dark')
    } else {
      root.setAttribute('data-theme', newTheme)
      root.classList.toggle('dark', newTheme === 'dark')
    }
  }

  // Слушать изменения системной темы
  const setupSystemThemeListener = () => {
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
      
      const handleChange = (e: MediaQueryListEvent) => {
        if (theme.value === 'system') {
          const systemTheme = e.matches ? 'dark' : 'light'
          const root = document.documentElement
          root.setAttribute('data-theme', systemTheme)
          root.classList.toggle('dark', systemTheme === 'dark')
        }
      }
      
      mediaQuery.addEventListener('change', handleChange)
      
      // Возвращаем функцию для очистки
      return () => mediaQuery.removeEventListener('change', handleChange)
    }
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
})

// HMR поддержка
if (typeof import.meta !== 'undefined' && import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useAppStore, import.meta.hot))
}
