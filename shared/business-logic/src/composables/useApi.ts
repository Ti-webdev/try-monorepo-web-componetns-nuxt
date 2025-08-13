// Composable для работы с API
import { ref, computed } from 'vue'
import { createApiService } from '../services'
import type { ApiService, ApiRequestConfig, ApiResponse } from '../types'

export function useApi(baseURL?: string, config?: ApiRequestConfig) {
  const apiService = ref<ApiService>(createApiService(baseURL, config))
  
  // Состояние
  const isLoading = ref(false)
  const error = ref<string | null>(null)
  const lastResponse = ref<ApiResponse<any> | null>(null)

  // Геттеры
  const hasError = computed(() => !!error.value)
  const isSuccess = computed(() => !error.value && !!lastResponse.value)

  // Действия
  const clearError = () => {
    error.value = null
  }

  const clearResponse = () => {
    lastResponse.value = null
  }

  const reset = () => {
    isLoading.value = false
    error.value = null
    lastResponse.value = null
  }

  // HTTP методы
  const get = async <T>(url: string, config?: ApiRequestConfig): Promise<ApiResponse<T>> => {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await apiService.value.get<T>(url, config)
      lastResponse.value = response
      return response
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Неизвестная ошибка'
      error.value = errorMessage
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const post = async <T>(url: string, data?: any, config?: ApiRequestConfig): Promise<ApiResponse<T>> => {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await apiService.value.post<T>(url, data, config)
      lastResponse.value = response
      return response
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Неизвестная ошибка'
      error.value = errorMessage
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const put = async <T>(url: string, data?: any, config?: ApiRequestConfig): Promise<ApiResponse<T>> => {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await apiService.value.put<T>(url, data, config)
      lastResponse.value = response
      return response
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Неизвестная ошибка'
      error.value = errorMessage
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const patch = async <T>(url: string, data?: any, config?: ApiRequestConfig): Promise<ApiResponse<T>> => {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await apiService.value.patch<T>(url, data, config)
      lastResponse.value = response
      return response
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Неизвестная ошибка'
      error.value = errorMessage
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const del = async <T>(url: string, config?: ApiRequestConfig): Promise<ApiResponse<T>> => {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await apiService.value.delete<T>(url, config)
      lastResponse.value = response
      return response
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Неизвестная ошибка'
      error.value = errorMessage
      throw err
    } finally {
      isLoading.value = false
    }
  }

  // Настройка API
  const setBaseURL = (newBaseURL: string) => {
    apiService.value = createApiService(newBaseURL, config)
  }

  const setConfig = (newConfig: ApiRequestConfig) => {
    apiService.value = createApiService(baseURL, newConfig)
  }

  const setHeaders = (headers: Record<string, string>) => {
    apiService.value.setHeaders(headers)
  }

  const setAuthToken = (token: string) => {
    apiService.value.setAuthToken(token)
  }

  const removeAuthToken = () => {
    apiService.value.removeAuthToken()
  }

  return {
    // Состояние
    isLoading,
    error,
    lastResponse,
    
    // Геттеры
    hasError,
    isSuccess,
    
    // Действия
    clearError,
    clearResponse,
    reset,
    
    // HTTP методы
    get,
    post,
    put,
    patch,
    delete: del,
    
    // Настройка API
    setBaseURL,
    setConfig,
    setHeaders,
    setAuthToken,
    removeAuthToken
  }
}
