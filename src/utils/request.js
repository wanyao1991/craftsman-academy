import axios from 'axios'
import { Message } from 'element-ui' // 需先引入Element UI（可选）
import store from '@/store' // 引入store获取登录状态

// 创建axios实例
const service = axios.create({
    baseURL: process.env.VUE_APP_BASE_API || '/api', // 接口基础地址（可在.env配置）
    timeout: 10000, // 请求超时时间
    headers: {
        'Content-Type': 'application/json;charset=utf-8'
    }
})

// 请求拦截器：添加Token、处理请求前逻辑
service.interceptors.request.use(
    config => {
        // 从store中获取token，添加到请求头（登录后携带）
        if (store.getters.token) {
            config.headers.Authorization = `Bearer ${store.getters.token}`
        }
        return config
    },
    error => {
        console.error('请求拦截错误：', error)
        return Promise.reject(error)
    }
)

// 响应拦截器：统一处理返回结果、错误提示
service.interceptors.response.use(
    response => {
        const res = response.data
        // 假设后端返回格式：{code: 200, msg: '成功', data: {}}
        if (res.code !== 200) {
            // 错误提示（用Element UI的Message组件）
            Message({
                message: res.msg || '请求失败',
                type: 'error',
                duration: 3 * 1000
            })

            // 特殊码处理：比如token过期
            if (res.code === 401) {
                // 清除登录状态，跳转到登录页
                store.dispatch('user/logout')
                // 这里可补充路由跳转：window.location.href = '/login'
            }
            return Promise.reject(new Error(res.msg || 'Error'))
        } else {
            return res // 成功则返回数据
        }
    },
    error => {
        console.error('响应拦截错误：', error)
        Message({
            message: error.message || '服务器错误',
            type: 'error',
            duration: 3 * 1000
        })
        return Promise.reject(error)
    }
)

export default service