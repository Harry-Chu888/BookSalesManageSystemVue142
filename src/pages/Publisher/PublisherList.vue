<template>
  <Layout>
    <div class="publisher-header">
      <h2>出版社列表</h2>
      <button class="btn-add" @click="$router.push('/publishers/add')">新增出版社</button>
    </div>

    <div class="publisher-container">
      <div
          v-for="p in list"
          :key="p.publisherId"
          class="publisher-card"
      >
        <div class="publisher-name">{{ p.publisherName }}</div>
        <div class="publisher-actions">
          <button class="btn-view" @click="view(p.publisherId)">详情</button>
          <button class="btn-edit" @click="edit(p.publisherId)">编辑</button>
        </div>
      </div>

      <div v-if="list.length === 0" class="empty">暂无出版社数据</div>
    </div>
  </Layout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Layout from '@/components/Layout/Layout.vue'
import publisherApi from '@/api/publisher'

const list = ref([])

onMounted(async () => {
  try {
    const res = await publisherApi.getPublisherList()
    list.value = res.data || []
  } catch (err) {
    console.error('获取出版社列表失败', err)
    list.value = []
  }
})

function view(id) {
  $router.push(`/publishers/detail/${id}`)
}
function edit(id) {
  $router.push(`/publishers/edit/${id}`)
}
</script>

<style scoped>
.publisher-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.publisher-header h2 {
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

.publisher-container {
  display: grid;
  grid-template-columns: repeat(4, 1fr); /* 固定 4 列 */
  gap: 16px;
}

.publisher-card {
  background-color: #fff;
  padding: 16px;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  word-break: break-word;
  transition: transform 0.2s, box-shadow 0.2s;
}

.publisher-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.publisher-name {
  font-weight: 500;
  color: #333;
}

.publisher-actions button {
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
