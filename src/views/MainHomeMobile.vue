<template>
  <div class="home-mobile">
    <!-- 顶部搜索栏：优化为 Logo + 收缩搜索框 + 登录按钮 -->
    <div class="mobile-header">
      <img src="https://www.wps.cn/static/web/images/logo.png" alt="WPS" class="mobile-logo">
      <div class="mobile-search">
        <el-input
            v-model="searchText"
            placeholder="搜索技巧/课程"
            size="small"
            prefix-icon="el-icon-search"
        ></el-input>
      </div>
      <!-- 新增右侧登录按钮 -->
      <el-button
          type="text"
          class="mobile-login-btn"
          icon="el-icon-user"
          @click="goToLogin"
      >
        登录
      </el-button>
    </div>

    <!-- 轮播Banner（用 el-carousel 替换 el-swipe） -->
    <div class="mobile-banner">
      <el-carousel height="180px" indicator-position="none">
        <el-carousel-item>
          <div class="banner-item" style="background: linear-gradient(135deg, #165DFF 0%, #4080FF 100%);">
            <h2 class="banner-title">学技巧，下班早</h2>
            <p class="banner-subtitle">WPS办公技巧一站式学习</p>
          </div>
        </el-carousel-item>
        <el-carousel-item>
          <div class="banner-item" style="background: linear-gradient(135deg, #4CAF50 0%, #81C784 100%);">
            <h2 class="banner-title">新手入门</h2>
            <p class="banner-subtitle">0基础也能轻松掌握</p>
          </div>
        </el-carousel-item>
      </el-carousel>
    </div>

    <!-- 分类标签栏（移动端横向滚动） -->
    <div class="category-scroll">
      <div class="scroll-wrap">
        <div
            class="category-item"
            v-for="(item, index) in tabList"
            :key="index"
            @click="handleTabClick(index)"
        >
          <i :class="['tab-icon', item.iconClass]"></i>
          <span>{{ item.name }}</span>
        </div>
      </div>
    </div>

    <!-- 推荐课程区（移动端单列布局） -->
    <div class="course-section">
      <div class="section-header">
        <h3 class="section-title">推荐课程</h3>
        <el-button type="text" @click="$router.push('/series-course')">更多 ></el-button>
      </div>

      <!-- 推荐Banner（移动端适配） -->
      <el-card class="recommend-banner" shadow="never">
        <div class="free-tag">免费</div>
        <h3 class="banner-desc">表格速成集训营</h3>
        <p class="banner-subdesc">快速提升数据处理效率</p>
      </el-card>

      <!-- 小课程卡片（移动端双列） -->
      <div class="small-course-list">
        <el-card
            v-for="(item, index) in smallCourseList"
            :key="index"
            class="course-card"
            shadow="hover"
            @click="$router.push({name: 'CourseDetail', params: {id: index+1}})"
        >
          <div class="card-img" :style="{ background: item.type === '表格' ? 'linear-gradient(135deg, #4CAF50 0%, #81C784 100%)' : 'linear-gradient(135deg, #2196F3 0%, #64B5F6 100%)' }"></div>
          <div class="card-info">
            <p class="card-title">{{ item.title }}</p>
            <p class="card-meta">{{ item.playCount }}万 · {{ item.duration }}</p>
          </div>
        </el-card>
      </div>
    </div>

    <!-- Office基础课（移动端单列） -->
    <div class="course-section">
      <div class="section-header">
        <h3 class="section-title">Office基础课</h3>
        <el-button type="text" @click="$router.push('/series-course')">更多 ></el-button>
      </div>

      <div class="basic-course-list">
        <el-card
            v-for="(item, index) in basicCourseList"
            :key="index"
            class="basic-card"
            shadow="never"
            :style="{ backgroundColor: item.bgColor, color: '#fff' }"
            @click="$router.push({name: 'CourseDetail', params: {id: index+10}})"
        >
          <p class="basic-card-title">{{ item.title }}</p>
          <p class="basic-card-meta">{{ item.playCount }}万 · {{ item.duration }}</p>
        </el-card>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'MainHomeMobile',
  data() {
    return {
      searchText: '',
      // 简化移动端标签（保留核心分类）
      tabList: [
        { name: '表格', iconClass: 'table-icon' },
        { name: '文字', iconClass: 'word-icon' },
        { name: '演示', iconClass: 'ppt-icon' },
        { name: 'PDF', iconClass: 'pdf-icon' },
        { name: 'WPS AI', iconClass: 'ai-icon' },
        { name: '函数', iconClass: 'formula-icon' },
        { name: '透视表', iconClass: 'pivot-icon' },
        { name: '公开课', iconClass: 'lesson-icon' },
      ],
      smallCourseList: [
        { title: "如何打印数据透视表选定区域", playCount: 13.6, duration: "01:05", type: "表格" },
        { title: "年终汇总必备办公技巧", playCount: 11.4, duration: "01:47", type: "表格" },
        { title: "文档中的表格如何绘制斜线表头", playCount: 11.5, duration: "00:50", type: "文字" },
        { title: "表格如何设置工作表", playCount: 19.1, duration: "03:51", type: "表格" },
        { title: "如何设置文档的底纹颜色", playCount: 26.6, duration: "00:37", type: "文字" },
        { title: "WPS表格常用快捷键", playCount: 68.1, duration: "00:32", type: "表格" }
      ],
      basicCourseList: [
        { title: "WPS表格新手入门", playCount: 6649.1, duration: "01:25:22", bgColor: "#009688" },
        { title: "WPS文字新手入门", playCount: 5461.8, duration: "01:48:44", bgColor: "#2196F3" },
        { title: "WPS演示新手入门", playCount: 2198.7, duration: "01:35:03", bgColor: "#F44336" },
        { title: "云文档新手入门", playCount: 376.2, duration: "23:22", bgColor: "#FFC107" },
        { title: "数据透视表实例与应用", playCount: 980.3, duration: "16:09", bgColor: "#009688" },
        { title: "WPS表格宏使用教程", playCount: 89, duration: "47:03", bgColor: "#009688" },
        { title: "WPS文字打印技巧合集", playCount: 1593.3, duration: "27:08", bgColor: "#2196F3" },
        { title: "常见邮件合并应用技巧", playCount: 180.9, duration: "18:14", bgColor: "#2196F3" },
        { title: "WPS365高等教育专题", playCount: 2, duration: "23:45:58", bgColor: "#FFC107" },
        { title: "WPS365数据处理分析", playCount: 1.8, duration: "03:13:07", bgColor: "#009688" }
      ]
    };
  },
  methods: {
    handleTabClick(index) {
      if (index === 0) {
        this.$router.push('/video-course');
      }
    },
    // 新增登录按钮点击方法
    goToLogin() {
      const currentPath = this.$route.fullPath
      this.$router.push({
        path: '/login',
        query: { redirect: currentPath }
      })
    }
  }
};
</script>

<style scoped>
/* 基础重置：适配移动端 */
.home-mobile {
  font-family: "Microsoft Yahei", sans-serif;
  color: #333;
  background: #f5f5f5;
  min-height: 100vh;
}

/* 顶部搜索栏：优化布局，添加登录按钮样式 */
.mobile-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 44px;
  background: #fff;
  display: flex;
  align-items: center;
  padding: 0 10px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  z-index: 999;
}
.mobile-logo {
  height: 28px;
  margin-right: 8px;
  flex-shrink: 0; /* 防止Logo被压缩 */
}
.mobile-search {
  flex: 1; /* 搜索框占剩余空间，但被登录按钮限制宽度，实现收缩效果 */
  margin: 0 8px;
}
.mobile-search >>> .el-input__inner {
  height: 30px;
  font-size: 14px;
  border-radius: 15px; /* 圆角优化，更贴合移动端风格 */
  padding-left: 28px; /* 适配搜索图标，避免文字重叠 */
}
/* 新增登录按钮样式 */
.mobile-login-btn {
  flex-shrink: 0; /* 防止按钮被压缩 */
  font-size: 12px;
  color: #165DFF !important;
  padding: 0 8px !important;
  margin: 0 !important;
}
.mobile-login-btn >>> .el-button__icon {
  font-size: 14px;
  margin-right: 2px;
}

/* 轮播Banner：增加顶部内边距，避免被固定头部遮挡 */
.mobile-banner {
  padding-top: 44px; /* 等于 .mobile-header 的高度 */
}
.banner-item {
  height: 180px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: #fff;
  padding: 0 20px;
  text-align: center;
}
.banner-title {
  font-size: 20px;
  margin-bottom: 8px;
}
.banner-subtitle {
  font-size: 14px;
  opacity: 0.9;
}

/* 分类标签：横向滚动（移动端核心适配） */
.category-scroll {
  background: #fff;
  padding: 10px 0;
  margin: 10px 0;
}
.scroll-wrap {
  display: flex;
  overflow-x: auto;
  padding: 0 10px;
  -webkit-overflow-scrolling: touch; /* 顺滑滚动 */
}
.scroll-wrap::-webkit-scrollbar {
  display: none; /* 隐藏滚动条 */
}
.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-right: 15px;
  min-width: 60px;
}
.tab-icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  margin-bottom: 4px;
}
.category-item span {
  font-size: 12px;
  color: #666;
}

/* 标签图标颜色 */
.table-icon { background: #4CAF50; }
.word-icon { background: #2196F3; }
.ppt-icon { background: #F44336; }
.pdf-icon { background: #E91E63; }
.ai-icon { background: #9C27B0; }
.formula-icon { background: #795548; }
.pivot-icon { background: #607D8B; }
.lesson-icon { background: #FF9800; }

/* 课程板块通用样式 */
.course-section {
  background: #fff;
  margin: 10px;
  border-radius: 8px;
  padding: 15px;
}
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}
.section-title {
  font-size: 16px;
  font-weight: 600;
  margin: 0;
}

/* 推荐Banner */
.recommend-banner {
  background: linear-gradient(135deg, #E8F5E9 0%, #C8E6C9 100%);
  color: #2E7D32;
  border: none !important;
  position: relative;
  padding: 20px 15px;
  border-radius: 8px;
  margin-bottom: 10px;
}
.free-tag {
  position: absolute;
  top: 10px;
  left: 10px;
  background: #4CAF50;
  color: #fff;
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 4px;
}
.banner-desc {
  font-size: 18px;
  font-weight: 600;
  margin: 0;
}
.banner-subdesc {
  font-size: 12px;
  color: #388E3C;
  margin-top: 5px;
}

/* 小课程列表：移动端双列 */
.small-course-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
}
.course-card {
  border-radius: 6px !important;
  overflow: hidden;
  border: none !important;
}
.card-img {
  height: 60px;
}
.card-info {
  padding: 8px;
}
.card-title {
  font-size: 12px;
  margin: 0 0 4px 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.card-meta {
  font-size: 10px;
  color: #999;
  margin: 0;
}

/* 基础课列表：移动端单列 */
.basic-course-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
}
.basic-card {
  border-radius: 6px !important;
  padding: 10px;
  color: #fff;
  border: none !important;
}
.basic-card >>> .el-card__body {
  padding: 0 !important;
}
.basic-card-title {
  font-size: 14px;
  margin: 0 0 4px 0;
}
.basic-card-meta {
  font-size: 12px;
  opacity: 0.9;
  margin: 0;
}
</style>