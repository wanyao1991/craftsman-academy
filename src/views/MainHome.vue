<template>
  <div class="home-page">
    <section class="wps-banner">
      <div class="content-inner">
        <div class="banner-inner">
          <h1 class="banner-title">学技巧，下班早</h1>
          <div class="search-box">
            <el-input
                v-model="searchText"
                placeholder="云文档"
                class="search-input"
                prefix-icon="el-icon-search"
                size="medium"
            ></el-input>
            <el-button
                type="primary"
                class="search-btn"
                size="medium"
            >
              搜索
            </el-button>
          </div>
        </div>
      </div>
    </section>

    <section class="category-tabs">
      <div class="content-inner">
        <el-row :gutter="[8, 12]">
          <el-col
              v-for="(item, index) in tabList"
              :key="index"
              :span="4"
              class="tab-col"
          >
            <el-button
                type="text"
                class="tab-item"
                @click="handleTabClick(index)"
            >
              <i :class="['tab-icon', item.iconClass]"></i>
              <span>{{ item.name }}</span>
            </el-button>
          </el-col>
        </el-row>
      </div>
    </section>

    <section class="course-content">
      <div class="content-inner">
        <div class="recommend-course">
          <div class="section-header">
            <h2 class="section-title">推荐</h2>
            <el-link type="primary" @click="$router.push('/series-course')">查看全部 ></el-link>
          </div>

          <div class="recommend-content">
            <el-card class="big-banner" shadow="hover">
              <div class="free-tag">免费</div>
              <h3 class="banner-desc">表格速成<br>集训营</h3>
              <p class="banner-subdesc">快速提升数据处理效率</p>
            </el-card>

            <div class="small-cards">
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
        </div>

        <!-- Office基础课板块 -->
        <div class="office-basic-course">
          <div class="section-header">
            <h2 class="section-title">Office基础课</h2>
            <el-link type="primary" @click="$router.push('/series-course')">查看全部 ></el-link>
          </div>

          <div class="basic-course-list">
            <el-card
                v-for="(item, index) in basicCourseList"
                :key="index"
                class="basic-card"
                shadow="hover"
                :style="{ backgroundColor: item.bgColor, color: '#fff' }"
                @click="$router.push({name: 'CourseDetail', params: {id: index+10}})"
            >
              <p class="basic-card-title">{{ item.title }}</p>
              <p class="basic-card-meta">{{ item.playCount }}万 · {{ item.duration }}</p>
            </el-card>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'MainHome',
  data() {
    return {
      searchText: '',
      // 分类标签数据（按截图顺序整理，匹配颜色图标）
      tabList: [
        { name: '表格入门', iconClass: 'table-icon' },
        { name: '文字入门', iconClass: 'word-icon' },
        { name: '演示入门', iconClass: 'ppt-icon' },
        { name: 'PDF入门', iconClass: 'pdf-icon' },
        { name: 'WPS 365', iconClass: 'wps365-icon' },
        { name: 'WPS AI', iconClass: 'ai-icon' },
        { name: '会员专享', iconClass: 'vip-icon' },
        { name: '大学生必备', iconClass: 'student-icon' },
        { name: 'HR应用技巧', iconClass: 'hr-icon' },
        { name: '函数公式', iconClass: 'formula-icon' },
        { name: '数据透视表', iconClass: 'pivot-icon' },
        { name: '名师公开课', iconClass: 'lesson-icon' },
      ],
      // 补充课程类型，用于卡片背景色区分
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
    // 标签点击事件：切换选中状态 + 路由跳转
    handleTabClick(index) {
      // 保留原有路由跳转逻辑（表格入门跳转到视频课程页）
      if (index === 0) {
        this.$router.push('/video-course');
      }
    }
  }
};
</script>

<style scoped>
/* 基础样式：统一全局对齐基准 */
.home-page {
  font-family: "Microsoft Yahei", sans-serif;
  color: #333;
  margin: 0;
  padding: 0;
}

/* 核心对齐容器：所有板块共用该类，实现1200px居中+严格上下对齐 */
.content-inner {
  width: 1200px;
  margin: 0 auto;
  padding: 0;
  box-sizing: border-box; /* 关键：防止内边距破坏宽度对齐 */
}

/* 蓝色Banner：重构为content-inner嵌套，实现与下方对齐 */
.wps-banner {
  background: linear-gradient(135deg, #165DFF 0%, #4080FF 100%);
  height: 160px;
  display: flex;
  align-items: center;
  color: #fff;
}
.banner-inner {
  text-align: center;
  width: 100%;
}
.banner-title {
  font-size: 32px;
  margin-bottom: 18px;
  font-weight: 600;
}
.search-box {
  display: flex;
  width: 500px;
  margin: 0 auto;
}
.search-input {
  flex: 1;
  border-radius: 4px 0 0 4px !important;
}
.search-btn {
  width: 80px;
  border-radius: 0 4px 4px 0 !important;
  background: #0D47A1 !important;
  border-color: #0D47A1 !important;
}

/* 分类标签栏：栅格实现等宽自动换行，严格对齐 */
.category-tabs {
  padding: 16px 0;
  border-bottom: 1px solid #eee;
}
.tab-col {
  display: flex;
  align-items: center;
}

.tab-item {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: flex-start !important;
  font-size: 14px !important;
  color: #666;
  padding: 10px 12px !important;
  border-radius: 4px;
  margin: 0 !important;
  border: none !important;
  background: transparent !important;
  width: 100%;
  height: auto;
}

.tab-item >>> .el-button__content {
  display: flex !important;
  align-items: center !important;
  justify-content: flex-start !important;
  width: 100%;
  height: 100%;
}

.tab-icon {
  width: 25px;
  height: 25px;
  margin-right: 6px;
  border-radius: 2px;
  display: inline-block;
  flex-shrink: 0;
  vertical-align: middle; /* 兜底方案，确保 inline 元素也居中 */
}
/* 严格匹配截图的标签图标颜色 */
.table-icon { background: #4CAF50; }
.word-icon { background: #2196F3; }
.ppt-icon { background: #F44336; }
.pdf-icon { background: #E91E63; }
.wps365-icon { background: #FF5722; }
.ai-icon { background: #9C27B0; }
.vip-icon { background: #FFC107; }
.student-icon { background: #00BCD4; }
.hr-icon { background: #8BC34A; }
.formula-icon { background: #795548; }
.pivot-icon { background: #607D8B; }
.lesson-icon { background: #FF9800; }
.stu-apply-icon { background: #3F51B5; }
.computer-icon { background: #009688; }

/* 课程内容区：保留原有样式，仅优化间距 */
.course-content {
  padding: 20px 0 40px;
}
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 18px 0 22px;
}
.section-title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.recommend-content {
  display: flex;
  gap: 15px; /* 缩小间距，更紧凑 */
  align-items: stretch; /* 强制子元素高度一致 */
  height: 280px; /* 强制父容器高度 = 左侧Banner高度，核心对齐点 */
}
.big-banner {
  width: 400px;
  height: 100%; /* 占满父容器高度 */
  background: linear-gradient(135deg, #E8F5E9 0%, #C8E6C9 100%);
  color: #2E7D32;
  border: none !important;
  position: relative;
  padding: 20px;
  box-sizing: border-box;
}
.free-tag {
  position: absolute;
  top: 15px;
  left: 15px;
  background: #4CAF50;
  color: #fff;
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 4px;
}
.banner-desc {
  font-size: 32px;
  font-weight: 600;
  margin-top: 60px;
  line-height: 1.4;
}
.banner-subdesc {
  font-size: 14px;
  margin-top: 10px;
  color: #388E3C;
}
.small-cards {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(2, 1fr); /* 强制2行 */
  gap: 10px; /* 缩小卡片间距，收缩整体高度 */
  height: 100%; /* 强制与左侧同高 */
}
.course-card {
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1) !important;
  cursor: pointer;
  border: none !important;
  height: 100%; /* 占满网格行高 */
  display: flex;
  flex-direction: column;
}
.course-card:hover {
  transform: translateY(-3px); /* 缩小hover上移，更紧凑 */
  box-shadow: 0 4px 12px rgba(0,0,0,0.1) !important;
}
.card-img {
  height: 70px; /* 从100px收缩到70px，核心收缩点 */
  flex-shrink: 0;
}
/* 收缩卡片文字内边距 */
.card-info {
  padding: 8px; /* 从10px收缩到8px */
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.card-title {
  font-size: 13px; /* 缩小字体 */
  margin-bottom: 4px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.3;
}
.card-meta {
  font-size: 11px; /* 缩小字体 */
  color: #999;
  margin: 0;
}

/* Office基础课板块 */
.basic-course-list {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 15px;
  margin-top: 20px; /* 与推荐区拉开间距 */
}
.basic-card {
  border-radius: 8px;
  padding: 15px;
  color: #fff;
  height: 120px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  cursor: pointer;
  border: none !important;
}
.basic-card >>> .el-card__body {
  padding: 15px !important;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.basic-card-title {
  font-size: 14px;
  font-weight: 500;
  margin: 0;
}
.basic-card-meta {
  font-size: 12px;
  opacity: 0.9;
  margin: 0;
}
</style>