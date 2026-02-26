import Vue from 'vue'
import App from './App.vue'
import router from './router' // 假设你已有路由文件
import store from './store' // 引入store
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'
import request from './utils/request' // 引入封装的axios

Vue.config.productionTip = false
Vue.use(ElementUI)

// 把axios挂载到Vue原型上，所有组件可通过this.$http调用
Vue.prototype.$http = request

new Vue({
  router,
  store, // 注入store
  render: h => h(App)
}).$mount('#app')