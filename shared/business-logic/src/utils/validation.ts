// Утилиты валидации

export const validators = {
  // Валидация email
  email: (value: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(value)
  },

  // Валидация пароля
  password: (value: string): { isValid: boolean; errors: string[] } => {
    const errors: string[] = []
    
    if (value.length < 8) {
      errors.push('Пароль должен содержать минимум 8 символов')
    }
    
    if (!/[A-Z]/.test(value)) {
      errors.push('Пароль должен содержать заглавную букву')
    }
    
    if (!/[a-z]/.test(value)) {
      errors.push('Пароль должен содержать строчную букву')
    }
    
    if (!/\d/.test(value)) {
      errors.push('Пароль должен содержать цифру')
    }
    
    return {
      isValid: errors.length === 0,
      errors
    }
  },

  // Валидация имени
  name: (value: string): boolean => {
    return value.length >= 2 && value.length <= 50
  },

  // Валидация телефона
  phone: (value: string): boolean => {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/
    return phoneRegex.test(value.replace(/\s/g, ''))
  },

  // Проверка на пустое значение
  required: (value: any): boolean => {
    if (typeof value === 'string') {
      return value.trim().length > 0
    }
    return value !== null && value !== undefined
  },

  // Проверка минимальной длины
  minLength: (value: string, min: number): boolean => {
    return value.length >= min
  },

  // Проверка максимальной длины
  maxLength: (value: string, max: number): boolean => {
    return value.length <= max
  }
}

export const validateForm = (data: Record<string, any>, rules: Record<string, any[]>): Record<string, string[]> => {
  const errors: Record<string, string[]> = {}
  
  Object.keys(rules).forEach(field => {
    const fieldRules = rules[field]
    const value = data[field]
    const fieldErrors: string[] = []
    
    fieldRules.forEach(rule => {
      if (typeof rule === 'function') {
        const result = rule(value)
        if (typeof result === 'boolean' && !result) {
          fieldErrors.push(`Поле ${field} не прошло валидацию`)
        } else if (typeof result === 'object' && !result.isValid) {
          fieldErrors.push(...result.errors)
        }
      }
    })
    
    if (fieldErrors.length > 0) {
      errors[field] = fieldErrors
    }
  })
  
  return errors
}
