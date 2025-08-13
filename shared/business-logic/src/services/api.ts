// Базовый API сервис

import type { 
  ApiConfig, 
  ApiRequestConfig, 
  ApiResponse, 
  ApiError, 
  ApiInterceptor 
} from '../types'

export class ApiService {
  private baseURL: string
  private timeout: number
  private headers: Record<string, string>
  private interceptors: {
    request: ApiInterceptor['request'][]
    response: ApiInterceptor['response'][]
    error: ApiInterceptor['error'][]
  }

  constructor(config: ApiConfig) {
    this.baseURL = config.baseURL
    this.timeout = config.timeout
    this.headers = {
      'Content-Type': 'application/json',
      ...config.headers
    }
    
    this.interceptors = {
      request: [],
      response: [],
      error: []
    }
  }

  // Добавить интерцептор
  addInterceptor(type: keyof typeof this.interceptors, interceptor: ApiInterceptor[keyof typeof this.interceptors]): void {
    if (interceptor) {
      this.interceptors[type].push(interceptor as any)
    }
  }

  // Выполнить запрос
  async request<T = any>(config: ApiRequestConfig): Promise<ApiResponse<T>> {
    try {
      // Применить request интерцепторы
      let finalConfig = { ...config }
      for (const interceptor of this.interceptors.request) {
        if (interceptor) {
          finalConfig = await interceptor(finalConfig) || finalConfig
        }
      }

      // Создать URL
      const url = this.buildUrl(finalConfig.url, finalConfig.params)
      
      // Создать заголовки
      const headers = { ...this.headers, ...finalConfig.headers }
      
      // Создать тело запроса
      const body = finalConfig.body ? JSON.stringify(finalConfig.body) : undefined
      
      // Создать AbortController для timeout
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), finalConfig.timeout || this.timeout)
      
      // Выполнить запрос
      const response = await fetch(url, {
        method: finalConfig.method || 'GET',
        headers,
        body,
        signal: controller.signal,
        credentials: finalConfig.withCredentials ? 'include' : 'same-origin'
      })
      
      clearTimeout(timeoutId)
      
      // Проверить статус ответа
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }
      
      // Парсить ответ
      let data: T
      if (finalConfig.responseType === 'text') {
        data = await response.text() as T
      } else if (finalConfig.responseType === 'blob') {
        data = await response.blob() as T
      } else if (finalConfig.responseType === 'arraybuffer') {
        data = await response.arrayBuffer() as T
      } else {
        data = await response.json()
      }
      
      // Применить response интерцепторы
      let finalData = data
      for (const interceptor of this.interceptors.response) {
        if (interceptor) {
          finalData = await interceptor(finalData) || finalData
        }
      }
      
      return {
        data: finalData,
        status: 200,
        statusText: 'OK',
        headers: {},
        config: config as any,
        success: true
      }
      
    } catch (error) {
      // Применить error интерцепторы
      let finalError = this.normalizeError(error)
      for (const interceptor of this.interceptors.error) {
        if (interceptor) {
          const result = await interceptor(finalError)
          if (result) {
            finalError = result
          }
        }
      }
      
      return {
        data: null as any,
        status: 500,
        statusText: 'Internal Server Error',
        headers: {},
        config: config as any,
        success: false,
        error: finalError.message
      }
    }
  }

  // GET запрос
  async get<T = any>(url: string, params?: Record<string, any>, config?: Partial<ApiRequestConfig>): Promise<ApiResponse<T>> {
    return this.request<T>({
      url,
      method: 'GET',
      params,
      ...config
    })
  }

  // POST запрос
  async post<T = any>(url: string, data?: any, config?: Partial<ApiRequestConfig>): Promise<ApiResponse<T>> {
    return this.request<T>({
      url,
      method: 'POST',
      body: data,
      ...config
    })
  }

  // PUT запрос
  async put<T = any>(url: string, data?: any, config?: Partial<ApiRequestConfig>): Promise<ApiResponse<T>> {
    return this.request<T>({
      url,
      method: 'PUT',
      body: data,
      ...config
    })
  }

  // DELETE запрос
  async delete<T = any>(url: string, config?: Partial<ApiRequestConfig>): Promise<ApiResponse<T>> {
    return this.request<T>({
      url,
      method: 'DELETE',
      ...config
    })
  }

  // PATCH запрос
  async patch<T = any>(url: string, data?: any, config?: Partial<ApiRequestConfig>): Promise<ApiResponse<T>> {
    return this.request<T>({
      url,
      method: 'PATCH',
      body: data,
      ...config
    })
  }

  // Установить заголовки
  setHeaders(headers: Record<string, string>): void {
    this.headers = { ...this.headers, ...headers }
  }

  // Установить токен аутентификации
  setAuthToken(token: string): void {
    this.headers.Authorization = `Bearer ${token}`
  }

  // Убрать токен аутентификации
  removeAuthToken(): void {
    delete this.headers.Authorization
  }

  // Построить URL с параметрами
  private buildUrl(url: string, params?: Record<string, any>): string {
    if (!params) return this.baseURL + url
    
    const searchParams = new URLSearchParams()
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        searchParams.append(key, String(value))
      }
    })
    
    const queryString = searchParams.toString()
    return this.baseURL + url + (queryString ? `?${queryString}` : '')
  }

  // Нормализовать ошибку
  private normalizeError(error: any): ApiError {
    if (error instanceof Error) {
      return {
        message: error.message,
        status: 0,
        code: 'UNKNOWN_ERROR'
      }
    }
    
    if (error.name === 'AbortError') {
      return {
        message: 'Запрос был отменен',
        status: 0,
        code: 'TIMEOUT_ERROR'
      }
    }
    
    return {
      message: String(error),
      status: 0,
      code: 'UNKNOWN_ERROR'
    }
  }
}

// Создание экземпляра API сервиса
export const createApiService = (baseURL?: string, config?: Partial<ApiConfig>): ApiService => {
  const defaultConfig: ApiConfig = {
    baseURL: baseURL || '',
    timeout: 10000,
    headers: {}
  }
  
  const finalConfig = { ...defaultConfig, ...config }
  return new ApiService(finalConfig)
}

// Экспорт по умолчанию
export default ApiService
