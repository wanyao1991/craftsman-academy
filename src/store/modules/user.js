// src/store/modules/user.js
import request from '@/utils/request'
import { setToken, getToken, removeToken } from '@/utils/auth'

const state = {
    token: getToken() || '',
    userInfo: {}
}

const mutations = {
    SET_TOKEN: (state, token) => {
        state.token = token
    },
    SET_USER_INFO: (state, userInfo) => {
        state.userInfo = userInfo
    }
}

const actions = {
    // 登录
    login({ commit }, userData) {
        const { username, password } = userData
        return new Promise((resolve, reject) => {
            request({
                url: '/user/login',
                method: 'post',
                data: {
                    username: username.trim(),
                    password: password
                }
            }).then(response => {
                const { data } = response
                commit('SET_TOKEN', data.token)
                setToken(data.token)
                resolve()
            }).catch(error => {
                reject(error)
            })
        })
    },

    // 获取用户信息
    getUserInfo({ commit }) {
        return new Promise((resolve, reject) => {
            request({
                url: '/user/info',
                method: 'get'
            }).then(response => {
                const { data } = response
                commit('SET_USER_INFO', data)
                resolve(data)
            }).catch(error => {
                reject(error)
            })
        })
    },

    // 退出登录
    logout({ commit }) {
        return new Promise((resolve) => {
            commit('SET_TOKEN', '')
            commit('SET_USER_INFO', {})
            removeToken()
            resolve()
        })
    }
}

const getters = {
    token: state => state.token,
    userInfo: state => state.userInfo
}

export default {
    namespaced: true,
    state,
    mutations,
    actions,
    getters
}