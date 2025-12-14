<template>
  <Layout>
    <h2>图书详情</h2>
    <p>ID：{{ book.bookId }}</p>
    <p>名称：{{ book.bookName }}</p>
  </Layout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Layout from '@/components/Layout/Layout.vue'
import bookApi from '@/api/book'
import { useRoute } from 'vue-router'

const route = useRoute()
const book = ref({})

onMounted(async () => {
  const res = await bookApi.getBookById(route.params.id)
  book.value = res.data
})
</script>
