<template>
  <Layout>
    <h2>编辑仓库</h2>
    <input v-model="form.warehouseName" />
    <button @click="submit">保存</button>
  </Layout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Layout from '@/components/Layout/Layout.vue'
import warehouseApi from '@/api/warehouse'
import { useRoute } from 'vue-router'

const route = useRoute()
const form = ref({})

onMounted(async () => {
  const res = await warehouseApi.getWarehouseById(route.params.id)
  form.value = res.data
})

async function submit() {
  await warehouseApi.updateWarehouse(form.value)
  alert('更新成功')
}
</script>
