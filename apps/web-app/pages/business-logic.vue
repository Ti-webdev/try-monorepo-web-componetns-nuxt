<template>
  <div class="business-logic-page">
    <h1 class="text-3xl font-bold text-center mb-8">Демонстрация бизнес-логики в Nuxt 3</h1>
    
    <!-- Секция аутентификации -->
    <div class="section">
      <h2 class="text-2xl font-semibold mb-4">Аутентификация</h2>
      
      <div v-if="!isLoggedIn" class="auth-form">
        <div class="form-group">
          <label class="block text-sm font-medium mb-2">Email:</label>
          <input 
            v-model="loginForm.email" 
            type="email" 
            placeholder="admin@example.com"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div class="form-group">
          <label class="block text-sm font-medium mb-2">Пароль:</label>
          <input 
            v-model="loginForm.password" 
            type="password" 
            placeholder="password123"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <button 
          @click="handleLogin" 
          :disabled="isLoading"
          class="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {{ isLoading ? 'Вход...' : 'Войти' }}
        </button>
        
        <div v-if="error" class="error text-red-600 font-medium mt-2">{{ error }}</div>
      </div>
      
      <div v-else class="user-info bg-green-100 p-4 rounded-md border border-green-300">
        <p class="mb-2">Добро пожаловать, <strong>{{ userName }}</strong>!</p>
        <p class="mb-2">Роль: <strong>{{ userRole }}</strong></p>
        <p class="mb-4">Email: <strong>{{ userEmail }}</strong></p>
        
        <button 
          @click="handleLogout"
          class="bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700"
        >
          Выйти
        </button>
      </div>
    </div>
    
    <!-- Секция пользователей -->
    <div class="section">
      <h2 class="text-2xl font-semibold mb-4">Управление пользователями</h2>
      
      <button 
        @click="loadUsers" 
        :disabled="userStore.isLoading"
        class="bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed mb-4"
      >
        {{ userStore.isLoading ? 'Загрузка...' : 'Загрузить пользователей' }}
      </button>
      
      <div v-if="userStore.users.length > 0" class="users-list">
        <h3 class="text-lg font-medium mb-3">Список пользователей:</h3>
        <div v-for="user in userStore.users" :key="user.id" class="user-item bg-white p-3 rounded-md border border-gray-200 mb-2">
          <strong>{{ user.name }}</strong> ({{ user.email }}) - {{ user.role }}
        </div>
      </div>
    </div>
    
    <!-- Секция настроек приложения -->
    <div class="section">
      <h2 class="text-2xl font-semibold mb-4">Настройки приложения</h2>
      
      <div class="settings space-y-4">
        <div class="setting-item flex items-center gap-4">
          <label class="min-w-[120px] font-medium">Тема:</label>
          <select 
            v-model="appStore.theme" 
            @change="appStore.setTheme($event.target.value)"
            class="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="light">Светлая</option>
            <option value="dark">Темная</option>
            <option value="system">Системная</option>
          </select>
        </div>
        
        <div class="setting-item flex items-center gap-4">
          <label class="min-w-[120px] font-medium">Язык:</label>
          <select 
            v-model="appStore.language" 
            @change="appStore.setLanguage($event.target.value)"
            class="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="ru">Русский</option>
            <option value="en">English</option>
          </select>
        </div>
        
        <div class="setting-item flex items-center gap-4">
          <label class="min-w-[120px] font-medium">Боковая панель:</label>
          <button 
            @click="appStore.toggleSidebar"
            class="bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700"
          >
            {{ appStore.sidebarCollapsed ? 'Развернуть' : 'Свернуть' }}
          </button>
        </div>
      </div>
      
      <button 
        @click="addTestNotification"
        class="bg-yellow-600 text-white py-2 px-4 rounded-md hover:bg-yellow-700 mt-4"
      >
        Добавить уведомление
      </button>
      
      <div v-if="appStore.activeNotifications.length > 0" class="notifications mt-4">
        <h3 class="text-lg font-medium mb-3">Уведомления:</h3>
        <div v-for="notification in appStore.activeNotifications" :key="notification.id" 
             :class="['notification p-3 rounded-md mb-2 relative', getNotificationClasses(notification.type)]">
          <strong>{{ notification.title }}</strong>
          <p class="mt-1">{{ notification.message }}</p>
          <button 
            @click="appStore.removeNotification(notification.id)"
            class="absolute top-2 right-2 text-gray-600 hover:text-gray-800"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
    
    <!-- Секция утилит -->
    <div class="section">
      <h2 class="text-2xl font-semibold mb-4">Утилиты</h2>
      
      <div class="utils-demo space-y-4">
        <div class="util-item bg-white p-3 rounded-md border border-gray-200">
          <strong>Форматирование даты:</strong>
          {{ formatDate(new Date()) }}
        </div>
        
        <div class="util-item bg-white p-3 rounded-md border border-gray-200">
          <strong>Форматирование валюты:</strong>
          {{ formatCurrency(1234.56) }}
        </div>
        
        <div class="util-item bg-white p-3 rounded-md border border-gray-200">
          <strong>Валидация email:</strong>
          <input 
            v-model="testEmail" 
            placeholder="test@example.com"
            class="ml-2 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <span :class="['ml-2 font-medium', { 'text-green-600': isEmailValid, 'text-red-600': !isEmailValid }]">
            {{ isEmailValid ? '✓ Валидный' : '✗ Невалидный' }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Composition API в Nuxt 3
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@business/stores'
import { useUserStore } from '@business/stores'
import { useAppStore } from '@business/stores'
import { formatters, validators } from '@business/utils'

// Stores
const authStore = useAuthStore()
const userStore = useUserStore()
const appStore = useAppStore()

// Реактивные данные
const loginForm = ref({
  email: 'admin@example.com',
  password: 'password123'
})

const testEmail = ref('test@example.com')

// Вычисляемые свойства
const user = computed(() => authStore.user)
const token = computed(() => authStore.token)
const isAuthenticated = computed(() => authStore.isAuthenticated)
const isLoading = computed(() => authStore.isLoading)
const error = computed(() => authStore.error)

const isLoggedIn = computed(() => authStore.isLoggedIn)
const userRole = computed(() => authStore.userRole)
const isAdmin = computed(() => authStore.isAdmin)
const isModerator = computed(() => authStore.isModerator)
const userName = computed(() => authStore.userName)
const userEmail = computed(() => authStore.userEmail)

const isEmailValid = computed(() => validators.email(testEmail.value))

// Методы
const handleLogin = async () => {
  const result = await authStore.login(loginForm.value)
  if (result.success) {
    appStore.addNotification({
      type: 'success',
      title: 'Успех!',
      message: 'Вы успешно вошли в систему',
      duration: 3000
    })
  }
}

const handleLogout = () => {
  authStore.logout()
  appStore.addNotification({
    type: 'info',
    title: 'Выход',
    message: 'Вы вышли из системы',
    duration: 3000
  })
}

const loadUsers = () => {
  userStore.loadUsers()
}

const addTestNotification = () => {
  appStore.addNotification({
    type: 'info',
    title: 'Тестовое уведомление',
    message: 'Это тестовое уведомление для демонстрации',
    duration: 5000
  })
}

const formatDate = (date) => {
  return formatters.date(date)
}

const formatCurrency = (amount) => {
  return formatters.currency(amount)
}

const getNotificationClasses = (type) => {
  const classes = {
    success: 'bg-green-100 border border-green-300 text-green-800',
    error: 'bg-red-100 border border-red-300 text-red-800',
    warning: 'bg-yellow-100 border border-yellow-300 text-yellow-800',
    info: 'bg-blue-100 border border-blue-300 text-blue-800'
  }
  return classes[type] || classes.info
}

// Инициализация при монтировании
onMounted(() => {
  authStore.initialize()
  userStore.initialize()
  appStore.initialize()
})
</script>

<style scoped>
.business-logic-page {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.section {
  margin-bottom: 30px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #f9fafb;
}

.form-group {
  margin-bottom: 15px;
}

.error {
  color: #dc2626;
  font-weight: 500;
}

.user-info {
  background: #d1fae5;
  padding: 15px;
  border-radius: 4px;
  border: 1px solid #a7f3d0;
}

.users-list {
  margin-top: 15px;
}

.user-item {
  padding: 8px;
  margin: 5px 0;
  background: white;
  border-radius: 4px;
  border: 1px solid #e5e7eb;
}

.settings {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.setting-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.notifications {
  margin-top: 15px;
}

.notification {
  padding: 10px;
  margin: 5px 0;
  border-radius: 4px;
  position: relative;
}

.utils-demo {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.util-item {
  padding: 10px;
  background: white;
  border-radius: 4px;
  border: 1px solid #e5e7eb;
}
</style>
