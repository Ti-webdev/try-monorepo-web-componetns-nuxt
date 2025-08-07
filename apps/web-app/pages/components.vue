<template>
  <div class="min-h-screen bg-gray-50 py-12">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <NuxtLink to="/" class="text-blue-600 hover:text-blue-800 mb-4 inline-block">
          ← Назад на главную
        </NuxtLink>
        <h1 class="text-4xl font-bold text-gray-900 mb-4">
          Демонстрация общих компонентов
        </h1>
        <p class="text-xl text-gray-600">
          Примеры использования компонентов из shared/ui-components
        </p>
      </div>

      <div class="bg-white rounded-lg shadow-md p-8">
        <h2 class="text-2xl font-bold text-gray-900 mb-6">BaseButton компонент</h2>
        
        <div class="space-y-8">
          <div>
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Варианты кнопок:</h3>
            <div class="flex flex-wrap gap-4">
              <BaseButton variant="primary" @click="showNotification('Primary кнопка нажата!')">
                Primary
              </BaseButton>
              <BaseButton variant="secondary" @click="showNotification('Secondary кнопка нажата!')">
                Secondary
              </BaseButton>
              <BaseButton variant="danger" @click="showNotification('Danger кнопка нажата!')">
                Danger
              </BaseButton>
            </div>
          </div>

          <div>
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Размеры кнопок:</h3>
            <div class="flex flex-wrap items-center gap-4">
              <BaseButton size="sm" @click="showNotification('Маленькая кнопка!')">
                Small
              </BaseButton>
              <BaseButton size="md" @click="showNotification('Средняя кнопка!')">
                Medium
              </BaseButton>
              <BaseButton size="lg" @click="showNotification('Большая кнопка!')">
                Large
              </BaseButton>
            </div>
          </div>

          <div>
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Состояния:</h3>
            <div class="flex flex-wrap gap-4">
              <BaseButton variant="primary">
                Активная
              </BaseButton>
              <BaseButton variant="primary" :disabled="true">
                Отключенная
              </BaseButton>
            </div>
          </div>

          <div>
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Код использования:</h3>
            <pre class="bg-gray-100 p-4 rounded-md text-sm overflow-x-auto"><code>&lt;script setup&gt;
import { BaseButton } from '../../../shared/ui-components/src'
&lt;/script&gt;

&lt;template&gt;
  &lt;BaseButton variant="primary" size="lg" @click="handleClick"&gt;
    Нажми меня
  &lt;/BaseButton&gt;
&lt;/template&gt;</code></pre>
          </div>
        </div>

        <div v-if="notification" class="mt-6 p-4 bg-blue-100 border border-blue-300 rounded-md">
          <p class="text-blue-800">{{ notification }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { BaseButton } from '../../../shared/ui-components/src'

useHead({
  title: 'Демонстрация компонентов | Nuxt 3 Монорепозиторий',
  meta: [
    { name: 'description', content: 'Демонстрация общих UI компонентов в монорепозитории' }
  ]
})

const notification = ref<string>('')

const showNotification = (message: string) => {
  notification.value = message
  setTimeout(() => {
    notification.value = ''
  }, 3000)
}
</script>
