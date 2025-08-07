<template>
  <div class="user-card" @click="handleClick">
    <div class="avatar">
      <img :src="avatarUrl" :alt="`Аватар ${user.name}`" />
    </div>
    <div class="user-info">
      <h4 class="user-name">{{ user.name }}</h4>
      <p class="user-age">Возраст: {{ user.age }} лет</p>
      <p class="user-bio">{{ user.bio }}</p>
      <div class="user-stats">
        <span class="stat">Символов в имени: {{ nameLength }}</span>
        <span class="stat">{{ ageGroup }}</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, PropType } from 'vue'

// Определяем интерфейс для пользователя
interface User {
  name: string
  age: number
  bio: string
}

export default defineComponent({
  name: 'UserCard',
  props: {
    user: {
      type: Object as PropType<User>,
      required: true
    }
  },
  emits: ['user-clicked'],
  setup(props, { emit }) {
    // Вычисляемые свойства
    const nameLength = computed(() => props.user.name.length)

    const ageGroup = computed(() => {
      if (props.user.age < 18) return 'Несовершеннолетний'
      if (props.user.age < 30) return 'Молодой'
      if (props.user.age < 50) return 'Взрослый'
      return 'Зрелый'
    })

    const avatarUrl = computed(() => {
      // Генерируем аватар на основе имени пользователя
      const seed = encodeURIComponent(props.user.name)
      return `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&backgroundColor=transparent`
    })

    // Методы
    const handleClick = () => {
      emit('user-clicked', props.user)
    }

    return {
      nameLength,
      ageGroup,
      avatarUrl,
      handleClick
    }
  }
})
</script>

<style scoped>
.user-card {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  padding: 20px;
  border: 1px solid #e1e5e9;
  border-radius: 12px;
  background: white;
  cursor: pointer;
  transition: all 0.3s ease;
  margin: 20px 0;
}

.user-card:hover {
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
  border-color: #42b883;
}

.avatar {
  flex-shrink: 0;
}

.avatar img {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #f0f0f0;
  transition: border-color 0.3s;
}

.user-card:hover .avatar img {
  border-color: #42b883;
}

.user-info {
  flex: 1;
  text-align: left;
  min-width: 0;
}

.user-name {
  margin: 0 0 8px;
  color: #2c3e50;
  font-size: 1.3rem;
  font-weight: 600;
  word-wrap: break-word;
}

.user-age {
  margin: 0 0 12px;
  color: #666;
  font-size: 1rem;
  font-weight: 500;
}

.user-bio {
  margin: 0 0 16px;
  color: #555;
  line-height: 1.5;
  font-size: 0.95rem;
  word-wrap: break-word;
}

.user-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.stat {
  display: inline-block;
  padding: 6px 12px;
  background: #f8f9fa;
  color: #495057;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 500;
  border: 1px solid #e9ecef;
}

.user-card:hover .stat {
  background: #e8f5e8;
  border-color: #42b883;
  color: #2c3e50;
}

@media (max-width: 600px) {
  .user-card {
    flex-direction: column;
    text-align: center;
    gap: 15px;
  }
  
  .user-info {
    text-align: center;
  }
  
  .user-stats {
    justify-content: center;
  }
  
  .avatar img {
    width: 60px;
    height: 60px;
  }
  
  .user-name {
    font-size: 1.2rem;
  }
}
</style>
