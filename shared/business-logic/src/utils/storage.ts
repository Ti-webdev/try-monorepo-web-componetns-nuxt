// Утилиты для работы с локальным хранилищем

export class StorageManager {
  private prefix: string
  private storage!: Storage
  private useSessionStorage: boolean

  constructor(prefix = 'app_', useSessionStorage = false) {
    this.prefix = prefix
    this.useSessionStorage = useSessionStorage
    this.initializeStorage()
  }

  private initializeStorage(): void {
    // Проверяем доступность window и Storage API
    if (typeof window !== 'undefined' && window.localStorage && window.sessionStorage) {
      this.storage = this.useSessionStorage ? window.sessionStorage : window.localStorage
    } else {
      console.warn('Storage API недоступен, используется заглушка')
      this.storage = this.createMockStorage()
    }
  }

  // Создание заглушки для Storage API
  private createMockStorage(): Storage {
    const data = new Map<string, string>()
    
    const mockStorage = {
      data,
      getItem: (key: string): string | null => {
        return data.get(key) || null
      },
      setItem: (key: string, value: string): void => {
        data.set(key, value)
      },
      removeItem: (key: string): void => {
        data.delete(key)
      },
      clear: (): void => {
        data.clear()
      },
      key: (index: number): string | null => {
        const keys = Array.from(data.keys())
        return keys[index] || null
      },
      get length(): number {
        return data.size
      }
    } as Storage

    return mockStorage
  }

  private getStorage(): Storage {
    if (!this.storage) {
      // Если storage все еще null, создаем заглушку
      this.storage = this.createMockStorage()
    }
    return this.storage
  }

  // Получить значение
  get<T>(key: string, defaultValue?: T): T | null {
    try {
      const storage = this.getStorage()
      const fullKey = this.prefix + key
      const item = storage.getItem(fullKey)
      
      if (item === null) {
        return defaultValue || null
      }
      
      return JSON.parse(item)
    } catch (error) {
      console.error('Ошибка при чтении из хранилища:', error)
      return defaultValue || null
    }
  }

  // Установить значение
  set<T>(key: string, value: T): void {
    try {
      const storage = this.getStorage()
      const fullKey = this.prefix + key
      const serializedValue = JSON.stringify(value)
      storage.setItem(fullKey, serializedValue)
    } catch (error) {
      console.error('Ошибка при записи в хранилище:', error)
    }
  }

  // Удалить значение
  remove(key: string): void {
    try {
      const storage = this.getStorage()
      const fullKey = this.prefix + key
      storage.removeItem(fullKey)
    } catch (error) {
      console.error('Ошибка при удалении из хранилища:', error)
    }
  }

  // Проверить существование ключа
  has(key: string): boolean {
    try {
      const storage = this.getStorage()
      const fullKey = this.prefix + key
      return storage.getItem(fullKey) !== null
    } catch (error) {
      return false
    }
  }

  // Очистить все значения с префиксом
  clear(): void {
    try {
      const storage = this.getStorage()
      const keys = Object.keys(storage)
      keys.forEach(key => {
        if (key.startsWith(this.prefix)) {
          storage.removeItem(key)
        }
      })
    } catch (error) {
      console.error('Ошибка при очистке хранилища:', error)
    }
  }

  // Получить все ключи с префиксом
  keys(): string[] {
    try {
      const storage = this.getStorage()
      const keys = Object.keys(storage)
      return keys
        .filter(key => key.startsWith(this.prefix))
        .map(key => key.replace(this.prefix, ''))
    } catch (error) {
      console.error('Ошибка при получении ключей:', error)
      return []
    }
  }

  // Получить размер хранилища
  size(): number {
    try {
      return this.keys().length
    } catch (error) {
      return 0
    }
  }
}

// Ленивое создание экземпляров для разных типов данных
let _localStorage: StorageManager | null = null
let _sessionStorage: StorageManager | null = null
let _authStorage: StorageManager | null = null
let _userStorage: StorageManager | null = null
let _settingsStorage: StorageManager | null = null

// Функции для получения экземпляров
export const getLocalStorage = (): StorageManager => {
  if (!_localStorage) {
    _localStorage = new StorageManager('app_', false)
  }
  return _localStorage
}

export const getSessionStorage = (): StorageManager => {
  if (!_sessionStorage) {
    _sessionStorage = new StorageManager('app_', true)
  }
  return _sessionStorage
}

export const getAuthStorage = (): StorageManager => {
  if (!_authStorage) {
    _authStorage = new StorageManager('auth_', false)
  }
  return _authStorage
}

export const getUserStorage = (): StorageManager => {
  if (!_userStorage) {
    _userStorage = new StorageManager('user_', false)
  }
  return _userStorage
}

export const getSettingsStorage = (): StorageManager => {
  if (!_settingsStorage) {
    _settingsStorage = new StorageManager('settings_', false)
  }
  return _settingsStorage
}

// Проверка доступности Storage API
export const isStorageAvailable = (): boolean => {
  try {
    return typeof window !== 'undefined' && 
           !!window.localStorage && 
           !!window.sessionStorage
  } catch {
    return false
  }
}

// Утилиты для работы с токенами
export const tokenStorage = {
  getToken: (): string | null => getAuthStorage().get('token'),
  setToken: (token: string): void => getAuthStorage().set('token', token),
  removeToken: (): void => getAuthStorage().remove('token'),
  
  getRefreshToken: (): string | null => getAuthStorage().get('refreshToken'),
  setRefreshToken: (token: string): void => getAuthStorage().set('refreshToken', token),
  removeRefreshToken: (): void => getAuthStorage().remove('refreshToken'),
  
  clearAuth: (): void => getAuthStorage().clear()
}

// Утилиты для работы с пользователем
export const userDataStorage = {
  getUser: (): any => getUserStorage().get('data'),
  setUser: (user: any): void => getUserStorage().set('data', user),
  removeUser: (): void => getUserStorage().remove('data'),
  
  getUserPreferences: (): any => getUserStorage().get('preferences'),
  setUserPreferences: (preferences: any): void => getUserStorage().set('preferences', preferences),
  
  clearUser: (): void => getUserStorage().clear()
}

// Обратная совместимость - экспортируем функции вместо экземпляров
export const localStorage = getLocalStorage
export const sessionStorage = getSessionStorage
export const authStorage = getAuthStorage
export const userStorage = getUserStorage
export const settingsStorage = getSettingsStorage
