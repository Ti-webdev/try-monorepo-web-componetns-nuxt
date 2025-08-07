<template>
  <div id="app">
    <header class="header">
      <img alt="Vue logo" src="./assets/vue.png" />
      <h1>{{ title }}</h1>
      <p>{{ description }}</p>
    </header>

    <main class="main">
      <section class="composition-api-demo">
        <h2>Composition API Demo</h2>
        <div class="counter">
          <p>Счетчик: {{ count }}</p>
          <button @click="increment">+</button>
          <button @click="decrement">-</button>
          <button @click="reset">Сброс</button>
        </div>
      </section>

      <section class="reactive-demo">
        <h2>Реактивность</h2>
        <div class="form">
          <input 
            v-model="user.name" 
            placeholder="Имя пользователя"
            class="input"
          />
          <input 
            v-model.number="user.age" 
            type="number"
            placeholder="Возраст"
            class="input"
          />
          <textarea 
            v-model="user.bio"
            placeholder="О себе"
            class="textarea"
          ></textarea>
        </div>
      </section>
    </main>
  </div>
</template>

<script>
import { ref, reactive } from 'vue'

export default {
  name: 'App',
  setup() {
    // Реактивные данные с Composition API
    const title = ref('Vue 2.7 Legacy приложение')
    const description = ref('Демонстрация возможностей Vue 2.7 с Composition API')
    const count = ref(0)

    // Реактивный объект
    const user = reactive({
      name: 'Иван Иванов',
      age: 25,
      bio: 'Разработчик Vue.js'
    })

    // Методы
    const increment = () => {
      count.value++
    }

    const decrement = () => {
      count.value--
    }

    const reset = () => {
      count.value = 0
    }

    return {
      title,
      description,
      count,
      user,
      increment,
      decrement,
      reset
    }
  }
}
</script>

<style scoped>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin: 0;
  padding: 20px;
}

.header {
  margin-bottom: 40px;
}

.header img {
  width: 100px;
  height: 100px;
  margin-bottom: 20px;
}

.header h1 {
  font-size: 2.5rem;
  margin: 20px 0 10px;
  color: #42b883;
}

.header p {
  font-size: 1.2rem;
  color: #666;
  margin: 0;
}

.main {
  max-width: 800px;
  margin: 0 auto;
}

section {
  margin-bottom: 40px;
  padding: 20px;
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  background: #f8f9fa;
}

section h2 {
  color: #42b883;
  margin-top: 0;
  margin-bottom: 20px;
}

.counter {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;
}

.counter p {
  font-size: 1.5rem;
  font-weight: bold;
  margin: 0;
  color: #2c3e50;
}

button {
  background: #42b883;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.3s;
}

button:hover {
  background: #369870;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 15px;
  max-width: 400px;
  margin: 0 auto;
}

.input,
.textarea {
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 1rem;
  font-family: inherit;
}

.textarea {
  resize: vertical;
  min-height: 100px;
}

.input:focus,
.textarea:focus {
  outline: none;
  border-color: #42b883;
  box-shadow: 0 0 0 2px rgba(66, 184, 131, 0.2);
}

.components-demo {
  text-align: left;
}

@media (max-width: 600px) {
  .counter {
    flex-direction: column;
  }
  
  .header h1 {
    font-size: 2rem;
  }
  
  .header p {
    font-size: 1rem;
  }
}
</style>
