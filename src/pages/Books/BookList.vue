<template>
  <Layout>
    <div class="book-list-header">
      <h2>图书列表</h2>
      <button class="btn-add" @click="showAddModal = true">新增图书</button>
    </div>

    <!-- 新增图书弹窗 -->
    <div v-if="showAddModal" class="modal-overlay" @click.self="showAddModal = false">
      <div class="modal">
        <h3>新增图书</h3>
        <input v-model="form.bookName" placeholder="书名" />
        <input v-model="form.author" placeholder="作者" />
        <input v-model="form.price" type="number" placeholder="价格" />
        <div class="modal-buttons">
          <button class="btn-add" @click="submitAdd">提交</button>
          <button class="btn-cancel" @click="showAddModal = false">取消</button>
        </div>
      </div>
    </div>

    <!-- 详情弹窗 -->
    <div v-if="showDetailModal" class="modal-overlay" @click.self="showDetailModal = false">
      <div class="modal">
        <h3>图书详情</h3>
        <p><strong>ID:</strong> {{ currentBook.bookId }}</p>
        <p><strong>书名:</strong> {{ currentBook.bookName }}</p>
        <p><strong>作者:</strong> {{ currentBook.author }}</p>
        <p><strong>价格:</strong> {{ currentBook.price }}</p>
        <div class="modal-buttons">
          <button class="btn-cancel" @click="showDetailModal = false">关闭</button>
        </div>
      </div>
    </div>

    <!-- 编辑弹窗 -->
    <div v-if="showEditModal" class="modal-overlay" @click.self="showEditModal = false">
      <div class="modal">
        <h3>编辑图书</h3>
        <div class="modal-field">
          <label>书名：</label>
          <input v-model="currentBook.bookName" placeholder="书名" />
        </div>
        <div class="modal-field">
          <label>作者：</label>
          <input v-model="currentBook.author" placeholder="作者" />
        </div>
        <div class="modal-field">
          <label>价格：</label>
          <input v-model="currentBook.price" type="number" placeholder="价格" />
        </div>
        <div class="modal-buttons">
          <button class="btn-add" @click="submitEdit">保存</button>
          <button class="btn-cancel" @click="showEditModal = false">取消</button>
        </div>
      </div>
    </div>

    <table class="book-table">
      <thead>
      <tr>
        <th>ID</th>
        <th>书名</th>
        <th>操作</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="b in books" :key="b.bookId">
        <td>{{ b.bookId }}</td>
        <td>{{ b.bookName }}</td>
        <td>
          <button class="btn-view" @click="detail(b)">详情</button>
          <button class="btn-edit" @click="edit(b)">编辑</button>
        </td>
      </tr>
      <tr v-if="books.length === 0">
        <td colspan="3" class="empty">暂无数据</td>
      </tr>
      </tbody>
    </table>
  </Layout>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import Layout from '@/components/Layout/Layout.vue'
import bookApi from '@/api/books'

const books = ref([])

// 弹窗状态
const showAddModal = ref(false)
const showDetailModal = ref(false)
const showEditModal = ref(false)
const currentBook = ref({})

// 表单数据
const form = ref({
  bookName: '',
  author: '',
  price: null
})

// 获取图书列表
onMounted(async () => {
  try {
    const res = await bookApi.getBookList()
    books.value = res.data || []
  } catch (err) {
    console.error('获取图书列表失败', err)
    books.value = []
  }
})

// 新增图书
async function submitAdd() {
  try {
    await bookApi.createBook(form.value)
    alert('创建成功')
    showAddModal.value = false
    const res = await bookApi.getBookList()
    books.value = res.data || []
    form.value.bookName = ''
    form.value.author = ''
    form.value.price = null
  } catch (err) {
    console.error('创建图书失败', err)
    alert('创建失败')
  }
}

// 详情弹窗
function detail(book) {
  currentBook.value = { ...book }
  showDetailModal.value = true
}

// 编辑弹窗
function edit(book) {
  currentBook.value = { ...book }
  showEditModal.value = true
}

// 编辑提交
async function submitEdit() {
  try {
    await bookApi.updateBook(currentBook.value)
    alert('更新成功')
    showEditModal.value = false
    const res = await bookApi.getBookList()
    books.value = res.data || []
  } catch (err) {
    console.error('更新图书失败', err)
    alert('更新失败')
  }
}
</script>

<style scoped>
.book-list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.book-list-header h2 {
  font-size: 1.6rem;
  font-weight: 600;
  color: #333;
}

.btn-add {
  padding: 6px 16px;
  background-color: #2f54eb;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-add:hover {
  background-color: #1d39c4;
}

.book-table {
  width: 100%;
  border-collapse: collapse;
  background-color: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

.book-table th,
.book-table td {
  padding: 12px 16px;
  text-align: left;
  border-bottom: 1px solid #f0f0f0;
}

.book-table th {
  background-color: #fafafa;
  font-weight: 600;
  color: #555;
}

.book-table tbody tr:hover {
  background-color: #f5f7fa;
}

.btn-view,
.btn-edit {
  padding: 4px 12px;
  border: none;
  border-radius: 4px;
  font-size: 0.875rem;
  cursor: pointer;
  margin-right: 6px;
  transition: all 0.2s;
}

.btn-view {
  background-color: #13c2c2;
  color: #fff;
}

.btn-view:hover {
  background-color: #08979c;
}

.btn-edit {
  background-color: #faad14;
  color: #fff;
}

.btn-edit:hover {
  background-color: #d48806;
}

.empty {
  text-align: center;
  color: #999;
  padding: 20px 0;
  font-style: italic;
}

/* 弹窗样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0,0,0,0.4);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal {
  background-color: #fff;
  padding: 24px;
  border-radius: 8px;
  width: 400px;
  max-width: 90%;
  box-shadow: 0 4px 12px rgba(0,0,0,0.25);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.modal input {
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 0.95rem;
}

.modal-buttons {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.modal-field {
  display: flex;
  align-items: center;
  gap: 8px;
}
.modal-field label {
  width: 60px;
  text-align: right;
}

.btn-cancel {
  padding: 6px 16px;
  border-radius: 4px;
  background-color: #f5f5f5;
  border: 1px solid #d9d9d9;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-cancel:hover {
  background-color: #e6e6e6;
}
</style>
