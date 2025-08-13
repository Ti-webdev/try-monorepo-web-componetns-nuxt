// Composable для работы с аутентификацией
import { computed } from 'vue'
import { useAuthStore } from '../stores'
import type { LoginCredentials, RegisterCredentials } from '../types'

export function useAuth() {
  const authStore = useAuthStore()

  // Состояние
  const user = computed(() => authStore.user)
  const token = computed(() => authStore.token)
  const isAuthenticated = computed(() => authStore.isAuthenticated)
  const isLoading = computed(() => authStore.isLoading)
  const error = computed(() => authStore.error)

  // Геттеры
  const isLoggedIn = computed(() => authStore.isLoggedIn)
  const userRole = computed(() => authStore.userRole)
  const isAdmin = computed(() => authStore.isAdmin)
  const isModerator = computed(() => authStore.isModerator)
  const userName = computed(() => authStore.userName)
  const userEmail = computed(() => authStore.userEmail)

  // Действия
  const login = async (credentials: LoginCredentials) => {
    return await authStore.login(credentials)
  }

  const register = async (credentials: RegisterCredentials) => {
    return await authStore.register(credentials)
  }

  const logout = () => {
    authStore.logout()
  }

  const refreshToken = async () => {
    return await authStore.refreshTokenAction()
  }

  const forgotPassword = async (email: string) => {
    return await authStore.forgotPassword({ email })
  }

  const resetPassword = async (token: string, newPassword: string, confirmPassword: string) => {
    return await authStore.resetPassword({ token, newPassword, confirmPassword })
  }

  const verifyEmail = async (token: string) => {
    return await authStore.verifyEmail({ token })
  }

  const clearError = () => {
    authStore.clearError()
  }

  const initialize = () => {
    authStore.initialize()
  }

  return {
    // Состояние
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    
    // Геттеры
    isLoggedIn,
    userRole,
    isAdmin,
    isModerator,
    userName,
    userEmail,
    
    // Действия
    login,
    register,
    logout,
    refreshToken,
    forgotPassword,
    resetPassword,
    verifyEmail,
    clearError,
    initialize
  }
}
