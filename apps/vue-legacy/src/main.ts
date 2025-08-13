import Vue from 'vue'
import App from './App.vue'
import pinia from './plugins/pinia'
import './web-components'

// Инициализация Pinia
Vue.use(pinia)

// Создание приложения
new Vue({
  pinia,
  render: h => h(App)
}).$mount('#app')
