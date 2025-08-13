// Сервис для работы с пользователями
import { createApiService } from './api'
import type { 
  CreateUserRequest,
  UpdateUserRequest, 
  ChangePasswordRequest,
  UserProfile,
  UserPreferences
} from '../types'

export class UserService {
  private api = createApiService('/api/users')

  // Получение списка пользователей
  async getUsers(params?: { page?: number; limit?: number; search?: string }): Promise<UserProfile[]> {
    const response = await this.api.get<UserProfile[]>('', { params })
    return response.data
  }

  // Получение пользователя по ID
  async getUserById(userId: string): Promise<UserProfile> {
    const response = await this.api.get<UserProfile>(`/${userId}`)
    return response.data
  }

  // Создание пользователя
  async createUser(userData: CreateUserRequest): Promise<UserProfile> {
    const response = await this.api.post<UserProfile>('', userData)
    return response.data
  }

  // Обновление пользователя
  async updateUser(userId: string, updates: UpdateUserRequest): Promise<UserProfile> {
    const response = await this.api.put<UserProfile>(`/${userId}`, updates)
    return response.data
  }

  // Удаление пользователя
  async deleteUser(userId: string): Promise<void> {
    await this.api.delete(`/${userId}`)
  }

  // Получение профиля текущего пользователя
  async getCurrentUserProfile(): Promise<UserProfile> {
    const response = await this.api.get<UserProfile>('/profile')
    return response.data
  }

  // Обновление профиля текущего пользователя
  async updateCurrentUserProfile(updates: UpdateUserRequest): Promise<UserProfile> {
    const response = await this.api.put<UserProfile>('/profile', updates)
    return response.data
  }

  // Смена пароля
  async changePassword(request: ChangePasswordRequest): Promise<{ success: boolean; message: string }> {
    const response = await this.api.post<{ success: boolean; message: string }>('/change-password', request)
    return response.data
  }

  // Получение настроек пользователя
  async getUserPreferences(): Promise<UserPreferences> {
    const response = await this.api.get<UserPreferences>('/preferences')
    return response.data
  }

  // Обновление настроек пользователя
  async updateUserPreferences(preferences: Partial<UserPreferences>): Promise<UserPreferences> {
    const response = await this.api.put<UserPreferences>('/preferences', preferences)
    return response.data
  }

  // Загрузка аватара
  async uploadAvatar(file: File): Promise<{ success: boolean; avatarUrl: string }> {
    const formData = new FormData()
    formData.append('avatar', file)
    
    const response = await this.api.post<{ success: boolean; avatarUrl: string }>('/avatar', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
    return response.data
  }

  // Удаление аватара
  async removeAvatar(): Promise<void> {
    await this.api.delete('/avatar')
  }

  // Блокировка/разблокировка пользователя
  async toggleUserStatus(userId: string, blocked: boolean): Promise<{ success: boolean; message: string }> {
    const response = await this.api.patch<{ success: boolean; message: string }>(`/${userId}/status`, { blocked })
    return response.data
  }

  // Назначение роли пользователю
  async assignUserRole(userId: string, role: string): Promise<{ success: boolean; message: string }> {
    const response = await this.api.patch<{ success: boolean; message: string }>(`/${userId}/role`, { role })
    return response.data
  }

  // Получение статистики пользователя
  async getUserStats(userId: string): Promise<any> {
    const response = await this.api.get(`/${userId}/stats`)
    return response.data
  }

  // Получение активности пользователя
  async getUserActivity(userId: string, params?: { page?: number; limit?: number }): Promise<any[]> {
    const response = await this.api.get(`/${userId}/activity`, { params })
    return response.data
  }
}

// Экспорт экземпляра по умолчанию
export default new UserService()
