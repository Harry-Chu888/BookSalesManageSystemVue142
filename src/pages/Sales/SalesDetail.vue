<template>
  <Layout>
    <h2>销售单详情</h2>

    <p>ID：{{ order.soid }}</p>
    <p>客户：{{ order.customer }}</p>
    <p>日期：{{ order.soDate }}</p>
  </Layout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Layout from '@/components/Layout/Layout.vue'
import salesApi from '@/api/sales'
import { useRoute } from 'vue-router'

const route = useRoute()
const order = ref({})

onMounted(async () => {
  const res = await salesApi.getSalesOrderById(route.params.id)
  order.value = res.data
})
</script>
