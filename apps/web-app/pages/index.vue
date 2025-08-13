<template>
  <div class="min-h-screen bg-gray-50 py-12">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <h1 class="text-4xl font-bold text-gray-900 mb-8">
          Добро пожаловать в Nuxt 3 Монорепозиторий
        </h1>
        <p class="text-xl text-gray-600 mb-12">
          Этот проект демонстрирует организацию монорепозитория с Nuxt 3 приложениями и общими компонентами
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        <div class="bg-white rounded-lg shadow-md p-6">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">🏗️ Структура проекта</h3>
          <p class="text-gray-600 mb-4">
            Организованная структура с папками apps/ для приложений и shared/ для общих библиотек
          </p>
          <div class="text-sm text-gray-500">
            <code>apps/web-app/</code><br>
            <code>shared/ui-components/</code>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-md p-6">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">⚡ Быстрая разработка</h3>
          <p class="text-gray-600 mb-4">
            Используйте pnpm workspaces для эффективного управления зависимостями
          </p>
          <div class="text-sm text-gray-500">
            <code>pnpm install</code><br>
            <code>pnpm dev</code>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-md p-6">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">🎨 Общие компоненты</h3>
          <p class="text-gray-600 mb-4">
            Переиспользуемые UI компоненты доступны во всех приложениях
          </p>
          <div class="text-sm text-gray-500">
            <code>@shared/ui-components</code>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow-md p-8">
        <h2 class="text-2xl font-bold text-gray-900 mb-6">Монорепозиторий готов к использованию!</h2>
        <div class="space-y-4">
          <p class="text-gray-600">
            ✅ Настроен pnpm workspace для управления зависимостями
          </p>
          <p class="text-gray-600">
            ✅ Создана структура папок apps/ и shared/
          </p>
          <p class="text-gray-600">
            ✅ Настроен TypeScript и ESLint
          </p>
          <p class="text-gray-600">
            ✅ Создан пример Nuxt 3 приложения
          </p>
          <p class="text-gray-600">
            ✅ Создана библиотека общих UI компонентов
          </p>
        </div>

        <div class="mt-6 p-4 bg-blue-100 border border-blue-300 rounded-md">
          <h3 class="font-semibold text-blue-800 mb-2">Следующие шаги:</h3>
          <ul class="text-blue-700 space-y-1">
            <li>• Начните разработку, добавляя новые страницы в apps/web-app/pages/</li>
            <li>• Создавайте переиспользуемые компоненты в shared/ui-components/</li>
            <li>• Добавляйте новые приложения в папку apps/</li>
            <li>• Используйте общие компоненты через импорты</li>
          </ul>
          
          <div class="mt-4 space-y-2">
            <NuxtLink 
              to="/components" 
              class="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Посмотреть демонстрацию компонентов →
            </NuxtLink>
            
            <br>
            
            <NuxtLink 
              to="/business-logic" 
              class="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
            >
              Демонстрация бизнес-логики →
            </NuxtLink>
          </div>
        </div>
      </div>

      <div class="mt-12 text-center">
        <p class="text-gray-600">
          Начните разработку, редактируя файлы в <code class="bg-gray-200 px-2 py-1 rounded text-sm">apps/web-app/</code>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Nuxt 3 Монорепозиторий',
  meta: [
    { name: 'description', content: 'Пример монорепозитория с Nuxt 3 и общими компонентами' }
  ]
})
</script>