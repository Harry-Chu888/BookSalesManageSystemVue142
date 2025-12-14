<template>
  <Layout>
    <h2>仓库详情</h2>
    <p>ID：{{ data.warehouseId }}</p>
    <p>名称：{{ data.warehouseName }}</p>
  </Layout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Layout from '@/components/Layout/Layout.vue'
import warehouseApi from '@/api/warehouse'
import { useRoute } from 'vue-router'

const route = useRoute()
const data = ref({})

onMounted(async () => {
  const res = await warehouseApi.getWarehouseById(route.params.id)
  data.value = res.data
})
</script>
