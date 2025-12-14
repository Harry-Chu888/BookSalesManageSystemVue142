<template>
  <Layout>
    <div class="category-header">
      <h2>分类列表</h2>
      <button class="btn-add" @click="$router.push('/categories/add')">新增分类</button>
    </div>

    <div class="category-container">
      <div
          v-for="c in list"
          :key="c.categoryId"
          class="category-card"
      >
        <div class="category-name">{{ c.categoryName }}</div>
        <div class="category-actions">
          <button class="btn-view" @click="view(c.categoryId)">详情</button>
          <button class="btn-edit" @click="edit(c.categoryId)">编辑</button>
        </div>
      </div>

      <div v-if="list.length === 0" class="empty">暂无分类数据</div>
    </div>
  </Layout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Layout from '@/components/Layout/Layout.vue'
import categoryApi from '@/api/category'

const list = ref([])

onMounted(async () => {
  try {
    const res = await categoryApi.getCategoryList()
    list.value = res.data || []
  } catch (err) {
    console.error('获取分类列表失败', err)
    list.value = []
  }
})

function view(id) {
  $router.push(`/categories/detail/${id}`)
}
function edit(id) {
  $router.push(`/categories/edit/${id}`)
}
</script>

<style scoped>
.category-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.category-header h2 {
  font-size: 1.6rem;
  font-weight: 600;
  color: #333;
}

.btn-add {
  padding: 6px 16px;
  background-color: #2f54eb;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-add:hover {
  background-color: #1d39c4;
}

.category-container {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.category-card {
  background-color: #fff;
  padding: 16px;
  border-radius: 8px;
  flex: 1 1 200px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  transition: transform 0.2s, box-shadow 0.2s;
}

.category-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.category-name {
  font-weight: 500;
  color: #333;
}

.category-actions button {
  margin-left: 8px;
  padding: 4px 10px;
  border: none;
  border-radius: 4px;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-view {
  background-color: #13c2c2;
  color: #fff;
}

.btn-view:hover {
  background-color: #08979c;
}

.btn-edit {
  background-color: #faad14;
  color: #fff;
}

.btn-edit:hover {
  background-color: #d48806;
}

.empty {
  width: 100%;
  text-align: center;
  color: #999;
  font-style: italic;
  padding: 40px 0;
}
</style>
