# Интеграция бизнес-логики в монорепозитории

Этот проект демонстрирует, как организовать общую бизнес-логику в монорепозитории с использованием Pinia для Vue 2.7+ и Vue 3/Nuxt 3 приложений.

## Архитектура проекта

```
try-monorepo-web-componetns-nuxt/
├── shared/
│   ├── ui-components/          # Общие UI компоненты (Vue 3)
│   └── business-logic/         # Общая бизнес-логика
├── apps/
│   ├── vue-legacy/            # Vue 2.7+ приложение
│   └── web-app/               # Nuxt 3 приложение
└── package.json               # Корневой package.json с workspace
```

## Пакет @shared/business-logic

### Структура
```
shared/business-logic/
├── src/
│   ├── types/                 # TypeScript типы
│   ├── utils/                 # Утилиты (валидация, форматирование, хранилище)
│   ├── services/              # API сервисы
│   ├── stores/                # Pinia stores (Option + Setup API)
│   ├── composables/           # Vue composables
│   └── index.ts               # Главный экспорт
├── package.json
└── tsconfig.json
```

### Основные возможности

#### 1. Pinia Stores
- **useAuthStore** - аутентификация (Option Store API)
- **useUserStore** - управление пользователями (Setup Store API)
- **useAppStore** - настройки приложения (Setup Store API)

#### 2. Утилиты
- **formatters** - форматирование дат, валют, телефонов
- **validators** - валидация форм
- **storage** - работа с localStorage/sessionStorage
- **constants** - константы приложения

#### 3. Сервисы
- **ApiService** - базовый HTTP клиент с интерцепторами
- **AuthService** - сервис аутентификации
- **UserService** - сервис управления пользователями

#### 4. Composables
- **useAuth** - composable для аутентификации
- **useUser** - composable для пользователей
- **useApp** - composable для настроек приложения
- **useApi** - composable для API вызовов

## Интеграция в Vue 2.7+ (apps/vue-legacy)

### Установка зависимостей
```json
{
  "dependencies": {
    "@shared/business-logic": "workspace:*",
    "pinia": "^2.1.0"
  }
}
```

### Конфигурация Pinia
```typescript
// src/plugins/pinia.ts
import Vue from 'vue'
import { createPinia, PiniaVuePlugin } from 'pinia'

Vue.use(PiniaVuePlugin)
export default createPinia()
```

### Использование в компонентах
```vue
<template>
  <div>
    <button @click="handleLogin">Войти</button>
    <p v-if="isLoggedIn">Добро пожаловать, {{ userName }}!</p>
  </div>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'pinia'
import { useAuthStore } from '@shared/business-logic/stores'

export default {
  created() {
    this.authStore = useAuthStore()
  },
  
  computed: {
    ...mapState(useAuthStore, ['isLoading', 'error']),
    ...mapGetters(useAuthStore, ['isLoggedIn', 'userName'])
  },
  
  methods: {
    ...mapActions(useAuthStore, ['login', 'logout']),
    
    async handleLogin() {
      const result = await this.login({ email: 'test@example.com', password: '123' })
      if (result.success) {
        console.log('Успешный вход!')
      }
    }
  }
}
</script>
```

## Интеграция в Nuxt 3 (apps/web-app)

### Установка зависимостей
```json
{
  "dependencies": {
    "@shared/business-logic": "workspace:*",
    "@pinia/nuxt": "^0.5.1"
  }
}
```

### Конфигурация Nuxt
```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt'
  ],
  alias: {
    '@business': '@shared/business-logic',
    '@ui': '@shared/ui-components'
  },
  pinia: {
    storesDirs: ['./stores/**', '@shared/business-logic/stores/**']
  }
})
```

### Использование в компонентах
```vue
<template>
  <div>
    <button @click="handleLogin">Войти</button>
    <p v-if="isLoggedIn">Добро пожаловать, {{ userName }}!</p>
  </div>
</template>

<script setup>
import { useAuthStore } from '@shared/business-logic/stores'

const authStore = useAuthStore()
const { isLoggedIn, userName } = storeToRefs(authStore)

const handleLogin = async () => {
  const result = await authStore.login({ email: 'test@example.com', password: '123' })
  if (result.success) {
    console.log('Успешный вход!')
  }
}
</script>
```

## Преимущества архитектуры

### 1. Переиспользование кода
- Одинаковая бизнес-логика в Vue 2 и Vue 3
- Единые типы и интерфейсы
- Общие утилиты и сервисы

### 2. Типизация
- Полная поддержка TypeScript
- Автодополнение в IDE
- Проверка типов на этапе компиляции

### 3. Тестируемость
- Бизнес-логика может быть протестирована отдельно
- Mock данные для демонстрации
- Легко добавлять unit тесты

### 4. Масштабируемость
- Модульная архитектура
- Легко добавлять новые stores и сервисы
- Поддержка плагинов и middleware

### 5. Совместимость
- Vue 2.7+ с Composition API
- Vue 3 с Composition API
- Nuxt 3 с автоматической интеграцией

## Демонстрация

### Vue 2.7+ приложение
- Компонент `BusinessLogicDemo.vue` в `src/components/`
- Доступен по адресу `/` (главная страница)
- Демонстрирует все возможности бизнес-логики

### Nuxt 3 приложение
- Страница `business-logic.vue` в `pages/`
- Доступна по адресу `/business-logic`
- Аналогичная функциональность с современным UI

## Запуск проектов

### 1. Установка зависимостей
```bash
pnpm install
```

### 2. Vue 2.7+ приложение
```bash
cd apps/vue-legacy
npm run dev
```

### 3. Nuxt 3 приложение
```bash
cd apps/web-app
npm run dev
```

## Тестовые данные

Для демонстрации используются mock данные:
- **Email**: `admin@example.com`
- **Пароль**: `password123`

## Дальнейшее развитие

1. **Реальные API** - замена mock данных на реальные API вызовы
2. **Тестирование** - добавление unit и integration тестов
3. **Персистентность** - сохранение состояния в localStorage/IndexedDB
4. **Middleware** - обработка ошибок, логирование, аналитика
5. **Плагины** - расширение функциональности stores
6. **SSR поддержка** - оптимизация для серверного рендеринга

## Заключение

Данная архитектура обеспечивает:
- **Единый источник истины** для бизнес-логики
- **Максимальное переиспользование** кода между приложениями
- **Современный подход** к управлению состоянием
- **Гибкость** в выборе фреймворка (Vue 2/3, Nuxt)
- **Профессиональное качество** кода с TypeScript

Это решение подходит для команд, которые поддерживают несколько Vue приложений и хотят централизовать бизнес-логику для повышения качества и скорости разработки.
