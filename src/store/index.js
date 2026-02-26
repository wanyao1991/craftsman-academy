import Vue from 'vue'
import Vuex from 'vuex'
import user from './modules/user' // 引入登录模块

Vue.use(Vuex)

export default new Vuex.Store({
    modules: {
        user // 挂载用户模块
    }
})