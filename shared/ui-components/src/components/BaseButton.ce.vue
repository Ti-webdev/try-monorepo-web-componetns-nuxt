<template>
  <button 
    :class="buttonClasses"
    :disabled="disabled"
    @click.stop="$emit('click', $event)"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  variant?: 'primary' | 'secondary' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const buttonClasses = computed(() => {
  const baseClasses = 'ui-button'
  const variantClass = `ui-button--${props.variant}`
  const sizeClass = `ui-button--${props.size}`
  const disabledClass = props.disabled ? 'ui-button--disabled' : ''
  
  return [baseClasses, variantClass, sizeClass, disabledClass].filter(Boolean).join(' ')
})
</script>

<style scoped>
.ui-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 0.375rem;
  font-weight: 500;
  transition: all 0.2s ease-in-out;
  border: none;
  cursor: pointer;
  font-family: inherit;
}

.ui-button:focus {
  outline: none;
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.5);
}

/* Variants */
.ui-button--primary {
  background-color: #2563eb;
  color: white;
}

.ui-button--primary:hover:not(.ui-button--disabled) {
  background-color: #1d4ed8;
}

.ui-button--secondary {
  background-color: #e5e7eb;
  color: #374151;
}

.ui-button--secondary:hover:not(.ui-button--disabled) {
  background-color: #d1d5db;
}

.ui-button--danger {
  background-color: #dc2626;
  color: white;
}

.ui-button--danger:hover:not(.ui-button--disabled) {
  background-color: #b91c1c;
}

/* Sizes */
.ui-button--sm {
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
}

.ui-button--md {
  padding: 0.5rem 1rem;
  font-size: 1rem;
}

.ui-button--lg {
  padding: 0.75rem 1.5rem;
  font-size: 1.125rem;
}

/* Disabled state */
.ui-button--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>

