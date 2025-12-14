<template>
  <Layout>
    <div class="home">
      <h2>欢迎使用图书销售管理系统</h2>

      <div class="cards">
        <div class="card">📚 图书管理</div>
        <div class="card">🏬 仓库管理</div>
        <div class="card">📦 库存管理</div>
        <div class="card">🧾 进货 / 销售</div>
      </div>
    </div>
  </Layout>
</template>

<script setup>
import Layout from '@/components/Layout/Layout.vue'
</script>

<style scoped>
.home {
  padding: 20px;
}

.cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-top: 30px;
}

.card {
  background: #fff;
  padding: 30px;
  text-align: center;
  border-radius: 6px;
  box-shadow: 0 2px 6px rgba(0,0,0,.1);
  font-size: 16px;
}
</style>
