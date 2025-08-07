# UI Components - Web Components

Эта библиотека компонентов теперь поддерживает компиляцию в **Web Components** для использования в любых веб-проектах, независимо от фреймворка.

## Что такое Web Components?

Web Components позволяют создавать переиспользуемые пользовательские элементы, которые работают во всех современных браузерах без привязки к конкретному фреймворку.

## Сборка

```bash
# Сборка web components
pnpm run build

# Результат сборки в папке dist/
# - ui-components.es.js (ES модули)
# - ui-components.umd.js (UMD формат)
```

## Использование

### В HTML (статический сайт)

```html
<!DOCTYPE html>
<html>
<head>
    <title>Мой сайт</title>
</head>
<body>
    <!-- Ваш контент -->
    <ui-base-button variant="primary">Кнопка</ui-base-button>
    <ui-base-button variant="secondary" size="lg">Большая кнопка</ui-base-button>

    <!-- Подключение компонентов -->
    <script type="module" src="./ui-components.es.js"></script>
</body>
</html>
```

### В React

```jsx
// В React компонентах можно использовать как обычные HTML элементы
function MyComponent() {
  return (
    <div>
      <ui-base-button 
        variant="primary" 
        onClick={(e) => console.log('Clicked!')}
      >
        React + Web Components
      </ui-base-button>
    </div>
  );
}

// Подключить в index.js или App.js
import './ui-components.es.js';
```

### В Angular

```typescript
// app.module.ts
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@NgModule({
  // ...
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppModule { }

// main.ts
import './ui-components.es.js';
```

```html
<!-- component.html -->
<ui-base-button variant="primary" (click)="handleClick()">
  Angular + Web Components
</ui-base-button>
```

### В Vanilla JavaScript

```javascript
// Импорт
import './ui-components.es.js';

// Создание элементов программно
const button = document.createElement('ui-base-button');
button.setAttribute('variant', 'primary');
button.textContent = 'Динамическая кнопка';
button.addEventListener('click', () => {
    console.log('Кнопка нажата!');
});

document.body.appendChild(button);
```

## Доступные компоненты

### `<ui-base-button>`

Универсальная кнопка с различными вариантами оформления.

**Атрибуты:**
- `variant` - стиль кнопки: `primary` | `secondary` | `danger` (по умолчанию: `primary`)
- `size` - размер: `sm` | `md` | `lg` (по умолчанию: `md`) 
- `disabled` - отключена ли кнопка (булево значение)

**События:**
- `click` - клик по кнопке

**Примеры:**

```html
<!-- Основные варианты -->
<ui-base-button variant="primary">Primary</ui-base-button>
<ui-base-button variant="secondary">Secondary</ui-base-button>
<ui-base-button variant="danger">Danger</ui-base-button>

<!-- Размеры -->
<ui-base-button size="sm">Маленькая</ui-base-button>
<ui-base-button size="md">Средняя</ui-base-button>
<ui-base-button size="lg">Большая</ui-base-button>

<!-- Отключенная -->
<ui-base-button disabled>Отключена</ui-base-button>

<!-- С обработчиком событий -->
<ui-base-button id="my-btn" variant="primary">Кликни меня</ui-base-button>
<script>
document.getElementById('my-btn').addEventListener('click', (e) => {
    alert('Кнопка нажата!');
});
</script>
```

## Тестирование

Откройте файл `test-built.html` в браузере для просмотра всех доступных компонентов и их вариантов.

## Структура проекта

```
shared/ui-components/
├── src/
│   ├── components/
│   │   ├── BaseButton.vue          # Исходный Vue компонент
│   │   └── BaseButton.ce.vue       # Версия для web components
│   ├── index.ts                    # Экспорт для Vue проектов  
│   └── web-components.ts           # Экспорт web components
├── dist/                           # Скомпилированные файлы
│   ├── ui-components.es.js
│   └── ui-components.umd.js
├── vite.config.ts                  # Конфигурация сборки
├── demo.html                       # Демо для разработки
└── test-built.html                 # Тест скомпилированных компонентов
```

## Интеграция в монорепозиторий

Для использования в других приложениях монорепозитория:

```bash
# Из корня монорепозитория
pnpm --filter @shared/ui-components build

# Компоненты будут доступны в ./shared/ui-components/dist/
```

В package.json приложения можно ссылаться на локальную сборку:

```json
{
  "dependencies": {
    "@shared/ui-components": "workspace:*"
  }
}
```

Затем импортировать web components:

```javascript
import '@shared/ui-components/web-components';
```

## Преимущества Web Components

1. **Независимость от фреймворка** - работают везде
2. **Инкапсуляция стилей** - изолированные CSS стили
3. **Стандартный API** - используют браузерные стандарты
4. **Переиспользование** - один компонент для всех проектов
5. **Постепенная миграция** - можно внедрять поэтапно

