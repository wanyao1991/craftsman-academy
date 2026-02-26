import Vue from 'vue'
import Router from 'vue-router'
import MainHome from '@/views/MainHome.vue' // PC端
import MainHomeMobile from '@/views/MainHomeMobile.vue' // 移动端

Vue.use(Router)

// 定义路由白名单：无需登录即可访问的页面路径
const whiteList = ['/', '/mobile', '/login', '/register'] // 新增/mobile到白名单

const router = new Router({
    mode: 'history',
    routes: [
        {
            path: '/',
            name: 'MainHome',
            component: MainHome,
            // meta: { isPc: true } // 标记PC端页面
        },
        {
            path: '/mobile',
            name: 'MainHomeMobile',
            component: MainHomeMobile,
            // meta: { isMobile: true} // 标记移动端页面
        },
        {
            path: '/login',
            name: 'LoginPage',
            component: () => import('@/views/LoginPage.vue'),
            meta: {
                hideHeader: true // 标记此页面需要隐藏顶部导航栏
            }
        },
        // {
        //   path: '/register',
        //   name: 'RegisterPage',
        //   component: () => import('@/views/RegisterPage.vue'),
        //   meta: { hideHeader: true }
        // },
        // {
        //   path: '/video-course',
        //   name: 'VideoCourse',
        //   component: () => import('@/views/VideoCourse.vue')
        // }
    ]
})

// 全局前置路由守卫
router.beforeEach((to, from, next) => {
    // 判断是否为移动端路由（路径以/mobile开头）
    const isMobileRoute = to.path.startsWith('/mobile')
    if (isMobileRoute) {
        // 动态给路由元信息添加 hideHeader: true
        to.meta.hideHeader = true
    }

    const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
    if (to.path === '/' && isMobileDevice) {
        next('/mobile')
        return
    }

    const token = localStorage.getItem('token')

    if (whiteList.includes(to.path) || to.path.startsWith('/mobile')) {
        next()
    } else {
        token ? next() : next({ path: '/login', query: { redirect: to.fullPath } })
    }
})

export default router