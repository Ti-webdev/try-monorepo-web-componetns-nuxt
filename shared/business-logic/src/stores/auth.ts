// Auth Store - Option Store подход
import { defineStore, acceptHMRUpdate } from 'pinia'
import type { 
  AuthState, 
  LoginCredentials, 
  RegisterCredentials, 
  AuthResponse,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  VerifyEmailRequest
} from '../types'
import { tokenStorage, userDataStorage } from '../utils/storage'


export const useAuthStore = defineStore('auth', {
  // Состояние
  state: (): AuthState => ({
    user: null,
    token: null,
    refreshToken: null,
    isAuthenticated: false,
    isLoading: false,
    error: null
  }),

  // Геттеры
  getters: {
    // Проверка аутентификации
    isLoggedIn: (state): boolean => {
      return state.isAuthenticated && !!state.token && !!state.user
    },

    // Получить роль пользователя
    userRole: (state): string => {
      return state.user?.role || 'guest'
    },

    // Проверка на админа
    isAdmin: (state): boolean => {
      return state.user?.role === 'admin'
    },

    // Проверка на модератора
    isModerator: (state): boolean => {
      return state.user?.role === 'moderator' || state.user?.role === 'admin'
    },

    // Получить имя пользователя
    userName: (state): string => {
      return state.user?.name || 'Гость'
    },

    // Получить email пользователя
    userEmail: (state): string => {
      return state.user?.email || ''
    }
  },

  // Действия
  actions: {
    // Инициализация store из localStorage
    initialize() {
      try {
        const token = tokenStorage.getToken()
        const refreshToken = tokenStorage.getRefreshToken()
        const user = userDataStorage.getUser()

        if (token && user) {
          this.token = token
          this.refreshToken = refreshToken || null
          this.user = user
          this.isAuthenticated = true
        }
      } catch (error) {
        console.error('Ошибка при инициализации auth store:', error)
        this.logout()
      }
    },

    // Вход в систему
    async login(credentials: LoginCredentials) {
      this.isLoading = true
      this.error = null

      try {
        // Здесь должен быть реальный API вызов
        // const response = await apiService.post<AuthResponse>(API_ENDPOINTS.AUTH.LOGIN, credentials)
        
        // Имитация API вызова для демонстрации
        const response = await this.mockLogin(credentials)
        
        if (response.success && response.data) {
          const { user, token, refreshToken: newRefreshToken } = response.data
          
          // Сохранить в store
          this.user = user
          this.token = token
          this.refreshToken = newRefreshToken
          this.isAuthenticated = true
          
          // Сохранить в localStorage
          tokenStorage.setToken(token)
          tokenStorage.setRefreshToken(newRefreshToken)
          userDataStorage.setUser(user)
          
          return { success: true }
        } else {
          this.error = response.error || 'Ошибка входа в систему'
          return { success: false, error: this.error }
        }
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Неизвестная ошибка'
        return { success: false, error: this.error }
      } finally {
        this.isLoading = false
      }
    },

    // Регистрация
    async register(credentials: RegisterCredentials) {
      this.isLoading = true
      this.error = null

      try {
        // Здесь должен быть реальный API вызов
        // const response = await apiService.post<AuthResponse>(API_ENDPOINTS.AUTH.REGISTER, credentials)
        
        // Имитация API вызова для демонстрации
        const response = await this.mockRegister(credentials)
        
        if (response.success && response.data) {
          const { user, token, refreshToken: newRefreshToken } = response.data
          
          // Сохранить в store
          this.user = user
          this.token = token
          this.refreshToken = newRefreshToken
          this.isAuthenticated = true
          
          // Сохранить в localStorage
          tokenStorage.setToken(token)
          tokenStorage.setRefreshToken(newRefreshToken)
          userDataStorage.setUser(user)
          
          return { success: true }
        } else {
          this.error = response.error || 'Ошибка регистрации'
          return { success: false, error: this.error }
        }
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Неизвестная ошибка'
        return { success: false, error: this.error }
      } finally {
        this.isLoading = false
      }
    },

    // Выход из системы
    logout() {
      // Очистить store
      this.user = null
      this.token = null
      this.refreshToken = null
      this.isAuthenticated = false
      this.error = null
      
      // Очистить localStorage
      tokenStorage.clearAuth()
      userDataStorage.clearUser()
    },

    // Обновление токена
    async refreshTokenAction() {
      if (!this.refreshToken) {
        this.logout()
        return false
      }

      try {
        // Здесь должен быть реальный API вызов
        // const response = await apiService.post<AuthResponse>(API_ENDPOINTS.AUTH.REFRESH, {
        //   refreshToken: this.refreshToken
        // })
        
        // Имитация API вызова для демонстрации
        const response = await this.mockRefreshToken(this.refreshToken)
        
        if (response.success && response.data) {
          const { token, refreshToken: newRefreshToken } = response.data
          
          this.token = token
          ;(this as any).refreshToken = newRefreshToken
          
          tokenStorage.setToken(token)
          tokenStorage.setRefreshToken(newRefreshToken)
          
          return true
        } else {
          this.logout()
          return false
        }
      } catch (error) {
        this.logout()
        return false
      }
    },

    // Запрос на восстановление пароля
    async forgotPassword(request: ForgotPasswordRequest) {
      this.isLoading = true
      this.error = null

      try {
        // Здесь должен быть реальный API вызов
        // const response = await apiService.post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, request)
        
        // Имитация API вызова для демонстрации
        const response = await this.mockForgotPassword(request)
        
        if (response.success) {
          return { success: true }
        } else {
          this.error = response.error || 'Ошибка запроса на восстановление пароля'
          return { success: false, error: this.error }
        }
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Неизвестная ошибка'
        return { success: false, error: this.error }
      } finally {
        this.isLoading = false
      }
    },

    // Сброс пароля
    async resetPassword(request: ResetPasswordRequest) {
      this.isLoading = true
      this.error = null

      try {
        // Здесь должен быть реальный API вызов
        // const response = await apiService.post(API_ENDPOINTS.AUTH.RESET_PASSWORD, request)
        
        // Имитация API вызова для демонстрации
        const response = await this.mockResetPassword(request)
        
        if (response.success) {
          return { success: true }
        } else {
          this.error = response.error || 'Ошибка сброса пароля'
          return { success: false, error: this.error }
        }
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Неизвестная ошибка'
        return { success: false, error: this.error }
      } finally {
        this.isLoading = false
      }
    },

    // Подтверждение email
    async verifyEmail(request: VerifyEmailRequest) {
      this.isLoading = true
      this.error = null

      try {
        // Здесь должен быть реальный API вызов
        // const response = await apiService.post(API_ENDPOINTS.AUTH.VERIFY_EMAIL, request)
        
        // Имитация API вызова для демонстрации
        const response = await this.mockVerifyEmail(request)
        
        if (response.success) {
          return { success: true }
        } else {
          this.error = response.error || 'Ошибка подтверждения email'
          return { success: false, error: this.error }
        }
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Неизвестная ошибка'
        return { success: false, error: this.error }
      } finally {
        this.isLoading = false
      }
    },

    // Очистка ошибки
    clearError() {
      this.error = null
    },

    // Имитация API вызовов для демонстрации
    async mockLogin(credentials: LoginCredentials): Promise<{ success: boolean; data?: AuthResponse; error?: string }> {
      // Имитация задержки сети
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      if (credentials.email === 'admin@example.com' && credentials.password === 'password123') {
        return {
          success: true,
          data: {
            user: {
              id: '1',
              email: credentials.email,
              name: 'Администратор',
              role: 'admin',
              isActive: true,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString()
            },
            token: 'mock-jwt-token',
            refreshToken: 'mock-refresh-token',
            expiresIn: 3600
          }
        }
      }
      
      return {
        success: false,
        error: 'Неверный email или пароль'
      }
    },

    async mockRegister(credentials: RegisterCredentials): Promise<{ success: boolean; data?: AuthResponse; error?: string }> {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      if (credentials.password !== credentials.confirmPassword) {
        return {
          success: false,
          error: 'Пароли не совпадают'
        }
      }
      
      return {
        success: true,
        data: {
          user: {
            id: '2',
            email: credentials.email,
            name: credentials.name,
            role: 'user',
            isActive: true,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          },
          token: 'mock-jwt-token-new',
          refreshToken: 'mock-refresh-token-new',
          expiresIn: 3600
        }
      }
    },

    async mockRefreshToken(refreshToken: string): Promise<{ success: boolean; data?: { token: string; refreshToken: string }; error?: string }> {
      await new Promise(resolve => setTimeout(resolve, 500))
      
      if (refreshToken === 'mock-refresh-token' || refreshToken === 'mock-refresh-token-new') {
        return {
          success: true,
          data: {
            token: 'mock-jwt-token-refreshed',
            refreshToken: 'mock-refresh-token-refreshed'
          }
        }
      }
      
      return {
        success: false,
        error: 'Недействительный refresh token'
      }
    },

    async mockForgotPassword(_request: ForgotPasswordRequest): Promise<{ success: boolean; error?: string }> {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      return {
        success: true
      }
    },

    async mockResetPassword(request: ResetPasswordRequest): Promise<{ success: boolean; error?: string }> {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      if (request.newPassword !== request.confirmPassword) {
        return {
          success: false,
          error: 'Пароли не совпадают'
        }
      }
      
      return {
        success: true
      }
    },

    async mockVerifyEmail(_request: VerifyEmailRequest): Promise<{ success: boolean; error?: string }> {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      return {
        success: true
      }
    }
  }
})

// HMR поддержка
if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useAuthStore, import.meta.hot))
}
