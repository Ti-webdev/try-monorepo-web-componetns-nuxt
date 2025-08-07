<template>
  <div class="hello">
    <h3>{{ msg }}</h3>
    <p>
      Это компонент HelloWorld, созданный с помощью Vue 2.7
    </p>
    <div class="links">
      <h4>Полезные ссылки:</h4>
      <ul>
        <li>
          <a href="https://v2.vuejs.org" target="_blank" rel="noopener">Vue 2 Документация</a>
        </li>
        <li>
          <a href="https://blog.vuejs.org/posts/vue-2-7-naruto.html" target="_blank" rel="noopener">Vue 2.7 "Naruto"</a>
        </li>
        <li>
          <a href="https://vitejs.dev" target="_blank" rel="noopener">Vite</a>
        </li>
      </ul>
    </div>

    <div class="features">
      <h4>Возможности Vue 2.7:</h4>
      <div class="feature-grid">
        <div class="feature">
          <h5>Composition API</h5>
          <p>Поддержка современного Composition API из Vue 3</p>
        </div>
        <div class="feature">
          <h5>&lt;script setup&gt;</h5>
          <p>Синтаксический сахар для компонентов</p>
        </div>
        <div class="feature">
          <h5>CSS v-bind</h5>
          <p>Связывание CSS переменных с данными компонента</p>
        </div>
        <div class="feature">
          <h5>defineEmits/defineProps</h5>
          <p>Лучшая типизация для TypeScript</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'HelloWorld',
  props: {
    msg: {
      type: String,
      required: true
    }
  }
})
</script>

<style scoped>
.hello {
  padding: 20px;
  text-align: left;
}

.hello h3 {
  margin: 0 0 20px;
  color: #42b883;
  font-size: 1.8rem;
}

.hello p {
  margin: 0 0 20px;
  line-height: 1.6;
  color: #666;
}

.links {
  margin: 30px 0;
}

.links h4 {
  color: #2c3e50;
  margin-bottom: 15px;
}

.links ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.links li {
  margin-bottom: 10px;
}

.links a {
  color: #42b883;
  text-decoration: none;
  font-weight: 500;
  padding: 8px 16px;
  border: 1px solid #42b883;
  border-radius: 4px;
  display: inline-block;
  transition: all 0.3s;
}

.links a:hover {
  background: #42b883;
  color: white;
}

.features {
  margin-top: 30px;
}

.features h4 {
  color: #2c3e50;
  margin-bottom: 20px;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.feature {
  padding: 20px;
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  background: white;
  transition: transform 0.2s, box-shadow 0.2s;
}

.feature:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.feature h5 {
  margin: 0 0 10px;
  color: #42b883;
  font-size: 1.1rem;
}

.feature p {
  margin: 0;
  font-size: 0.9rem;
  color: #666;
  line-height: 1.4;
}

@media (max-width: 600px) {
  .feature-grid {
    grid-template-columns: 1fr;
  }
  
  .hello h3 {
    font-size: 1.5rem;
  }
}
</style>

