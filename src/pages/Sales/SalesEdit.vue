<template>
  <Layout>
    <h2>编辑销售单</h2>

    <input v-model="form.customer" />
    <input type="date" v-model="form.soDate" />

    <button @click="submit">保存</button>
  </Layout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Layout from '@/components/Layout/Layout.vue'
import salesApi from '@/api/sales'
import { useRoute } from 'vue-router'

const route = useRoute()
const form = ref({})

onMounted(async () => {
  const res = await salesApi.getSalesOrderById(route.params.id)
  form.value = res.data
})

async function submit() {
  await salesApi.updateSalesOrder(form.value.soid, form.value)
  alert('更新成功')
}
</script>
