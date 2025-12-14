<template>
  <Layout>
    <h2>新增仓库</h2>
    <input v-model="name" placeholder="仓库名称" />
    <button @click="submit">提交</button>
  </Layout>
</template>

<script setup>
import { ref } from 'vue'
import Layout from '@/components/Layout/Layout.vue'
import warehouseApi from '@/api/warehouse'

const name = ref('')

async function submit() {
  await warehouseApi.createWarehouse({ warehouseName: name.value })
  alert('创建成功')
}
</script>
