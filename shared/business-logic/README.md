# @shared/business-logic

Общая бизнес-логика для Vue 2 и Vue 3 приложений с Pinia.

## 🚀 Возможности

- **Pinia Stores** - управление состоянием для Vue 2.7+ и Vue 3
- **Option Stores** - классический подход с state, getters, actions
- **Setup Stores** - современный подход с Composition API
- **TypeScript** - полная типизация
- **Утилиты** - валидация, форматирование, работа с хранилищем
- **Сервисы** - API клиент с интерцепторами
- **Composables** - переиспользуемые функции для Vue 3

## 📦 Установка

```bash
# В монорепо
pnpm add @shared/business-logic

# Или напрямую
pnpm add @shared/business-logic@workspace:*
```

## 🏗️ Архитектура

```
src/
├── types/           # TypeScript типы
├── utils/           # Утилиты (валидация, форматирование, хранилище)
├── services/        # API сервисы
├── stores/          # Pinia stores
└── composables/     # Vue 3 composables
```

## 🔧 Использование

### Импорт

```typescript
// Полный импорт
import { useAuthStore, useUserStore, formatters, validators } from '@shared/business-logic'

// Частичный импорт
import { useAuthStore } from '@shared/business-logic/stores'
import { formatters } from '@shared/business-logic/utils'
```

### Stores

#### Auth Store (Option Store)

```typescript
import { useAuthStore } from '@shared/business-logic/stores'

const authStore = useAuthStore()

// Вход в систему
await authStore.login({ email: 'user@example.com', password: 'password' })

// Проверка аутентификации
if (authStore.isLoggedIn) {
  console.log('Пользователь авторизован:', authStore.userName)
}
```

#### User Store (Setup Store)

```typescript
import { useUserStore } from '@shared/business-logic/stores'

const userStore = useUserStore()

// Загрузка пользователей
await userStore.loadUsers()

// Обновление профиля
await userStore.updateUserProfile({ name: 'Новое имя' })
```

#### App Store

```typescript
import { useAppStore } from '@shared/business-logic/stores'

const appStore = useAppStore()

// Смена темы
appStore.setTheme('dark')

// Добавление уведомления
appStore.addNotification({
  type: 'success',
  title: 'Успех!',
  message: 'Операция выполнена'
})
```

### Утилиты

#### Валидация

```typescript
import { validators, validateForm } from '@shared/business-logic/utils'

// Валидация email
const isValidEmail = validators.email('user@example.com')

// Валидация пароля
const passwordValidation = validators.password('MyPassword123')

// Валидация формы
const errors = validateForm(data, {
  email: [validators.required, validators.email],
  password: [validators.required, validators.password]
})
```

#### Форматирование

```typescript
import { formatters } from '@shared/business-logic/utils'

// Форматирование даты
const formattedDate = formatters.date(new Date())

// Форматирование валюты
const formattedCurrency = formatters.currency(1234.56)

// Форматирование телефона
const formattedPhone = formatters.phone('+79991234567')
```

#### Хранилище

```typescript
import { localStorage, tokenStorage, userDataStorage } from '@shared/business-logic/utils'

// Работа с токенами
tokenStorage.setToken('jwt-token')
const token = tokenStorage.getToken()

// Работа с данными пользователя
userDataStorage.setUser(userData)
const user = userDataStorage.getUser()
```

### Composables (Vue 3)

```typescript
import { useAuth, useUser, useApp } from '@shared/business-logic/composables'

// В setup() или <script setup>
const { login, logout, isLoggedIn, user } = useAuth()
const { loadUsers, users, isLoading } = useUser()
const { theme, setTheme, addNotification } = useApp()

// Использование
const handleLogin = async () => {
  const result = await login(credentials)
  if (result.success) {
    addNotification({
      type: 'success',
      title: 'Успех!',
      message: 'Вы вошли в систему'
    })
  }
}
```

## 🔌 Интеграция

### Vue 2.7+

```typescript
// main.ts
import Vue from 'vue'
import { createPinia, PiniaVuePlugin } from 'pinia'

Vue.use(PiniaVuePlugin)
const pinia = createPinia()

new Vue({
  pinia,
  render: h => h(App)
}).$mount('#app')
```

### Nuxt 3

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@pinia/nuxt'],
  alias: {
    '@business': '@shared/business-logic'
  }
})
```

## 🧪 Тестирование

```bash
# Проверка типов
pnpm typecheck

# Сборка
pnpm build

# Очистка
pnpm clean
```

## 📚 Примеры

Смотрите демонстрационные компоненты:
- `apps/vue-legacy/src/components/BusinessLogicDemo.vue` - Vue 2
- `apps/web-app/pages/business-logic.vue` - Nuxt 3

## 🤝 Совместимость

- **Vue**: 2.7+ и 3.x
- **Pinia**: 2.x
- **TypeScript**: 5.x
- **Node.js**: 18+

## 📝 Лицензия

MIT
