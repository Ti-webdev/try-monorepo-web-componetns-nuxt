// Общие типы для приложения

export interface PaginationParams {
  page: number
  limit: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface PaginatedResponse<T> {
  success: boolean
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
  error?: string
  message?: string
}

export interface LoadingState {
  isLoading: boolean
  error: string | null
}

export interface SelectOption {
  value: string | number
  label: string
  disabled?: boolean
}

export type Theme = 'light' | 'dark' | 'system'
export type Language = 'ru' | 'en'
