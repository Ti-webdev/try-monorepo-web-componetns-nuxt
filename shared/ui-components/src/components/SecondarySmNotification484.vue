<template>
  <div :class="componentClasses" :style="componentStyle">
    <div class="component-header">
      <h4>SecondarySmNotification484</h4>
      <span class="component-id">#484</span>
    </div>
    <div class="component-content">
      <slot>
        Компонент SecondarySmNotification484 готов к использованию
      </slot>
    </div>
    <div class="component-actions" v-if="showActions">
      <button @click="handleClick" class="action-btn">Действие</button>
      <button @click="handleSecondary" class="action-btn secondary">Доп. действие</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  variant?: 'default' | 'outlined' | 'filled'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  showActions?: boolean
  customColor?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  size: 'md',
  disabled: false,
  showActions: true,
  customColor: '#7c3aed'
})

const emit = defineEmits<{
  click: [event: MouseEvent]
  secondary: [event: MouseEvent]
}>()

const componentClasses = computed(() => {
  const baseClasses = 'ui-component-484'
  const variantClass = `ui-component--${props.variant}`
  const sizeClass = `ui-component--${props.size}`
  const disabledClass = props.disabled ? 'ui-component--disabled' : ''
  
  return [baseClasses, variantClass, sizeClass, disabledClass].filter(Boolean).join(' ')
})

const componentStyle = computed(() => ({
  '--primary-color': props.customColor || '#7c3aed',
  '--hover-color': adjustColor(props.customColor || '#7c3aed', -20)
}))

function adjustColor(color: string, amount: number): string {
  return color + Math.floor(amount).toString(16).padStart(2, '0')
}

function handleClick(event: MouseEvent) {
  if (!props.disabled) {
    emit('click', event)
  }
}

function handleSecondary(event: MouseEvent) {
  if (!props.disabled) {
    emit('secondary', event)
  }
}
</script>

<style scoped>
.ui-component-484 {
  display: flex;
  flex-direction: column;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 1rem;
  margin: 0.5rem;
  background: white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.2s ease;
  min-height: 120px;
}

.ui-component-484:hover {
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transform: translateY(-1px);
}

.component-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid #f3f4f6;
}

.component-header h4 {
  margin: 0;
  color: var(--primary-color);
  font-size: 1rem;
  font-weight: 600;
}

.component-id {
  font-size: 0.75rem;
  color: #6b7280;
  background: #f3f4f6;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
}

.component-content {
  flex: 1;
  margin: 0.5rem 0;
  color: #374151;
  font-size: 0.875rem;
}

.component-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid #f3f4f6;
}

.action-btn {
  padding: 0.375rem 0.75rem;
  border: none;
  border-radius: 4px;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s ease;
  background: var(--primary-color);
  color: white;
}

.action-btn:hover {
  background: var(--hover-color);
}

.action-btn.secondary {
  background: #6b7280;
}

.action-btn.secondary:hover {
  background: #4b5563;
}

/* Variants */
.ui-component--outlined {
  border: 2px solid var(--primary-color);
  background: transparent;
}

.ui-component--filled {
  background: var(--primary-color);
  color: white;
  border: none;
}

.ui-component--filled .component-header h4,
.ui-component--filled .component-content {
  color: white;
}

/* Sizes */
.ui-component--sm {
  padding: 0.5rem;
  min-height: 80px;
}

.ui-component--sm .component-header h4 {
  font-size: 0.875rem;
}

.ui-component--lg {
  padding: 1.5rem;
  min-height: 160px;
}

.ui-component--lg .component-header h4 {
  font-size: 1.25rem;
}

/* Disabled state */
.ui-component--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.ui-component--disabled .action-btn {
  pointer-events: none;
}
</style>