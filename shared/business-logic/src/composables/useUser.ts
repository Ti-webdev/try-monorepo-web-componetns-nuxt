// Composable для работы с пользователями
import { computed } from 'vue'
import { useUserStore } from '../stores'
import type { UpdateUserRequest, ChangePasswordRequest, UserPreferences } from '../types'

export function useUser() {
  const userStore = useUserStore()

  // Состояние
  const users = computed(() => userStore.users)
  const currentUser = computed(() => userStore.currentUser)
  const isLoading = computed(() => userStore.isLoading)
  const error = computed(() => userStore.error)

  // Геттеры
  const isProfileLoaded = computed(() => userStore.isProfileLoaded)
  const userDisplayName = computed(() => userStore.userDisplayName)
  const userAvatar = computed(() => userStore.userAvatar)
  const userRole = computed(() => userStore.userRole)
  const isAdmin = computed(() => userStore.isAdmin)
  const isModerator = computed(() => userStore.isModerator)
  const userPreferences = computed(() => userStore.userPreferences)
  const userTheme = computed(() => userStore.userTheme)
  const userLanguage = computed(() => userStore.userLanguage)
  const userNotifications = computed(() => userStore.userNotifications)

  // Действия
  const initialize = () => {
    userStore.initialize()
  }

  const loadUsers = async () => {
    return await userStore.loadUsers()
  }

  const loadUserProfile = async (userId: string) => {
    return await userStore.loadUserProfile(userId)
  }

  const updateUserProfile = async (updates: UpdateUserRequest) => {
    return await userStore.updateUserProfile(updates)
  }

  const changePassword = async (request: ChangePasswordRequest) => {
    return await userStore.changePassword(request)
  }

  const updatePreferences = async (preferences: Partial<UserPreferences>) => {
    return await userStore.updatePreferences(preferences)
  }

  const clearUser = () => {
    userStore.clearUser()
  }

  const clearError = () => {
    userStore.clearError()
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
}
