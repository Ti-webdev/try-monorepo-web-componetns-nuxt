// Типы для пользователя
import type { Theme, Language } from './common'

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: UserRole
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export type UserRole = 'admin' | 'user' | 'moderator'

export interface UserProfile extends User {
  phone?: string
  bio?: string
  preferences: UserPreferences
}

export interface UserPreferences {
  theme: Theme
  language: Language
  notifications: NotificationSettings
}

export interface NotificationSettings {
  email: boolean
  push: boolean
  sms: boolean
}

export interface CreateUserRequest {
  email: string
  name: string
  password: string
  role?: UserRole
}

export interface UpdateUserRequest {
  name?: string
  avatar?: string
  preferences?: Partial<UserPreferences>
}

export interface ChangePasswordRequest {
  currentPassword: string
  newPassword: string
}
