# Интеграция Web Components в Vue Legacy

Этот проект демонстрирует интеграцию веб-компонентов из `shared/ui-components` в приложение Vue 2.7.

## Как это работает

### 1. Сборка веб-компонентов

Веб-компоненты собираются из Vue компонентов в `shared/ui-components`:

```bash
cd shared/ui-components
pnpm build:web-components
```

Это создает:
- `dist/ui-components.es.js` - ES модуль
- `dist/ui-components.umd.js` - UMD модуль

### 2. Инициализация в приложении

В `src/web-components.ts`:
- Импортируется скомпилированный модуль веб-компонентов
- Компоненты автоматически регистрируются как custom elements
- Определяются TypeScript типы для веб-компонентов

В `src/main.ts`:
- Импортируется файл инициализации веб-компонентов

### 3. Использование в Vue компонентах

Веб-компоненты можно использовать как обычные HTML элементы:

```vue
<template>
  <div>
    <ui-base-button 
      variant="primary" 
      size="md" 
      @click="handleClick"
    >
      Нажми меня
    </ui-base-button>
  </div>
</template>
```

## Доступные компоненты

### ui-base-button

Кнопка с различными вариантами оформления.

**Свойства:**
- `variant`: `'primary' | 'secondary' | 'danger'` (по умолчанию: `'primary'`)
- `size`: `'sm' | 'md' | 'lg'` (по умолчанию: `'md'`)
- `disabled`: `boolean` (по умолчанию: `false`)

**События:**
- `click`: Событие клика по кнопке

**Примеры использования:**

```html
<!-- Основные варианты -->
<ui-base-button variant="primary">Primary кнопка</ui-base-button>
<ui-base-button variant="secondary">Secondary кнопка</ui-base-button>
<ui-base-button variant="danger">Danger кнопка</ui-base-button>

<!-- Разные размеры -->
<ui-base-button size="sm">Маленькая</ui-base-button>
<ui-base-button size="md">Средняя</ui-base-button>
<ui-base-button size="lg">Большая</ui-base-button>

<!-- Заблокированная кнопка -->
<ui-base-button disabled>Заблокированная</ui-base-button>

<!-- С обработчиком событий -->
<ui-base-button @click="handleClick">Кликни меня</ui-base-button>
```

## Преимущества этого подхода

1. **Совместимость**: Веб-компоненты работают в любом фреймворке или без него
2. **Изоляция стилей**: Стили компонентов изолированы благодаря Shadow DOM
3. **Переиспользование**: Один компонент может использоваться в Vue, React, Angular и т.д.
4. **Простота интеграции**: Компоненты используются как обычные HTML элементы

## Запуск проекта

```bash
# Установка зависимостей
pnpm install

# Сборка веб-компонентов (если еще не собраны)
cd shared/ui-components && pnpm build:web-components

# Запуск Vue Legacy приложения
cd apps/vue-legacy && pnpm dev
```

Приложение будет доступно по адресу: http://localhost:3002

## Разработка

При изменении веб-компонентов в `shared/ui-components`:

1. Пересоберите компоненты: `pnpm build:web-components`
2. Перезапустите Vue приложение: `pnpm dev`

## Добавление новых веб-компонентов

1. Создайте Vue компонент с суффиксом `.ce.vue` в `shared/ui-components/src/components/`
2. Добавьте его в `shared/ui-components/src/web-components.ts`
3. Пересоберите компоненты
4. Обновите типы в `apps/vue-legacy/src/web-components.ts`
