<template>
  <div class="layout" >
    <!-- 固定头部：添加fixed定位 + z-index确保层级 -->
    <el-header class="wps-header" height="60px" v-if="!$route.meta.hideHeader">
      <el-row type="flex" justify="space-between" align="middle" style="height: 100%;">
        <!-- 左侧logo+导航 -->
        <el-col :span="18">
          <div class="header-left">
            <img src="https://www.wps.cn/static/web/images/logo.png" alt="工匠学院" class="wps-logo">
            <el-menu
                default-active="1"
                class="nav-list"
                mode="horizontal"
                @select="handleMenuSelect"
            >
              <el-menu-item index="1">
                <router-link to="/" class="nav-link" :class="{active: $route.name === 'MainHome'}">首页</router-link>
              </el-menu-item>
              <el-menu-item index="2">
                <router-link to="/video-course" class="nav-link" :class="{active: $route.name === 'VideoCourse'}">技巧视频</router-link>
              </el-menu-item>
              <el-menu-item index="3">
                <router-link to="/series-course" class="nav-link" :class="{active: $route.name === 'SeriesCourse'}">WPS系列课</router-link>
              </el-menu-item>
              <el-menu-item index="4">
                <a class="nav-link" href="#">技巧问答</a>
              </el-menu-item>
              <el-menu-item index="5">
                <a class="nav-link" href="#">Office图书馆</a>
              </el-menu-item>
              <el-menu-item index="6">
                <a class="nav-link" href="#">WPS大赛</a>
              </el-menu-item>
            </el-menu>
          </div>
        </el-col>

        <!-- 右侧登录按钮 -->
        <el-col :span="6" class="header-right">
          <el-button
              type="text"
              class="login-btn"
              icon="el-icon-user"
              @click="goToLogin"
          >
            登录
          </el-button>
        </el-col>
      </el-row>
    </el-header>

    <!-- 路由出口：添加padding-top，避免内容被固定头部遮挡 -->
    <div class="main-content"
         :style="{ paddingTop: $route.meta.hideHeader ? '0' : '60px' }"
    >
      <router-view />
    </div>
  </div>
</template>

<script>
export default {
  name: 'LayoutTop',
  methods: {
    handleMenuSelect(index) {
      console.log('选中导航项：', index)
    },
    goToLogin() {
      const currentPath = this.$route.fullPath
      this.$router.push({
        path: '/login',
        query: { redirect: currentPath }
      })
    }
  }
}
</script>

<style scoped>
/* 核心：固定头部样式 */
.wps-header {
  padding: 0 ;
  border-bottom: 1px solid #eee;
  position: fixed !important;
  top: 0;
  left: 0;
  right: 0;
  z-index: 999;
  background: #fff;
}


.main-content {
  padding-top: 60px;
}

.header-left {
  display: flex;
  align-items: center;
}
.wps-logo {
  height: 40px;
  margin-right: 20px;
}

.nav-list {
  border-bottom: none !important;
  height: 60px;
  line-height: 60px;
}
.nav-list >>> .el-menu-item {
  padding: 0 15px !important;
  height: 60px !important;
  line-height: 60px !important;
  font-size: 14px;
}
.nav-list >>> .el-menu-item:hover {
  background: none !important;
}
.nav-link {
  text-decoration: none;
  color: #333;
  display: block;
  width: 100%;
  height: 100%;
}
.nav-link.active {
  color: #165DFF !important;
  font-weight: 600;
}
.nav-link:hover {
  color: #165DFF !important;
}

.header-right {
  text-align: right;
}
.login-btn {
  padding: 6px 16px !important;
  border: 1px solid #165DFF !important;
  border-radius: 4px !important;
  color: #165DFF !important;
  font-size: 14px !important;
}
.login-btn:hover {
  background: #f0f7ff !important;
  border-color: #165DFF !important;
  color: #165DFF !important;
}
</style>