<template>
  <div class="layout">
    <!-- 顶部栏 -->
    <Header />

    <div class="layout-body">
      <!-- 左侧菜单 -->
      <Sidebar />

      <!-- 主内容区域 -->
      <main class="content">
        <slot />
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import Header from './Header.vue'
import Sidebar from './Sidebar.vue'
</script>

<style scoped>
.layout {
  height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

.layout-body {
  flex: 1;
  display: flex;
  overflow: hidden;
  background-color: #f0f2f5;
  width: 100%;
}

.content {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
  background-color: #f5f7fa;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}
</style>
