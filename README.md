# Монорепозиторий для Nuxt 3 приложений

Этот монорепозиторий организован для разработки Nuxt 3 приложений с общими компонентами и библиотеками.

## Структура проекта

```
├── apps/                    # Папка для приложений
│   └── web-app/            # Пример Nuxt 3 приложения
├── shared/                 # Папка для общих библиотек
│   └── ui-components/      # Общие UI компоненты
├── package.json            # Корневой package.json
├── pnpm-workspace.yaml     # Конфигурация workspace
└── tsconfig.json           # Общая конфигурация TypeScript
```

## Требования

- Node.js >= 22.17.1
- pnpm >= 8

## Установка зависимостей

```bash
pnpm install
```

## Быстрый старт

### 1. Установка зависимостей

```bash
pnpm install
```

### 2. Запуск приложения web-app

```bash
cd apps/web-app
pnpm dev
```

Приложение будет доступно по адресу: http://localhost:3000

### 3. Проверка демонстрации компонентов

Перейдите по адресу: http://localhost:3000/components

### Работа с общими компонентами

Общие компоненты находятся в `shared/ui-components/src/components/`.

Пример использования в Nuxt приложении:

```vue
<template>
  <div>
    <BaseButton variant="primary" size="lg" @click="handleClick">
      Нажми меня
    </BaseButton>
  </div>
</template>

<script setup>
import { BaseButton } from '@shared/ui-components'

const handleClick = () => {
  console.log('Кнопка нажата!')
}
</script>
```

## Команды

### Корневые команды (выполняются для всех пакетов)

- `pnpm build` - Сборка всех проектов
- `pnpm dev` - Запуск всех проектов в режиме разработки
- `pnpm lint` - Линтинг всего кода
- `pnpm typecheck` - Проверка типов TypeScript

### Команды для конкретного пакета

```bash
# Запуск команд в конкретном пакете
pnpm --filter web-app dev
pnpm --filter @shared/ui-components typecheck
```

## Добавление новых приложений

1. Создайте новую папку в `apps/`
2. Инициализируйте Nuxt проект
3. Добавьте алиас для shared библиотек в `nuxt.config.ts`:

```typescript
export default defineNuxtConfig({
  alias: {
    '@shared': '../shared'
  }
})
```

## Добавление новых общих библиотек

1. Создайте новую папку в `shared/`
2. Создайте `package.json` с именем `@shared/library-name`
3. Экспортируйте необходимые компоненты/утилиты через `src/index.ts`

## Линтинг и форматирование

Проект настроен с ESLint для поддержания качества кода. Запустите линтинг:

```bash
pnpm lint
pnpm lint:fix  # Автоматическое исправление
```
