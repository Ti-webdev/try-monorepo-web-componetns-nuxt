// User Store - Setup Store подход
import { defineStore, acceptHMRUpdate } from 'pinia'
import { ref, computed } from 'vue'
import type { 
  User,
  UserProfile,
  UserPreferences,
  UpdateUserRequest,
  ChangePasswordRequest
} from '../types'
import { userDataStorage } from '../utils/storage'


export const useUserStore = defineStore('user', () => {
  // Состояние
  const users = ref<User[]>([])
  const currentUser = ref<UserProfile | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  // Геттеры
  const isProfileLoaded = computed(() => !!currentUser.value)
  
  const userDisplayName = computed(() => {
    if (!currentUser.value) return 'Гость'
    return currentUser.value.name
  })

  const userAvatar = computed(() => {
    return currentUser.value?.avatar || '/default-avatar.png'
  })

  const userRole = computed(() => {
    return currentUser.value?.role || 'guest'
  })

  const isAdmin = computed(() => {
    return currentUser.value?.role === 'admin'
  })

  const isModerator = computed(() => {
    return currentUser.value?.role === 'moderator' || currentUser.value?.role === 'admin'
  })

  const userPreferences = computed(() => {
    return currentUser.value?.preferences || {
      theme: 'light',
      language: 'ru',
      notifications: {
        email: true,
        push: true,
        sms: false
      }
    }
  })

  const userTheme = computed(() => userPreferences.value.theme)
  const userLanguage = computed(() => userPreferences.value.language)
  const userNotifications = computed(() => userPreferences.value.notifications)

  // Действия
  const initialize = () => {
    try {
      const userData = userDataStorage.getUser()
      const userPrefs = userDataStorage.getUserPreferences()
      
      if (userData) {
        currentUser.value = {
          ...userData,
          preferences: userPrefs || userData.preferences || {
            theme: 'light',
            language: 'ru',
            notifications: {
              email: true,
              push: true,
              sms: false
            }
          }
        }
      }
    } catch (error) {
      console.error('Ошибка при инициализации user store:', error)
      clearUser()
    }
  }

  const loadUsers = async () => {
    isLoading.value = true
    error.value = null

    try {
      // Здесь должен быть реальный API вызов
      // const response = await apiService.get<User[]>('/users')
      
      // Имитация API вызова для демонстрации
      const response = await mockLoadUsers()
      
      if (response.success && response.data) {
        users.value = response.data
      } else {
        error.value = response.error || 'Ошибка загрузки пользователей'
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Неизвестная ошибка'
    } finally {
      isLoading.value = false
    }
  }

  const loadUserProfile = async (userId: string) => {
    isLoading.value = true
    error.value = null

    try {
      // Здесь должен быть реальный API вызов
      // const response = await apiService.get<UserProfile>(`/users/${userId}/profile`)
      
      // Имитация API вызова для демонстрации
      const response = await mockLoadUserProfile(userId)
      
      if (response.success && response.data) {
        currentUser.value = response.data
        userDataStorage.setUser(response.data)
        userDataStorage.setUserPreferences(response.data.preferences)
      } else {
        error.value = response.error || 'Ошибка загрузки профиля пользователя'
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Неизвестная ошибка'
    } finally {
      isLoading.value = false
    }
  }

  const updateUserProfile = async (updates: UpdateUserRequest) => {
    if (!currentUser.value) {
      error.value = 'Пользователь не авторизован'
      return { success: false, error: error.value }
    }

    isLoading.value = true
    error.value = null

    try {
      // Здесь должен быть реальный API вызов
      // const response = await apiService.put<UserProfile>(`/users/${currentUser.value.id}/profile`, updates)
      
      // Имитация API вызова для демонстрации
      const response = await mockUpdateUserProfile(currentUser.value.id, updates)
      
      if (response.success && response.data) {
        currentUser.value = { ...currentUser.value, ...response.data }
        userDataStorage.setUser(currentUser.value)
        return { success: true }
      } else {
        error.value = response.error || 'Ошибка обновления профиля'
        return { success: false, error: error.value }
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Неизвестная ошибка'
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  const changePassword = async (request: ChangePasswordRequest) => {
    if (!currentUser.value) {
      error.value = 'Пользователь не авторизован'
      return { success: false, error: error.value }
    }

    isLoading.value = true
    error.value = null

    try {
      // Здесь должен быть реальный API вызов
      // const response = await apiService.post(`/users/${currentUser.value.id}/change-password`, request)
      
      // Имитация API вызова для демонстрации
      const response = await mockChangePassword(currentUser.value.id, request)
      
      if (response.success) {
        return { success: true }
      } else {
        error.value = response.error || 'Ошибка смены пароля'
        return { success: false, error: error.value }
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Неизвестная ошибка'
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  const updatePreferences = async (preferences: Partial<UserPreferences>) => {
    if (!currentUser.value) {
      error.value = 'Пользователь не авторизован'
      return { success: false, error: error.value }
    }

    try {
      const updatedPreferences = { ...currentUser.value.preferences, ...preferences }
      
      // Обновить локально
      currentUser.value.preferences = updatedPreferences
      userDataStorage.setUserPreferences(updatedPreferences)
      
      // Здесь должен быть реальный API вызов для сохранения на сервере
      // await apiService.put(`/users/${currentUser.value.id}/preferences`, updatedPreferences)
      
      return { success: true }
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Неизвестная ошибка'
      return { success: false, error: error.value }
    }
  }

  const clearUser = () => {
    currentUser.value = null
    users.value = []
    error.value = null
    userDataStorage.clearUser()
  }

  const clearError = () => {
    error.value = null
  }

  // Имитация API вызовов для демонстрации
  const mockLoadUsers = async (): Promise<{ success: boolean; data?: User[]; error?: string }> => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const mockUsers: User[] = [
      {
        id: '1',
        email: 'admin@example.com',
        name: 'Администратор',
        role: 'admin',
        isActive: true,
        createdAt: new Date('2024-01-01').toISOString(),
        updatedAt: new Date('2024-01-01').toISOString()
      },
      {
        id: '2',
        email: 'user@example.com',
        name: 'Пользователь',
        role: 'user',
        isActive: true,
        createdAt: new Date('2024-01-02').toISOString(),
        updatedAt: new Date('2024-01-02').toISOString()
      },
      {
        id: '3',
        email: 'moderator@example.com',
        name: 'Модератор',
        role: 'moderator',
        isActive: true,
        createdAt: new Date('2024-01-03').toISOString(),
        updatedAt: new Date('2024-01-03').toISOString()
      }
    ]
    
    return {
      success: true,
      data: mockUsers
    }
  }

  const mockLoadUserProfile = async (userId: string): Promise<{ success: boolean; data?: UserProfile; error?: string }> => {
    await new Promise(resolve => setTimeout(resolve, 800))
    
    const mockProfile: UserProfile = {
      id: userId,
      email: 'user@example.com',
      name: 'Тестовый Пользователь',
      role: 'user',
      isActive: true,
      createdAt: new Date('2024-01-01').toISOString(),
      updatedAt: new Date('2024-01-01').toISOString(),
      phone: '+7 (999) 123-45-67',
      bio: 'Это тестовый пользователь для демонстрации',
      preferences: {
        theme: 'light',
        language: 'ru',
        notifications: {
          email: true,
          push: true,
          sms: false
        }
      }
    }
    
    return {
      success: true,
      data: mockProfile
    }
  }

  const mockUpdateUserProfile = async (_userId: string, updates: UpdateUserRequest): Promise<{ success: boolean; data?: Partial<UserProfile>; error?: string }> => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Преобразуем updates в Partial<UserProfile>
    const profileUpdates: Partial<UserProfile> = {
      ...updates,
      preferences: updates.preferences ? {
        theme: updates.preferences.theme || 'light',
        language: updates.preferences.language || 'ru',
        notifications: updates.preferences.notifications || {
          email: true,
          push: true,
          sms: false
        }
      } : undefined
    }
    
    return {
      success: true,
      data: profileUpdates
    }
  }

  const mockChangePassword = async (_userId: string, request: ChangePasswordRequest): Promise<{ success: boolean; error?: string }> => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    if (request.currentPassword === 'wrongpassword') {
      return {
        success: false,
        error: 'Неверный текущий пароль'
      }
    }
    
    return {
      success: true
    }
  }

  return {
    // Состояние
    users,
    currentUser,
    isLoading,
    error,
    
    // Геттеры
    isProfileLoaded,
    userDisplayName,
    userAvatar,
    userRole,
    isAdmin,
    isModerator,
    userPreferences,
    userTheme,
    userLanguage,
    userNotifications,
    
    // Действия
    initialize,
    loadUsers,
    loadUserProfile,
    updateUserProfile,
    changePassword,
    updatePreferences,
    clearUser,
    clearError
  }
})

// HMR поддержка
if (typeof import.meta !== 'undefined' && import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useUserStore, import.meta.hot))
}
