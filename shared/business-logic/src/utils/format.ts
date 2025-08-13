// Утилиты форматирования

export const formatters = {
  // Форматирование даты
  date: (date: Date | string, options?: Intl.DateTimeFormatOptions): string => {
    const dateObj = typeof date === 'string' ? new Date(date) : date
    const defaultOptions: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }
    
    return new Intl.DateTimeFormat('ru-RU', { ...defaultOptions, ...options }).format(dateObj)
  },

  // Форматирование времени
  time: (date: Date | string): string => {
    const dateObj = typeof date === 'string' ? new Date(date) : date
    return new Intl.DateTimeFormat('ru-RU', {
      hour: '2-digit',
      minute: '2-digit'
    }).format(dateObj)
  },

  // Форматирование даты и времени
  dateTime: (date: Date | string): string => {
    const dateObj = typeof date === 'string' ? new Date(date) : date
    return new Intl.DateTimeFormat('ru-RU', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    }).format(dateObj)
  },

  // Форматирование валюты
  currency: (amount: number, currency = 'RUB'): string => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency
    }).format(amount)
  },

  // Форматирование числа
  number: (num: number, options?: Intl.NumberFormatOptions): string => {
    const defaultOptions: Intl.NumberFormatOptions = {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    }
    
    return new Intl.NumberFormat('ru-RU', { ...defaultOptions, ...options }).format(num)
  },

  // Форматирование размера файла
  fileSize: (bytes: number): string => {
    if (bytes === 0) return '0 Б'
    
    const k = 1024
    const sizes = ['Б', 'КБ', 'МБ', 'ГБ', 'ТБ']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`
  },

  // Форматирование телефона
  phone: (phone: string): string => {
    const cleaned = phone.replace(/\D/g, '')
    const match = cleaned.match(/^(\d{1})(\d{3})(\d{3})(\d{2})(\d{2})$/)
    
    if (match) {
      return `+${match[1]} (${match[2]}) ${match[3]}-${match[4]}-${match[5]}`
    }
    
    return phone
  },

  // Форматирование имени
  name: (firstName: string, lastName: string): string => {
    return `${firstName} ${lastName}`.trim()
  },

  // Сокращение длинного текста
  truncate: (text: string, maxLength: number, suffix = '...'): string => {
    if (text.length <= maxLength) return text
    return text.substring(0, maxLength - suffix.length) + suffix
  },

  // Форматирование относительного времени
  relativeTime: (date: Date | string): string => {
    const now = new Date()
    const targetDate = typeof date === 'string' ? new Date(date) : date
    const diffInSeconds = Math.floor((now.getTime() - targetDate.getTime()) / 1000)
    
    if (diffInSeconds < 60) return 'только что'
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} мин. назад`
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} ч. назад`
    if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)} дн. назад`
    
    return formatters.date(targetDate)
  }
}
