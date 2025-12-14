<template>
  <Layout>
    <h2>新增销售单</h2>

    <input v-model="form.customer" placeholder="客户名称" />
    <input type="date" v-model="form.soDate" />

    <button @click="submit">提交</button>
  </Layout>
</template>

<script setup>
import { ref } from 'vue'
import Layout from '@/components/Layout/Layout.vue'
import salesApi from '@/api/sales'

const form = ref({
  customer: '',
  soDate: ''
})

async function submit() {
  await salesApi.createSalesOrder(form.value)
  alert('创建成功')
  location.href = '/sales'
}
</script>
