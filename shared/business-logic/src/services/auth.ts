// Сервис для аутентификации
import { createApiService } from './api'
import type { 
  LoginCredentials, 
  RegisterCredentials, 
  AuthResponse,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  VerifyEmailRequest
} from '../types'

export class AuthService {
  private api = createApiService('/api/auth')

  // Вход в систему
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await this.api.post<AuthResponse>('/login', credentials)
    return response.data
  }

  // Регистрация
  async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    const response = await this.api.post<AuthResponse>('/register', credentials)
    return response.data
  }

  // Выход из системы
  async logout(): Promise<void> {
    await this.api.post('/logout')
  }

  // Обновление токена
  async refreshToken(refreshToken: string): Promise<AuthResponse> {
    const response = await this.api.post<AuthResponse>('/refresh', { refreshToken })
    return response.data
  }

  // Восстановление пароля
  async forgotPassword(request: ForgotPasswordRequest): Promise<{ success: boolean; message: string }> {
    const response = await this.api.post<{ success: boolean; message: string }>('/forgot-password', request)
    return response.data
  }

  // Сброс пароля
  async resetPassword(request: ResetPasswordRequest): Promise<{ success: boolean; message: string }> {
    const response = await this.api.post<{ success: boolean; message: string }>('/reset-password', request)
    return response.data
  }

  // Подтверждение email
  async verifyEmail(request: VerifyEmailRequest): Promise<{ success: boolean; message: string }> {
    const response = await this.api.post<{ success: boolean; message: string }>('/verify-email', request)
    return response.data
  }

  // Проверка токена
  async verifyToken(): Promise<{ valid: boolean; user?: any }> {
    try {
      const response = await this.api.get<{ valid: boolean; user?: any }>('/verify')
      return response.data
    } catch {
      return { valid: false }
    }
  }

  // Получение профиля пользователя
  async getProfile(): Promise<any> {
    const response = await this.api.get('/profile')
    return response.data
  }

  // Обновление профиля
  async updateProfile(updates: any): Promise<any> {
    const response = await this.api.put('/profile', updates)
    return response.data
  }

  // Смена пароля
  async changePassword(currentPassword: string, newPassword: string): Promise<{ success: boolean; message: string }> {
    const response = await this.api.post<{ success: boolean; message: string }>('/change-password', {
      currentPassword,
      newPassword
    })
    return response.data
  }
}

// Экспорт экземпляра по умолчанию
export default new AuthService()
