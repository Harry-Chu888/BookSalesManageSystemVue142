<template>
  <aside class="sidebar">
    <nav>
      <router-link to="/books" class="menu-item">图书管理</router-link>
      <router-link to="/category" class="menu-item">分类管理</router-link>
      <router-link to="/publisher" class="menu-item">出版社管理</router-link>
      <router-link to="/stock" class="menu-item">库存管理</router-link>
      <router-link to="/sales" class="menu-item">销售管理</router-link>
      <router-link to="/purchases" class="menu-item">进货管理</router-link>
    </nav>
  </aside>
</template>

<script setup>
</script>

<style scoped>
.sidebar {
  width: 220px;
  background-color: #001529;
  color: #fff;
  padding-top: 20px;
  display: flex;
  flex-direction: column;
  box-shadow: 2px 0 6px rgba(0, 0, 0, 0.1);
}

.menu-item {
  display: block;
  padding: 14px 24px;
  color: #fff;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.2s ease-in-out;
  border-radius: 4px;
  margin: 4px 12px;
}

.menu-item:hover {
  background-color: #1890ff;
  padding-left: 28px;
}

.router-link-active {
  background-color: #096dd9;
}
</style>
