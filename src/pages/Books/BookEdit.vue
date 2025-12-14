<template>
  <Layout>
    <h2>编辑图书</h2>

    <input v-model="form.bookName" />
    <input v-model="form.categoryId" />
    <input v-model="form.publisherId" />

    <button @click="submit">保存</button>
  </Layout>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import Layout from '@/components/Layout/Layout.vue'
import bookApi from '@/api/book'
import { useRoute } from 'vue-router'

const route = useRoute()
const form = ref({})

onMounted(async () => {
  const res = await bookApi.getBookById(route.params.id)
  form.value = res.data
})

async function submit() {
  await bookApi.updateBook(form.value)
  alert('更新成功')
}
</script>
