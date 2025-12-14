<template>
  <Layout>
    <h2>编辑进货单</h2>

    <input v-model="form.supplier" />
    <input type="date" v-model="form.poDate" />

    <button @click="submit">保存</button>
  </Layout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Layout from '@/components/Layout/Layout.vue'
import purchaseApi from '@/api/purchase'
import { useRoute } from 'vue-router'

const route = useRoute()
const form = ref({})

onMounted(async () => {
  const res = await purchaseApi.getPurchaseOrderById(route.params.id)
  form.value = res.data
})

async function submit() {
  await purchaseApi.updatePurchaseOrder(form.value.poid, form.value)
  alert('更新成功')
}
</script>
