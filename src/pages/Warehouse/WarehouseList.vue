<template>
  <Layout>
    <h2>仓库列表</h2>

    <button @click="$router.push('/warehouses/add')">新增仓库</button>

    <ul>
      <li v-for="w in list" :key="w.warehouseId">
        {{ w.warehouseName }}
        <button @click="edit(w.warehouseId)">编辑</button>
      </li>
    </ul>
  </Layout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Layout from '@/components/Layout/Layout.vue'
import warehouseApi from '@/api/warehouse'

const list = ref([])

onMounted(async () => {
  const res = await warehouseApi.getWarehouseList()
  list.value = res.data
})

function edit(id) {
  location.href = `/warehouses/edit/${id}`
}
</script>
