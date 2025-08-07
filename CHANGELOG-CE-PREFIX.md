# Изменения: Добавление префикса "ce-" к Web Components

## Обзор изменений

Все web-components теперь используют префикс "ce-" вместо "ui-" для лучшей семантики и избежания конфликтов имен.

## Список изменений

### Основные файлы:
- `shared/ui-components/src/web-components.ts` - изменена регистрация с `ce-base-button` на `ce-base-button`
- `apps/vue-legacy/src/web-components.ts` - обновлены типы и описания компонентов

### Демо файлы:
- `shared/ui-components/demo.html` - все `ce-base-button` заменены на `ce-base-button`
- `shared/ui-components/test-built.html` - все `ce-base-button` заменены на `ce-base-button`
- `apps/vue-legacy/src/components/WebComponentsDemo.vue` - обновлено использование компонента

### Скомпилированные файлы:
- `apps/vue-legacy/public/ui-components.js` - пересобран с новым префиксом

## Миграция для разработчиков

### До изменений:
```html
<ce-base-button variant="primary" size="lg">
  Кнопка
</ce-base-button>
```

### После изменений:
```html
<ce-base-button variant="primary" size="lg">
  Кнопка
</ce-base-button>
```

## Команды для тестирования

1. Пересборка компонентов:
   ```bash
   cd shared/ui-components
   npm run build
   ```

2. Тест демо:
   Откройте `shared/ui-components/demo.html` в браузере

3. Тест скомпилированных компонентов:
   Откройте `test-ce-prefix.html` в браузере

## TypeScript поддержка

Типы обновлены для поддержки нового префикса:
```typescript
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'ce-base-button': {
        variant?: 'primary' | 'secondary' | 'danger'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        onClick?: (event: MouseEvent) => void
      }
    }
  }
}
```

## Что не изменилось

- API компонентов остался прежним (props, events, styling)
- Структура проекта не изменилась
- Сборочные скрипты работают без изменений
