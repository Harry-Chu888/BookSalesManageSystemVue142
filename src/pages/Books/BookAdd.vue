<template>
  <Layout>
    <h2>新增图书</h2>

    <input v-model="form.bookName" placeholder="图书名称" />
    <input v-model="form.categoryId" placeholder="分类ID" />
    <input v-model="form.publisherId" placeholder="出版社ID" />

    <button @click="submit">提交</button>
  </Layout>
</template>

<script setup>
import { ref } from 'vue'
import Layout from '@/components/Layout/Layout.vue'
import bookApi from '@/api/book'

const form = ref({
  bookName: '',
  categoryId: '',
  publisherId: ''
})

async function submit() {
  await bookApi.createBook(form.value)
  alert('创建成功')
  location.href = '/books'
}
</script>
