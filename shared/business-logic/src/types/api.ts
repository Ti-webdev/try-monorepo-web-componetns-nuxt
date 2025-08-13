// Типы для API

export interface ApiConfig {
  baseURL: string
  timeout: number
  headers?: Record<string, string>
}

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'
  headers?: Record<string, string>
  body?: any
  params?: Record<string, any>
  timeout?: number
}

export interface ApiError {
  message: string
  status: number
  code?: string
  details?: any
}

export interface ApiRequestConfig extends RequestOptions {
  url: string
  baseURL?: string
  withCredentials?: boolean
  responseType?: 'json' | 'text' | 'blob' | 'arraybuffer'
}

export interface ApiInterceptor {
  request?: (config: ApiRequestConfig) => ApiRequestConfig | Promise<ApiRequestConfig>
  response?: (response: any) => any | Promise<any>
  error?: (error: ApiError) => any | Promise<any>
}

export interface ApiResponse<T = any> {
  data: T
  status: number
  statusText: string
  headers: Record<string, string>
  config: ApiRequestConfig
  success?: boolean
  error?: string
}

export interface ApiService {
  get<T>(url: string, config?: Partial<ApiRequestConfig>): Promise<ApiResponse<T>>
  post<T>(url: string, data?: any, config?: Partial<ApiRequestConfig>): Promise<ApiResponse<T>>
  put<T>(url: string, data?: any, config?: Partial<ApiRequestConfig>): Promise<ApiResponse<T>>
  patch<T>(url: string, data?: any, config?: Partial<ApiRequestConfig>): Promise<ApiResponse<T>>
  delete<T>(url: string, config?: Partial<ApiRequestConfig>): Promise<ApiResponse<T>>
  setHeaders(headers: Record<string, string>): void
  setAuthToken(token: string): void
  removeAuthToken(): void
}
