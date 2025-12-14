<template>
  <header class="header">
    <div class="logo">📚 图书销售管理系统</div>
    <div class="user-info">
      <span>管理员</span>
    </div>
  </header>
</template>

<script setup>
</script>

<style scoped>
.header {
  height: 60px;
  background-color: #2f54eb;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  font-size: 18px;
  font-weight: bold;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: normal;
  font-size: 14px;
}

.avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 2px solid #fff;
}
</style>
