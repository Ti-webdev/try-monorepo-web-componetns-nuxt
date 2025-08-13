<template>
  <div class="business-logic-demo">
    <h2>Демонстрация бизнес-логики в Vue 2</h2>
    
    <!-- Секция аутентификации -->
    <div class="section">
      <h3>Аутентификация</h3>
      
      <div v-if="!isLoggedIn" class="auth-form">
        <div class="form-group">
          <label>Email:</label>
          <input v-model="loginForm.email" type="email" placeholder="admin@example.com" />
        </div>
        
        <div class="form-group">
          <label>Пароль:</label>
          <input v-model="loginForm.password" type="password" placeholder="password123" />
        </div>
        
        <button @click="handleLogin" :disabled="isLoading">
          {{ isLoading ? 'Вход...' : 'Войти' }}
        </button>
        
        <div v-if="error" class="error">{{ error }}</div>
      </div>
      
      <div v-else class="user-info">
        <p>Добро пожаловать, <strong>{{ userName }}</strong>!</p>
        <p>Роль: <strong>{{ userRole }}</strong></p>
        <p>Email: <strong>{{ userEmail }}</strong></p>
        
        <button @click="handleLogout">Выйти</button>
      </div>
    </div>
    
    <!-- Секция пользователей -->
    <div class="section">
      <h3>Управление пользователями</h3>
      
      <button @click="loadUsers" :disabled="userStore.isLoading">
        {{ userStore.isLoading ? 'Загрузка...' : 'Загрузить пользователей' }}
      </button>
      
      <div v-if="userStore.users.length > 0" class="users-list">
        <h4>Список пользователей:</h4>
        <div v-for="user in userStore.users" :key="user.id" class="user-item">
          <strong>{{ user.name }}</strong> ({{ user.email }}) - {{ user.role }}
        </div>
      </div>
    </div>
    
    <!-- Секция настроек приложения -->
    <div class="section">
      <h3>Настройки приложения</h3>
      
      <div class="settings">
        <div class="setting-item">
          <label>Тема:</label>
          <select v-model="theme">
            <option value="light">Светлая</option>
            <option value="dark">Темная</option>
            <option value="system">Системная</option>
          </select>
        </div>
        
        <div class="setting-item">
          <label>Язык:</label>
          <select v-model="language">
            <option value="ru">Русский</option>
            <option value="en">English</option>
          </select>
        </div>
        
        <div class="setting-item">
          <label>Боковая панель:</label>
          <button @click="handleToggleSidebar">
            {{ sidebarCollapsed ? 'Развернуть' : 'Свернуть' }}
          </button>
        </div>
      </div>
      
      <button @click="addTestNotification">Добавить уведомление</button>
      
      <div v-if="activeNotifications.length > 0" class="notifications">
        <h4>Уведомления:</h4>
        <div v-for="notification in activeNotifications" :key="notification.id" 
             :class="['notification', `notification-${notification.type}`]">
          <strong>{{ notification.title }}</strong>
          <p>{{ notification.message }}</p>
          <button @click="handleRemoveNotification(notification.id)">✕</button>
        </div>
      </div>
    </div>
    
    <!-- Секция утилит -->
    <div class="section">
      <h3>Утилиты</h3>
      
      <div class="utils-demo">
        <div class="util-item">
          <strong>Форматирование даты:</strong>
          {{ formatDate(new Date()) }}
        </div>
        
        <div class="util-item">
          <strong>Форматирование валюты:</strong>
          {{ formatCurrency(1234.56) }}
        </div>
        
        <div class="util-item">
          <strong>Валидация email:</strong>
          <input v-model="testEmail" placeholder="test@example.com" />
          <span :class="['validation', { valid: isEmailValid, invalid: !isEmailValid }]">
            {{ isEmailValid ? '✓ Валидный' : '✗ Невалидный' }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'pinia'
import { useAuthStore } from '@shared/business-logic/stores'
import { useUserStore } from '@shared/business-logic/stores'
import { useAppStore } from '@shared/business-logic/stores'
import { formatters, validators } from '@shared/business-logic/utils'

export default {
  name: 'BusinessLogicDemo',
  
  data() {
    return {
      loginForm: {
        email: 'admin@example.com',
        password: 'password123'
      },
      testEmail: 'test@example.com'
    }
  },
  
  computed: {
    // Маппинг состояния из auth store
    ...mapState(useAuthStore, ['isLoading', 'error']),
    
    // Маппинг геттеров из auth store
    ...mapGetters(useAuthStore, ['isLoggedIn', 'userName', 'userRole', 'userEmail']),
    
    // Маппинг состояния из user store
    ...mapState(useUserStore, ['users']),
    
    // Маппинг состояния из app store
    ...mapState(useAppStore, ['sidebarCollapsed', 'activeNotifications']),
    
    // Computed свойства с getter и setter для theme и language
    theme: {
      get() {
        return this.appStore.theme
      },
      set(value) {
        this.appStore.setTheme(value)
      }
    },
    
    language: {
      get() {
        return this.appStore.language
      },
      set(value) {
        this.appStore.setLanguage(value)
      }
    },
    
    // Валидация email
    isEmailValid() {
      return validators.email(this.testEmail)
    }
  },
  
  created() {
    // Получаем экземпляры stores
    this.authStore = useAuthStore()
    this.userStore = useUserStore()
    this.appStore = useAppStore()
  },
  
  methods: {
    // Обработка входа
    async handleLogin() {
      const result = await this.authStore.login(this.loginForm)
      if (result.success) {
        this.appStore.addNotification({
          type: 'success',
          title: 'Успех!',
          message: 'Вы успешно вошли в систему',
          duration: 3000
        })
      }
    },
    
    // Обработка выхода
    handleLogout() {
      this.authStore.logout()
      this.appStore.addNotification({
        type: 'info',
        title: 'Выход',
        message: 'Вы вышли из системы',
        duration: 3000
      })
    },
    
    // Добавление тестового уведомления
    addTestNotification() {
      this.appStore.addNotification({
        type: 'info',
        title: 'Тестовое уведомление',
        message: 'Это тестовое уведомление для демонстрации',
        duration: 5000
      })
    },
    
    // Форматирование даты
    formatDate(date) {
      return formatters.date(date)
    },
    
    // Форматирование валюты
    formatCurrency(amount) {
      return formatters.currency(amount)
    },
    

    
    handleToggleSidebar() {
      this.appStore.toggleSidebar()
    },
    
    handleRemoveNotification(id) {
      this.appStore.removeNotification(id)
    },
    
    // Инициализация auth store
    initialize() {
      this.authStore.initialize()
    },
    
    // Загрузка пользователей
    async loadUsers() {
      await this.userStore.loadUsers()
    }
  },
  
  mounted() {
    // Инициализация stores
    this.initialize()
    this.loadUsers()
    this.appStore.initialize()
  }
}
</script>

<style scoped>
.business-logic-demo {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.section {
  margin-bottom: 30px;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: #f9f9f9;
}

.section h3 {
  margin-top: 0;
  color: #333;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.form-group label {
  font-weight: bold;
}

.form-group input {
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  padding: 10px 20px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

button:hover {
  background: #0056b3;
}

button:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.error {
  color: #dc3545;
  font-weight: bold;
}

.user-info {
  background: #d4edda;
  padding: 15px;
  border-radius: 4px;
  border: 1px solid #c3e6cb;
}

.users-list {
  margin-top: 15px;
}

.user-item {
  padding: 8px;
  margin: 5px 0;
  background: white;
  border-radius: 4px;
  border: 1px solid #ddd;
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

.setting-item label {
  min-width: 120px;
  font-weight: bold;
}

.setting-item select {
  padding: 5px;
  border: 1px solid #ccc;
  border-radius: 4px;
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

.notification-success {
  background: #d4edda;
  border: 1px solid #c3e6cb;
  color: #155724;
}

.notification-error {
  background: #f8d7da;
  border: 1px solid #f5c6cb;
  color: #721c24;
}

.notification-warning {
  background: #fff3cd;
  border: 1px solid #ffeaa7;
  color: #856404;
}

.notification-info {
  background: #d1ecf1;
  border: 1px solid #bee5eb;
  color: #0c5460;
}

.notification button {
  position: absolute;
  top: 5px;
  right: 5px;
  padding: 2px 6px;
  background: rgba(0, 0, 0, 0.2);
  border: none;
  border-radius: 3px;
  cursor: pointer;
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
  border: 1px solid #ddd;
}

.validation {
  margin-left: 10px;
  font-weight: bold;
}

.validation.valid {
  color: #28a745;
}

.validation.invalid {
  color: #dc3545;
}
</style>
