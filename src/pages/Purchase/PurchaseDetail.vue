<template>
  <Layout>
    <h2>进货单详情</h2>

    <p>ID：{{ order.poid }}</p>
    <p>供应商：{{ order.supplier }}</p>
    <p>日期：{{ order.poDate }}</p>
  </Layout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Layout from '@/components/Layout/Layout.vue'
import purchaseApi from '@/api/purchase'
import { useRoute } from 'vue-router'

const route = useRoute()
const order = ref({})

onMounted(async () => {
  const res = await purchaseApi.getPurchaseOrderById(route.params.id)
  order.value = res.data
})
</script>
