// Token的key名
const TOKEN_KEY = 'WPS_TOKEN'

// 设置Token
export function setToken(token) {
    return localStorage.setItem(TOKEN_KEY, token)
}

// 获取Token
export function getToken() {
    return localStorage.getItem(TOKEN_KEY)
}

// 移除Token
export function removeToken() {
    return localStorage.removeItem(TOKEN_KEY)
}