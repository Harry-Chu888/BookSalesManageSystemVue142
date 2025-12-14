<template>
  <Layout>
    <h2>新增进货单</h2>

    <input v-model="form.supplier" placeholder="供应商" />
    <input type="date" v-model="form.poDate" />

    <button @click="submit">提交</button>
  </Layout>
</template>

<script setup>
import { ref } from 'vue'
import Layout from '@/components/Layout/Layout.vue'
import purchaseApi from '@/api/purchase'

const form = ref({
  supplier: '',
  poDate: ''
})

async function submit() {
  await purchaseApi.createPurchaseOrder(form.value)
  alert('创建成功')
  location.href = '/purchases'
}
</script>
