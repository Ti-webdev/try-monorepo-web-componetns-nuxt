<template>
  <div class="web-components-demo-wrapper">
    <h2>Интерактивная демонстрация Web Components</h2>
    
    <div class="demo-section">
      <h3>Тестируем различные конфигурации BaseButton:</h3>
      
      <div class="control-panel">
        <div class="controls">
          <label>
            Вариант:
            <select v-model="selectedVariant">
              <option value="primary">Primary</option>
              <option value="secondary">Secondary</option>
              <option value="danger">Danger</option>
            </select>
          </label>
          
          <label>
            Размер:
            <select v-model="selectedSize">
              <option value="sm">Small</option>
              <option value="md">Medium</option>
              <option value="lg">Large</option>
            </select>
          </label>
          
          <label>
            <input type="checkbox" v-model="isDisabled">
            Заблокировать
          </label>
        </div>

        <div class="live-demo">
          <ce-base-button 
            :variant="selectedVariant"
            :size="selectedSize"
            :disabled="isDisabled"
            @click="handleDemoClick"
          >
            {{ buttonText }}
          </ce-base-button>
        </div>
      </div>

      <div class="event-log" v-if="clickEvents.length > 0">
        <h4>Лог событий:</h4>
        <ul>
          <li v-for="(event, index) in clickEvents" :key="index">
            {{ event }}
          </li>
        </ul>
        <button @click="clearLog" class="clear-btn">Очистить лог</button>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue'

export default {
  name: 'WebComponentsDemo',
  setup() {
    const selectedVariant = ref('primary')
    const selectedSize = ref('md')
    const isDisabled = ref(false)
    const clickEvents = ref([])

    const buttonText = computed(() => {
      return `${selectedVariant.value} (${selectedSize.value})`
    })

    const handleDemoClick = () => {
      const timestamp = new Date().toLocaleTimeString()
      const eventText = `[${timestamp}] Клик по кнопке: ${selectedVariant.value}, размер: ${selectedSize.value}`
      clickEvents.value.unshift(eventText)
      
      // Ограничиваем количество событий в логе
      if (clickEvents.value.length > 10) {
        clickEvents.value = clickEvents.value.slice(0, 10)
      }
    }

    const clearLog = () => {
      clickEvents.value = []
    }

    return {
      selectedVariant,
      selectedSize,
      isDisabled,
      clickEvents,
      buttonText,
      handleDemoClick,
      clearLog
    }
  }
}
</script>

<style scoped>
.web-components-demo-wrapper {
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin: 20px 0;
}

.web-components-demo-wrapper h2 {
  color: #2c3e50;
  margin: 0 0 20px 0;
  font-size: 1.5rem;
}

.demo-section h3 {
  color: #42b883;
  margin: 0 0 20px 0;
  font-size: 1.2rem;
}

.control-panel {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  align-items: start;
}

.controls {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.controls label {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-weight: 500;
  color: #2c3e50;
}

.controls select {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.controls input[type="checkbox"] {
  width: auto;
  margin-right: 8px;
}

.live-demo {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 120px;
  background: #f8f9fa;
  border: 2px dashed #e9ecef;
  border-radius: 8px;
}

.event-log {
  grid-column: 1 / -1;
  margin-top: 30px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  border: 1px solid #e9ecef;
}

.event-log h4 {
  margin: 0 0 15px 0;
  color: #2c3e50;
}

.event-log ul {
  list-style: none;
  padding: 0;
  margin: 0 0 15px 0;
  max-height: 200px;
  overflow-y: auto;
}

.event-log li {
  padding: 8px 12px;
  background: white;
  border: 1px solid #dee2e6;
  border-radius: 4px;
  margin-bottom: 5px;
  font-family: monospace;
  font-size: 14px;
  color: #495057;
}

.clear-btn {
  background: #6c757d;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.clear-btn:hover {
  background: #5a6268;
}

@media (max-width: 768px) {
  .control-panel {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}
</style>
