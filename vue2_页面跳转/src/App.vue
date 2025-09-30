<template>
  <div id="app">
    <!-- 页眉栏 -->
    <div class="header">
      <div class="header-content">
        <div class="logo">My App</div>
        <div class="nav-links">
          <router-link to="/home" class="nav-link">首页</router-link>
          <router-link to="/about" class="nav-link">发现</router-link>
          <router-link to="/person" class="nav-link">我的</router-link>
        </div>
        <div class="user-info">
          <span class="username">欢迎回来！</span>
        </div>
      </div>
    </div>

    <div class="main-container">
      <!-- 左侧边栏 -->
      <div class="sidebar">
        <router-link to="/home">
          <div class="nav-btn">主页</div>
        </router-link>
        <router-link to="/about">
          <div class="nav-btn">社交</div>
        </router-link>
        <router-link to="/person">
          <div class="nav-btn">个人</div>
        </router-link>
        <!-- 可以添加更多导航按钮 -->
        <router-link to="/settings">
          <div class="nav-btn">设置</div>
        </router-link>
        <router-link to="/messages">
          <div class="nav-btn">消息</div>
        </router-link>
      </div>

      <!-- 主内容区域 -->
      <div class="content">
        <router-view></router-view>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

#app {
  min-height: 100vh;
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
  background-color: #f8f9fa;
}

/* 页眉栏样式 */
.header {
  height: 60px;
  background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
  border-bottom: 1px solid #1a252f;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  padding: 0 30px;
  max-width: 1200px;
  margin: 0 auto;
}

.logo {
  font-size: 24px;
  font-weight: bold;
  color: #ecf0f1;
}

.nav-links {
  display: flex;
  gap: 30px;
}

.nav-link {
  color: #bdc3c7;
  text-decoration: none;
  font-weight: 500;
  padding: 8px 16px;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.nav-link:hover {
  color: #ecf0f1;
  background-color: rgba(255, 255, 255, 0.1);
}

.nav-link.router-link-active {
  color: #3498db;
  background-color: rgba(52, 152, 219, 0.1);
}

.user-info {
  color: #ecf0f1;
  font-size: 14px;
}

/* 主容器 */
.main-container {
  display: flex;
  margin-top: 60px;
  min-height: calc(100vh - 60px);
}

/* 左侧边栏样式 */
.sidebar {
  width: 200px;
  background: linear-gradient(180deg, #2c3e50 0%, #34495e 100%);
  padding: 20px 0;
  border-right: 1px solid #1a252f;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
  position: fixed;
  top: 60px;
  left: 0;
  bottom: 0;
  z-index: 999;
}

.sidebar a {
  display: block;
  text-decoration: none;
  margin: 0 15px 10px 15px;
}

.nav-btn {
  font-size: 16px;
  color: #ecf0f1;
  padding: 12px 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  gap: 10px;
  background: linear-gradient(135deg, #3498db 0%, #2980b9 100%);
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  text-align: left;
  transition: all 0.3s ease;
  transform: translateY(0);
  min-height: 44px;
}

.nav-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 15px rgba(52, 152, 219, 0.4);
  background: linear-gradient(135deg, #2980b9 0%, #3498db 100%);
}

.nav-btn:active {
  transform: translateY(0);
  box-shadow: 0 1px 4px rgba(52, 152, 219, 0.3);
}

/* 主内容区域 */
.content {
  flex: 1;
  margin-left: 200px;
  padding: 30px;
  min-height: calc(100vh - 60px);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .sidebar {
    width: 160px;
  }
  
  .content {
    margin-left: 160px;
    padding: 20px;
  }
  
  .header-content {
    padding: 0 15px;
  }
  
  .nav-links {
    gap: 15px;
  }
}
</style>