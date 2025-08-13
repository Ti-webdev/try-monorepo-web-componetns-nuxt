<template>
  <div class="performance-test">
    <div class="header">
      <h1>Тест производительности: 751 Vue компонент (Nuxt 3)</h1>
      <div class="stats">
        <div class="stat">
          <span class="label">Всего компонентов:</span>
          <span class="value">{{ totalComponents }}</span>
        </div>
        <div class="stat">
          <span class="label">Время рендера:</span>
          <span class="value">{{ renderTime }}ms</span>
        </div>
        <div class="stat">
          <span class="label">FPS:</span>
          <span class="value">{{ fps }}</span>
        </div>
        <div class="stat">
          <span class="label">Показано:</span>
          <span class="value">{{ showComponents ? totalComponents : 0 }}</span>
        </div>
      </div>
      <div class="controls">
        <button @click="startTest" :disabled="isRunning" class="test-btn">
          {{ isRunning ? 'Тестирование...' : 'Запустить тест' }}
        </button>
        <button @click="toggleComponents" class="toggle-btn">
          {{ showComponents ? 'Скрыть компоненты' : 'Показать компоненты' }}
        </button>
      </div>
    </div>

    <div v-if="showComponents" class="components-grid">
      <!-- Используем динамический рендер компонентов -->
      <component
        v-for="(componentConfig, index) in componentConfigs"
        :key="index"
        :is="componentConfig.component"
        :variant="componentConfig.variant"
        :size="componentConfig.size"
        :custom-color="componentConfig.customColor"
        :show-actions="componentConfig.showActions"
        @click="handleComponentClick(componentConfig.name, $event)"
        @secondary="handleSecondaryClick(componentConfig.name, $event)"
        class="performance-component"
      >
        {{ componentConfig.name }} #{{ index + 1 }}
      </component>
    </div>

    <div v-if="!showComponents" class="placeholder">
      <p>Компоненты скрыты для улучшения производительности</p>
      <p>Всего компонентов готово к тестированию: {{ totalComponents }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
// Импортируем все компоненты из @shared/ui-components
import * as UIComponents from '@shared/ui-components'

// Извлекаем все компоненты в массив
const allComponents = Object.entries(UIComponents).map(([name, component]) => ({
  name,
  component
}))

const totalComponents = allComponents.length
const renderTime = ref(0)
const fps = ref(0)
const isRunning = ref(false)
const showComponents = ref(false)
const frameCount = ref(0)
const startTime = ref(0)

// Создаем конфигурации для всех компонентов
const componentConfigs = computed(() => {
  const variants = ['default', 'outlined', 'filled']
  const sizes = ['sm', 'md', 'lg']
  const colors = ['#2563eb', '#dc2626', '#059669', '#d97706', '#7c3aed', '#db2777', '#0891b2', '#65a30d']
  
  return allComponents.map((comp, index) => ({
    name: comp.name,
    component: comp.component,
    variant: variants[index % variants.length],
    size: sizes[index % sizes.length],
    customColor: colors[index % colors.length],
    showActions: index % 2 === 0
  }))
})

async function startTest() {
  isRunning.value = true
  renderTime.value = 0
  fps.value = 0
  
  const start = performance.now()
  showComponents.value = true
  
  // Ждем следующий кадр для точного измерения
  await nextTick()
  
  requestAnimationFrame(() => {
    renderTime.value = Math.round(performance.now() - start)
    startFPSMeasurement()
    isRunning.value = false
  })
}

function startFPSMeasurement() {
  frameCount.value = 0
  startTime.value = performance.now()
  
  const measureFrame = () => {
    frameCount.value++
    
    if (frameCount.value >= 60) {
      const elapsed = performance.now() - startTime.value
      fps.value = Math.round((frameCount.value / elapsed) * 1000)
    } else if (frameCount.value < 60) {
      requestAnimationFrame(measureFrame)
    }
  }
  
  requestAnimationFrame(measureFrame)
}

function toggleComponents() {
  showComponents.value = !showComponents.value
}

function handleComponentClick(componentName: string, event: MouseEvent) {
  console.log('Клик по компоненту: ' + componentName, event)
}

function handleSecondaryClick(componentName: string, event: MouseEvent) {
  console.log('Вторичное действие компонента: ' + componentName, event)
}
</script>

<style scoped>
.performance-test {
  @apply p-8 max-w-full mx-auto;
}

.header {
  @apply bg-gray-50 p-8 rounded-xl mb-8 shadow-lg;
}

.header h1 {
  @apply text-3xl font-bold text-gray-900 mb-6 text-center;
}

.stats {
  @apply flex justify-center gap-8 mb-6 flex-wrap;
}

.stat {
  @apply flex flex-col items-center p-4 bg-white rounded-lg shadow-sm min-w-[120px];
}

.stat .label {
  @apply text-sm text-gray-600 mb-2;
}

.stat .value {
  @apply text-2xl font-semibold text-gray-900;
}

.controls {
  @apply flex justify-center gap-4 flex-wrap;
}

.test-btn, .toggle-btn {
  @apply px-6 py-3 rounded-lg text-base font-medium cursor-pointer transition-all duration-200;
}

.test-btn {
  @apply bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed;
}

.toggle-btn {
  @apply bg-green-600 text-white hover:bg-green-700;
}

.components-grid {
  @apply grid gap-4 mt-8;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
}

.performance-component {
  @apply transition-all duration-200 hover:scale-[1.02];
}

.placeholder {
  @apply text-center py-16 px-8 text-gray-600 text-lg bg-gray-50 rounded-xl mt-8;
}

@media (max-width: 768px) {
  .performance-test {
    @apply p-4;
  }
  
  .header {
    @apply p-6;
  }
  
  .stats {
    @apply gap-4;
  }
  
  .controls {
    @apply flex-col items-center;
  }
  
  .components-grid {
    @apply grid-cols-1;
  }
}
</style>
